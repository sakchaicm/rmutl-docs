import { generateKeyPairSync, sign } from 'node:crypto'
import { mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { digest, readPublication } from '../scripts/publication.ts'
import { buildSite, newRun, serveSite } from '../scripts/site.ts'
import { approvalFor, article, fixtureImage, privateMarkers } from './fixtures/publication.ts'

const run = newRun()
const root = join(run, 'fixture-input')
const articles = join(root, 'articles')
const assets = join(root, 'assets')
mkdirSync(articles, { recursive: true })
mkdirSync(assets)
const thai = article({}, '## คู่มือดอกบัว\n\nlotusguide synthetic fixture.\n\n![จุดสังเคราะห์](/media/dot.png)\n\n> [!NOTE] ข้อความตัวอย่าง')
const en = article({
  lang: 'en', translated_from_version: '1.0.0',
  title: 'Synthetic English lotus guide', description: 'Synthetic test data only',
}, '## Lotus reference\n\nlotusguide synthetic fixture.')
const second = article({
  doc_id: 'DOCS-NET-KB-902', category: 'network', slug: 'thai-only',
  title: 'บทความสังเคราะห์ภาษาไทย',
}, '## เอกสารภาษาไทย\n\nSynthetic Thai-only fixture.')
writeFileSync(join(articles, 'th.md'), thai)
writeFileSync(join(articles, 'en.md'), en)
writeFileSync(join(articles, 'thai-only.md'), second)
writeFileSync(join(articles, 'draft.md'), article({ status: 'draft', slug: 'draft-fixture' }, privateMarkers[0]))
writeFileSync(join(articles, 'restricted.md'), article({ visibility: 'restricted', slug: 'restricted-fixture' }, privateMarkers[1]))
writeFileSync(join(assets, 'orphan.png'), privateMarkers[2])
writeFileSync(join(assets, 'dot.png'), fixtureImage)

const keys = generateKeyPairSync('ed25519')
const signed = [
  { ...approvalFor(thai), assets: { 'dot.png': digest(fixtureImage) } },
  approvalFor(en, 'en', 'en.md'),
  { ...approvalFor(second, 'th', 'thai-only.md'), doc_id: 'DOCS-NET-KB-902' },
].map(grant => {
  const payload = Buffer.from(JSON.stringify(grant))
  return {
    signer: 'test',
    payload: payload.toString('base64url'),
    signature: sign(null, payload, keys.privateKey).toString('base64url'),
  }
})
writeFileSync(join(root, 'approvals.json'), JSON.stringify(signed))
const publication = readPublication(root, { test: {
  key: keys.publicKey.export({ type: 'spki', format: 'pem' }).toString(),
  owner: 'Synthetic owner', categories: ['account', 'network'],
} }, { mode: 'test' })
try {
  const { output, hashes } = await buildSite(run, publication, privateMarkers)
  const server = serveSite(output, hashes, Number(process.env.DOCS_E2E_PORT ?? '4174'))
  for (const signal of ['SIGINT', 'SIGTERM'] as const) {
    process.on(signal, () => server.close(() => process.exit(0)))
  }
} finally {
  process.on('exit', () => rmSync(run, { recursive: true, force: true }))
}
