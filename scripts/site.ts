import { createServer as httpServer } from 'node:http'
import { mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, rmdirSync, writeFileSync } from 'node:fs'
import { extname, join, resolve, sep } from 'node:path'
import { isDeepStrictEqual } from 'node:util'
import { build, createServer } from 'vitepress'
import { auditSite } from './audit.ts'
import { assertPath, digest, readJson, readPublication } from './publication.ts'
import type { Publication } from './publication.ts'
import { stageSite } from './stage.ts'

const root = resolve(import.meta.dirname, '..')
const docs = join(root, 'docs')
const work = join(root, '.work')
const release = join(docs, '.vitepress', 'dist')
const receipt = join(work, 'dist-sha256.json')

function publication() {
  const content = join(root, 'content')
  const manifests = join(content, 'manifests')
  assertPath(content, 'directory')
  assertPath(manifests, 'directory')
  const template = readJson(join(manifests, 'trusted-signers.json'))
  if (!isDeepStrictEqual(template, {})) throw new Error('The repository signer template must remain empty')
  const trusted = process.env.DOCS_TRUSTED_SIGNERS ? JSON.parse(process.env.DOCS_TRUSTED_SIGNERS) : template
  const inventory = readFileSync(join(root, 'inventory', 'content-inventory.csv'), 'utf8')
  const sourceIds = new Set([...inventory.matchAll(/^([AH][0-9]{3}),/gm)].map(match => match[1]))
  return readPublication(join(content, 'approved'), trusted, {
    approvalFile: join(manifests, 'approvals.json'), sourceIds,
  })
}

export function newRun() {
  if (!assertPath(work, 'directory', true)) mkdirSync(work)
  assertPath(work, 'directory')
  return mkdtempSync(join(work, 'site-'))
}

function removeGenerated(path: string) {
  // All recursive cleanup is confined to this workspace's generated directories.
  const target = resolve(path)
  if (!target.startsWith(work + sep) && target !== release) throw new Error('Invalid cleanup directory')
  if (assertPath(target, 'directory', true)) rmSync(target, { recursive: true })
}

export async function buildSite(run: string, content: Publication, markers: string[] = []) {
  stageSite(run, content)
  process.env.DOCS_INTERNAL_STAGE = run
  const output = join(run, 'dist')
  await build(docs, { onAfterConfigResolve(config) { config.tempDir = join(run, 'ssr') } })
  const bundles = readJson(join(run, 'rollup.json')) as Record<string, string>
  const hashes = auditSite(output, content, markers, bundles)
  console.log('Artifact audit:', Object.keys(hashes).length, 'files;', content.articles.length, 'signed articles;', content.assets.size, 'approved assets')
  return { output, hashes, bundles }
}

function installBuild(output: string, buildReceipt: Record<string, Record<string, string>>, run: string) {
  assertPath(docs, 'directory')
  assertPath(join(docs, '.vitepress'), 'directory')
  const lock = join(work, 'publish.lock')
  mkdirSync(lock)
  const previous = join(run, 'previous')
  let promoted = false
  try {
    if (assertPath(release, 'directory', true)) renameSync(release, previous)
    renameSync(output, release)
    promoted = true
    writeFileSync(join(run, 'receipt.json'), JSON.stringify(buildReceipt, null, 2) + '\n', { flag: 'wx' })
    renameSync(join(run, 'receipt.json'), receipt)
  } catch (error) {
    if (promoted) removeGenerated(release)
    if (assertPath(previous, 'directory', true)) renameSync(previous, release)
    throw error
  } finally {
    rmdirSync(lock)
  }
}

const contentTypes: Record<string, string> = {
  '.html': 'text/html; charset=UTF-8', '.xml': 'application/xml', '.json': 'application/json',
  '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2',
  '.png': 'image/png', '.webp': 'image/webp',
}

export function serveSite(directory: string, hashes: Record<string, string>, port: number) {
  return httpServer((request, response) => {
    let requested: URL
    try { requested = new URL(request.url ?? '', 'http://127.0.0.1') }
    catch { response.writeHead(400).end(); return }
    if (requested.origin !== 'http://127.0.0.1' || !['HEAD', 'GET'].includes(request.method ?? '')) {
      response.writeHead(400).end()
      return
    }
    const path = requested.pathname.slice(1)
    const candidates = [path, path + (path.endsWith('/') || !path ? 'index.html' : '.html'), path + '/index.html']
    const match = candidates.find(file => Object.hasOwn(hashes, file))
    const file = match ?? '404.html'
    let bytes: Buffer
    try {
      bytes = readFileSync(join(directory, file))
      if (digest(bytes) !== hashes[file]) throw new Error('Preview artifact has changed')
    } catch {
      response.writeHead(503).end('Verified build is unavailable')
      return
    }
    response.writeHead(match ? 200 : 404, {
      'Content-Type': contentTypes[extname(file)] ?? 'application/octet-stream',
      'X-Content-Type-Options': 'nosniff',
    })
    if (request.method === 'HEAD') response.end()
    else response.end(bytes)
  }).listen(port, '127.0.0.1', () => console.log('RMUTL Docs preview at http://127.0.0.1:' + port))
}

async function main() {
  const command = process.argv[2]
  if (process.env.VERCEL === '1' &&
      (process.env.VERCEL_ENV !== 'preview' || process.env.DOCS_PROTECTED_PREVIEW !== '1')) {
    throw new Error('Production HOLD: Vercel build requires an authorized protected preview')
  }
  const content = publication()
  switch (command) {
    case 'validate':
      console.log('Publication metadata and signatures valid:', content.articles.length, 'public articles')
      return
    case 'prepare': {
      const run = newRun()
      stageSite(run, content)
      console.log('Publication staging:', join(run, 'source'))
      return
    }
    case 'build': {
      const run = newRun()
      try {
        const { output, hashes, bundles } = await buildSite(run, content)
        installBuild(output, { hashes, bundles }, run)
      } finally {
        removeGenerated(run)
      }
      return
    }
    case 'audit':
    case 'preview': {
      assertPath(work, 'directory')
      const previous = readJson(receipt) as { bundles: Record<string, string>; hashes: Record<string, string> }
      const hashes = auditSite(release, content, [], previous.bundles)
      if (!isDeepStrictEqual(hashes, previous.hashes)) throw new Error('Static artifact does not match its build receipt')
      console.log('Artifact verified against build receipt:', Object.keys(hashes).length, 'files')
      if (command === 'preview') serveSite(release, hashes, 4173)
      return
    }
    case 'dev': {
      const run = newRun()
      stageSite(run, content)
      process.env.DOCS_INTERNAL_STAGE = run
      const server = await createServer(docs, { host: '127.0.0.1', port: 5173, strictPort: true })
      await server.listen()
      server.printUrls()
      for (const signal of ['SIGINT', 'SIGTERM'] as const) {
        process.on(signal, async () => {
          await server.close()
          removeGenerated(run)
          process.exit(0)
        })
      }
      return
    }
    default:
      throw new Error('Expected validate, prepare, build, audit, preview or dev')
  }
}

if (import.meta.main) await main()
