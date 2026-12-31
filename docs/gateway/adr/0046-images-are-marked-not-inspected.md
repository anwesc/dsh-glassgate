# ADR-0046：图片标记为「未扫描」，可选拦截带图请求

- 状态：Accepted（2026-12-31）
- 相关：`src/gateway/redact/images.ts`（新增）、`src/gateway/redact/mask.ts`、`src/gateway/engine.ts`、`src/gateway/dispatcher.ts`、`src/gateway/stream.ts`、`src/gateway/records.ts`、`src/gateway/config.ts`、`src/gateway/client/fields.ts`、`src/shared/privacyRecord.ts`、ADR-0004、ADR-0005、ADR-0008、ADR-0040、ADR-0043

## Context

出网层只扫 JSON 里的字符串：`walkJSON` 逐个字符串交给 finder，`keepIn` 对 `data:` 开头的值直接放行，`KEPT` 把 `url`、`image_url`、`data`、`file_id` 整段跳过，`URL_KEYS` 里的 `url`/`image_url` 也只做已知值替换、不碰整段。这是对的——图是二进制，改一个字符图就坏了——但结果是**带图请求里的图像内容完全没有被检查，界面上也没有任何提示**。

多模态请求里的图（输入框贴的截图、工具返回的图片）可能正好包含手机号、证件、密钥。文本规则看不到像素；用户看到「脱敏开启」会以为整条请求都被保护了。ADR-0008 的「什么都没替换就不记」又让这类请求在记录里完全不出现。

像素级检测（OCR、打码、剥 EXIF）需要原生二进制或 VLM，分发、耗时、误报都重，而且远端 URL、`file_id` 的图网关本来拿不到字节。这一版不做，但**必须让「图片未被扫描」这件事可见、可拦**。

## Decision

**只识别「请求里有没有图」，不读像素。** 三件事：数出来、记下来、可拦截。

### 1. 什么算一张图

新增纯函数 `countImages(doc)`，在 `Masker.maskJSON` 解析出 `doc` 之后、`isModelRequest` 通过之后调用，结果放进 `MaskResult.images`。按**结构化位置**识别，不靠猜内容：

| 形态 | 判定 |
| --- | --- |
| 整段值就是图片 data URL | 任意字符串，值整体匹配 `^data:image\/[a-z0-9.+-]+[;,]/i`，记 1 |
| OpenAI Chat Completions | `content` 数组里 `type` 为 `image_url` 的元素 |
| OpenAI Responses | `content` 数组里 `type` 为 `input_image` 的元素（`image_url` 或 `file_id` 都算） |
| Anthropic Messages | `content` 数组里 `type` 为 `image` 的元素；`tool_result.content` 是数组时递归同一规则 |
| Gemini | `parts` 数组里元素带 `inlineData`/`inline_data` 且 `mimeType`/`mime_type` 以 `image/` 开头；或带 `fileData`/`file_data` 且 mime 是 `image/` |

- 一个元素被上面任一条命中就记 1，**不再下钻**里面嵌套的 data URL，避免一图两计。
- 只认 `content` / `parts` 数组里的元素；`tools`、`input_schema`、`parameters` 这些定义区里的字符串和 `type` 字段不算（避免 JSON Schema 里出现 `type: "image"` 误报）。
- 一个图出现几次记几个（历史消息重放会重复带上同一张图，那几次都是真的发出去）。计数是「图的位置数」，不是字节数、不是去重文件数。
- 远端 URL 和 `file_id` 也算：它们确实是图片输入，哪怕网关拿不到像素。`mime` 缺失的 `fileData` 无法判断，不记。

流式层（`llm/stream`）：`maskStructuredRequest` 的 `walkBlocks` 里，`content`/`parts` 数组中 `type === 'image'` 的块、以及按上表能认出的结构化图片元素，同样计数，递归 `tool-result.content`。这一层本来就不认识的块仍然原样放行，只在它能认出是图片时计数。

### 2. 记录里标出来

`MaskRecord` 增加 `images?: number`（只在 >0 时写），不写图片内容、URL、文件名。

- ADR-0008 的「什么都没替换就不记」收窄为：**`n === 0` 但 `images > 0` 的请求也记一条**（`blocked` 的照旧立即记）。记录页、隐私页对这类行显示「含图片 N 张 · 未扫描」徽标，一眼能看出不算脱敏覆盖。
- 出站清单（ADR-0043）**不加**：它记的是目的地，不是内容；同一个请求在记录里有行就够了。
- 隐私页的 Host 观测（接缝）不碰：它看的是文本，图片不归它管。

### 3. 可选拦截

配置项 `images`：`'allow' | 'block'`，默认 `allow`（保持现状；`block` 是更严的方向）。volatile，改了下一次请求生效；设置页「保护」组一个三态卡片里的两档（放行 / 拦截）。

- `allow`：请求原样发出，记录里打标。
- `block`：请求**不发出**，抛新的 `ImagesBlocked`（只带图片张数，不带任何图内容/地址）；dispatcher 走 `RequestBlocked` 同一条失败路径（`DSH_PRIVACY_GATEWAY_BLOCKED`），stream 层 `failed()` 原样重抛。先记一条 `blocked: true, images: N` 再抛，与 `block` 动作的记录时机一致。
- 与 `enabled`、`/privacy off`、`excludeProviders`、`excludeHosts` 的关系不变：它们生效时这一层本来就不跑，图片也不数、不拦。
- 无法解析/无法遍历的模型请求维持 ADR-0005 的 fail-closed，不会因为加了图片检测而变成放行。

### 4. 明确不做

- OCR、像素级检测或打码、修改图片字节、剥 EXIF；
- 抓取远端 URL 的图、解码 base64 看内容；
- 非模型请求（出口脱敏的存储路径）的图片；
- 流式层不认识的 block 类型里夹带的图片数据（没有结构可认）。

## Consequences

- 默认行为不变；多模态截图照常能发。但记录多出一类行（纯图片请求），量会比以前大——这是有意的：以前它们完全不可见。
- 图片计数是「按结构认出来的数量」，不是安全扫描结论。界面文案必须写「未扫描」，不能写成「已保护」或「已脱敏」。
- `images: block` 会拦掉所有带图请求，包括没有敏感内容的正常截图；所以默认 `allow`，由用户自己打开。
- 将来要做 OCR 时，`countImages` 与 `images` 字段是现成的挂载点；OCR 应作为独立 ADR 和同一开关的第三档（如 `scan`），不混进这一版。
- 测试：`test/images.test.ts`（各协议识别、data URL、tool_result 递归、定义区不误报、计数不重复）、dispatcher 拦截/放行与记录各一条、stream 一条；`fields.test.ts` 自动覆盖新配置项与双语 `cfg.f.images`。
