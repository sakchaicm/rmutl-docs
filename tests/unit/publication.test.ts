import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { readPublication } from '../../scripts/publication.ts'
import { article, fixtureImage, privateMarkers } from '../fixtures/publication.ts'

let root: string

function file(path: string, value: string | Buffer) {
  writeFileSync(join(root, path), value)
}

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'docs-publication-'))
  mkdirSync(join(root, 'articles'))
  mkdirSync(join(root, 'assets'))
})

afterEach(() => rmSync(root, { recursive: true, force: true }))

describe('publication boundary', () => {
  it('publishes an approved public article without a signature', () => {
    file('articles/th.md', article())
    expect(readPublication(root).articles[0]?.route).toBe('/account/sample-fixture')
  })

  it('publishes an approved article without owner or reviewer', () => {
    file('articles/th.md', article({ owner: null, reviewer: null, approval_ref: null }))
    expect(readPublication(root).articles).toHaveLength(1)
  })

  it('leaves draft and restricted articles and unreferenced assets out', () => {
    file('articles/draft.md', article({ status: 'draft' }, privateMarkers[0]))
    file('articles/restricted.md', article({ visibility: 'restricted' }, privateMarkers[1]))
    file('assets/orphan.png', privateMarkers[2])
    expect(readPublication(root)).toEqual({ articles: [], assets: new Map() })
  })

  it('requires a review date on approved articles', () => {
    file('articles/th.md', article({ reviewed_at: null }))
    expect(() => readPublication(root)).toThrow(/metadata/i)
  })

  it('rejects invalid metadata and invalid review dates', () => {
    file('articles/th.md', article({ reviewed_at: '2026-02-30' }))
    expect(() => readPublication(root)).toThrow(/metadata/i)
  })

  it('accepts a registered subcategory without changing the canonical article route', () => {
    file('articles/th.md', article({ doc_id: 'DOCS-SYS-KB-901', category: 'systems', subcategory: 'e-profile' }))
    expect(readPublication(root).articles[0]?.route).toBe('/systems/sample-fixture')
  })

  it('rejects a subcategory under the wrong category', () => {
    file('articles/th.md', article({ subcategory: 'e-profile' }))
    expect(() => readPublication(root)).toThrow(/subcategory/i)
  })

  it('rejects an article slug reserved for a subcategory overview', () => {
    file('articles/th.md', article({ doc_id: 'DOCS-SYS-KB-901', category: 'systems', slug: 'e-profile' }))
    expect(() => readPublication(root)).toThrow(/reserved/i)
  })

  it('rejects markup in fields that become staged frontmatter', () => {
    file('articles/th.md', article({ title: '<b>Formatting in title</b>' }))
    expect(() => readPublication(root)).toThrow(/metadata/i)
  })

  it.each([{ keywords: 'lotus' }, { keywords: ['   '] }, { keywords: ['<b>lotus</b>'] }])('rejects malformed keywords: $keywords', ({ keywords }) => {
    file('articles/th.md', article({ keywords }))
    expect(() => readPublication(root)).toThrow(/metadata/i)
  })

  it('rejects template delimiters decoded from Markdown entities', () => {
    file('articles/th.md', article({}, '&#123;&#123;Example&#125;&#125;'))
    expect(() => readPublication(root)).toThrow(/markup/i)
  })

  it('rejects source IDs missing from the inventory', () => {
    file('articles/th.md', article({ source_ids: ['H999'] }))
    expect(() => readPublication(root, { sourceIds: new Set(['H001']) })).toThrow(/source/i)
  })

  it('copies referenced images and rejects missing or malformed ones', () => {
    file('articles/th.md', article({}, '![Synthetic image](/media/dot.png)'))
    expect(() => readPublication(root)).toThrow(/invalid file/i)
    file('assets/dot.png', fixtureImage)
    expect(readPublication(root).assets.get('dot.png')).toEqual(fixtureImage)
    file('assets/dot.png', 'changed')
    expect(() => readPublication(root)).toThrow(/asset/i)
  })

  it('orders articles by doc_id rather than by URL', () => {
    file('articles/a.md', article({ doc_id: 'DOCS-ACC-HT-003', type: 'HT', slug: 'change-password' }))
    file('articles/b.md', article({ doc_id: 'DOCS-ACC-HT-001', type: 'HT', slug: 'register' }))
    file('articles/c.md', article({ doc_id: 'DOCS-ACC-HT-002', type: 'HT', slug: 'reset-password' }))
    expect(readPublication(root).articles.map(entry => entry.route))
      .toEqual(['/account/register', '/account/reset-password', '/account/change-password'])
  })

  it('rejects raw HTML and broken internal links', () => {
    file('articles/th.md', article({}, '<span>Untrusted HTML</span>'))
    expect(() => readPublication(root)).toThrow(/markup/i)
    file('articles/th.md', article({}, '[Missing](/account/not-published)'))
    expect(() => readPublication(root)).toThrow(/internal link/i)
  })
})
