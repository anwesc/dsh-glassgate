/**
 * Build for the merged dsh-glassgate plugin package.
 *
 * Two artifacts, two worlds:
 * - `src/index.ts` → `lib/index.js`: the host half, an ordinary Node ESM module.
 *   It mounts both the glassbox observer/seams routes and the privacy gateway.
 * - `src/client/index.ts` → `lib/client.js`: the browser half, wrapped in the
 *   host's `window.__ModuleLoader__.load({ id, factory })` closure so the web
 *   shell can register it as a dynamic bundle. It registers both UI surfaces.
 */
import { defineConfig } from 'tsdown'

/** Plugin id: the module-loader registration key and the patch row id. */
const ID = 'dsh-glassgate'

/**
 * Specifiers that stay `require(...)` in the browser bundle: shell module-table
 * entries. Nothing else is imported at runtime.
 */
const CLIENT_EXTERNALS = [
  'react',
  'react/jsx-runtime',
  'react-dom',
  'react-dom/client',
  '@deepseek-ai/cordis',
  '@deepseek-ai/dsh-client-ui-slots',
  '@deepseek-ai/dsh-client-ui-primitives',
  '@deepseek-ai/dsh-client-ui-conversation',
  '@deepseek-ai/dsh-client-ui-settings',
  '@deepseek-ai/dsh-client-ui-plugin-manager',
  '@deepseek-ai/dsh-client-locale',
  '@deepseek-ai/dsh-client-connection',
]

const HOST_EXTERNALS = [/^@deepseek-ai\//, /^node:/, 'undici']

export default defineConfig([
  {
    name: `${ID}/host`,
    entry: { index: 'src/index.ts' },
    outDir: 'lib',
    format: ['esm'],
    platform: 'node',
    target: 'es2024',
    dts: false,
    clean: true,
    sourcemap: true,
    fixedExtension: false,
    deps: { neverBundle: HOST_EXTERNALS },
    outputOptions: { entryFileNames: 'index.js' },
  },
  {
    name: `${ID}/client`,
    entry: { client: 'src/client/index.ts' },
    outDir: 'lib',
    // CJS factory body: the module loader's `require` is synchronous.
    format: ['cjs'],
    platform: 'browser',
    target: 'es2022',
    dts: false,
    clean: false,
    sourcemap: true,
    deps: { neverBundle: CLIENT_EXTERNALS },
    outputOptions: {
      entryFileNames: 'client.js',
      banner: `window.__ModuleLoader__.load({ id: ${JSON.stringify(ID)}, factory: (require) => {`,
      footer: 'return module.exports; } });',
      intro: 'var module = { exports: {} }; var exports = module.exports;',
    },
  },
])
