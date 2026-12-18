import { defineConfig } from 'vitest/config'
import { fileURLToPath } from 'node:url'

// Standalone plugin package: its suites live in this package's own tests/.
export default defineConfig({
  resolve: {
    alias: {
      // Platform seed of the Web shell, not an npm dependency: see the stub.
      '@deepseek-ai/dsh-client-ui-primitives': fileURLToPath(new URL('./tests/stubs/ui-primitives.tsx', import.meta.url)),
    },
  },
  test: {
    include: ['tests/**/*.{test,spec}.{ts,tsx}'],
    environment: 'jsdom',
    // The detector suite includes deliberate 512KB/1MB scans; 5s is too tight.
    testTimeout: 30000,
  },
})
