import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, expect, it } from 'vitest'
import { auditSite } from '../../scripts/audit.ts'
import { digest } from '../../scripts/publication.ts'

let path: string
beforeEach(() => {
  path = mkdtempSync(join(tmpdir(), 'docs-audit-'))
  mkdirSync(join(path, 'assets'))
})
afterEach(() => rmSync(path, { recursive: true, force: true }))

it('fails on undeclared public files and source maps', () => {
  for (const file of ['download.pdf', 'app.js.map']) {
    writeFileSync(join(path, file), 'private fixture')
    expect(() => auditSite(path, { articles: [], assets: new Map() })).toThrow(/unexpected artifact/i)
    rmSync(join(path, file))
  }
})

it('scans generated JS bundles for prohibited markers', () => {
  const script = Buffer.from('console.log("SYNTHETIC_RESTRICTED_NEVER_PUBLIC")')
  writeFileSync(join(path, 'assets', 'app.Ab12_cdX.js'), script)
  expect(() => auditSite(path, { articles: [], assets: new Map() }, ['SYNTHETIC_RESTRICTED_NEVER_PUBLIC'],
    { 'assets/app.Ab12_cdX.js': digest(script) })).toThrow(/prohibited/i)
})

it('admits brand files only when they match the source bytes', () => {
  writeFileSync(join(path, 'favicon.svg'), '<svg xmlns="http://www.w3.org/2000/svg"/>')
  expect(() => auditSite(path, { articles: [], assets: new Map() })).toThrow(/brand file differs/i)
})

it('rejects a hashed-looking bundle omitted by Rollup', () => {
  writeFileSync(join(path, 'assets', 'extra.Ab12_cdX.js'), 'export {}')
  expect(() => auditSite(path, { articles: [], assets: new Map() }, [], {})).toThrow(/unexpected artifact/i)
})
