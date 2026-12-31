/**
 * How many image inputs a request carries (docs/adr/0046).
 *
 * The gateway masks text and leaves image bytes alone: it never decodes a
 * picture, never reads pixels and never fetches a remote URL. This counts the
 * places an image goes out from, so a request with images is recorded as
 * "not scanned" and can be blocked by the `images` setting.
 *
 * Recognition is structural, not heuristic: an image part under a content
 * array (`content`, `parts`, a top-level Responses `input` array) or a string
 * that is exactly an image data URL. Tool definitions and schemas are skipped,
 * so a JSON Schema `type: "image"` is not mistaken for a picture.
 */

const IMAGE_PART_TYPES = new Set(['image_url', 'input_image', 'image'])
const IMAGE_CONTAINERS = new Set(['content', 'parts', 'system'])
/** Subtrees that describe tools, not the request's content. */
const DEF_KEYS = new Set(['tools', 'functions', 'toolHistory', 'input_schema', 'parameters'])
/** A whole string that is an image data URL, whatever field it sits in. */
const DATA_IMAGE = /^data:image\/[a-z0-9.+-]+(?:[;,]|$)/i
/** Gemini image carriers: a MIME type on the payload decides whether it is a picture. */
const GEMINI_IMAGE_KEYS = ['inlineData', 'inline_data', 'fileData', 'file_data'] as const

type Obj = Record<string, unknown>

function isObject(v: unknown): v is Obj {
  return typeof v === 'object' && v !== null && !Array.isArray(v)
}

function mimeIsImage(v: Obj): boolean {
  const mime = v.mimeType ?? v.mime_type
  return typeof mime === 'string' && mime.toLowerCase().startsWith('image/')
}

function isImagePart(part: unknown): boolean {
  if (!isObject(part)) return false
  if (typeof part.type === 'string' && IMAGE_PART_TYPES.has(part.type)) return true
  for (const key of GEMINI_IMAGE_KEYS) {
    const carrier = part[key]
    if (isObject(carrier) && mimeIsImage(carrier)) return true
  }
  return false
}

/** Number of image positions in `doc`, for a model request body or a structured llm/stream request. */
export function countImages(doc: unknown): number {
  let n = 0
  const visit = (node: unknown, container: boolean, inDefinition: boolean): void => {
    if (typeof node === 'string') {
      if (!inDefinition && DATA_IMAGE.test(node)) n++
      return
    }
    if (Array.isArray(node)) {
      for (const child of node) {
        // An image part is one picture: do not descend into it and count its data URL again.
        if (container && isImagePart(child)) {
          n++
          continue
        }
        visit(child, false, inDefinition)
      }
      return
    }
    if (!isObject(node)) return
    for (const [key, value] of Object.entries(node)) {
      const inDefs = inDefinition || DEF_KEYS.has(key)
      if (Array.isArray(value)) {
        const isContainer = IMAGE_CONTAINERS.has(key) || (key === 'input' && node === doc)
        visit(value, isContainer, inDefs)
      } else {
        visit(value, false, inDefs)
      }
    }
  }
  visit(doc, false, false)
  return n
}
