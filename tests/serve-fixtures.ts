import { mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { readPublication } from '../scripts/publication.ts'
import { buildSite, newRun, serveSite } from '../scripts/site.ts'
import { article, fixtureImage, privateMarkers } from './fixtures/publication.ts'

const run = newRun()
const root = join(run, 'fixture-input')
const articles = join(root, 'articles')
const assets = join(root, 'assets')
mkdirSync(articles, { recursive: true })
mkdirSync(assets)
const thai = article({
  keywords: ['คู่มือดอกบัว', 'ดอกบัว'],
}, '## คู่มือดอกบัว\n\nlotusguide synthetic fixture.\n\n![จุดสังเคราะห์](/media/dot.png)\n\n> [!NOTE] ข้อความตัวอย่าง')
const en = article({
  lang: 'en', translated_from_version: '1.0.0',
  title: 'Synthetic English lotus guide', description: 'Synthetic test data only',
  keywords: ['Lotus Guide', 'Help & Support'],
}, '## Lotus reference\n\nlotusguide synthetic fixture.')
const second = article({
  doc_id: 'DOCS-NET-KB-902', category: 'network', slug: 'thai-only',
  title: 'บทความสังเคราะห์ภาษาไทย',
}, '## เอกสารภาษาไทย\n\nSynthetic Thai-only fixture.')
writeFileSync(join(articles, 'th.md'), thai)
writeFileSync(join(articles, 'en.md'), en)
writeFileSync(join(articles, 'thai-only.md'), second)
writeFileSync(join(articles, 'system.md'), article({
  doc_id: 'DOCS-SYS-HT-903', category: 'systems', subcategory: 'e-profile', type: 'HT', slug: 'system-fixture',
  title: 'คู่มือระบบตัวอย่าง',
}, '## ขั้นตอนตัวอย่าง\n\nSynthetic system fixture.'))
writeFileSync(join(articles, 'draft.md'), article({ status: 'draft', slug: 'draft-fixture', keywords: [privateMarkers[0]] }, privateMarkers[0]))
writeFileSync(join(articles, 'restricted.md'), article({ visibility: 'restricted', slug: 'restricted-fixture', keywords: [privateMarkers[1]] }, privateMarkers[1]))
writeFileSync(join(assets, 'orphan.png'), privateMarkers[2])
writeFileSync(join(assets, 'dot.png'), fixtureImage)

const publication = readPublication(root)
try {
  const views = new Map([['DOCS-ACC-KB-901', 1234], ['DOCS-NET-KB-902', 0]])
  const { output, hashes } = await buildSite(run, publication, privateMarkers, views)
  const server = serveSite(output, hashes, Number(process.env.DOCS_E2E_PORT ?? '4174'))
  for (const signal of ['SIGINT', 'SIGTERM'] as const) {
    process.on(signal, () => server.close(() => process.exit(0)))
  }
} finally {
  process.on('exit', () => rmSync(run, { recursive: true, force: true }))
}
