import { defineConfig } from '@playwright/test'

const port = Number(process.env.DOCS_E2E_PORT ?? '4174')
const baseURL = 'http://127.0.0.1:' + port

export default defineConfig({
  testDir: 'tests/e2e',
  workers: 1,
  use: {
    baseURL,
    channel: process.env.DOCS_E2E_CHANNEL || undefined,
  },
  webServer: {
    command: 'node tests/serve-fixtures.ts',
    url: baseURL,
    env: { DOCS_E2E_PORT: String(port) },
    stdout: 'pipe',
    reuseExistingServer: false,
    timeout: 120_000,
  },
})
