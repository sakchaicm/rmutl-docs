import { createHash, generateKeyPairSync, sign } from 'node:crypto'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { readPublication as read } from '../../scripts/publication.ts'
import { article, approvalFor, fixtureImage, privateMarkers } from '../fixtures/publication.ts'

let root: string
const keys = generateKeyPairSync('ed25519')
const trusted = { lab: {
  key: keys.publicKey.export({ type: 'spki', format: 'pem' }).toString(),
  owner: 'Synthetic owner',
  categories: ['account'],
} }

function readPublication(root: string, signers: unknown) {
  return read(root, signers, { mode: 'test' })
}

function file(path: string, value: string | Buffer) {
  writeFileSync(join(root, path), value)
}

function grant(source = article(), overrides: Record<string, unknown> = {}) {
  const grant = { ...approvalFor(source), ...overrides }
  const payload = Buffer.from(JSON.stringify(grant))
  file('approvals.json', JSON.stringify([{
    signer: 'lab',
    payload: payload.toString('base64url'),
    signature: sign(null, payload, keys.privateKey).toString('base64url'),
  }]))
}

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'docs-publication-'))
  mkdirSync(join(root, 'articles'))
  mkdirSync(join(root, 'assets'))
  file('approvals.json', '[]')
})

afterEach(() => rmSync(root, { recursive: true, force: true }))

describe('publication boundary', () => {
  it('accepts an independently signed public article', () => {
    file('articles/th.md', article())
    grant()
    expect(readPublication(root, trusted).articles[0]?.route).toBe('/account/sample-fixture')
  })

  it('leaves draft and restricted articles and unreferenced assets out', () => {
    file('articles/draft.md', article({ status: 'draft' }, privateMarkers[0]))
    file('articles/restricted.md', article({ visibility: 'restricted' }, privateMarkers[1]))
    file('assets/orphan.png', privateMarkers[2])
    expect(readPublication(root, trusted)).toEqual({ articles: [], assets: new Map() })
  })

  it('rejects invalid metadata and invalid review dates', () => {
    file('articles/th.md', article({ reviewed_at: '2026-02-30' }))
    expect(() => readPublication(root, trusted)).toThrow(/metadata/i)
  })

  it('rejects markup in fields that become staged frontmatter', () => {
    file('articles/th.md', article({ title: '<b>Formatting in title</b>' }))
    expect(() => readPublication(root, trusted)).toThrow(/metadata/i)
  })

  it('rejects template delimiters decoded from Markdown entities', () => {
    const source = article({}, '&#123;&#123;Example&#125;&#125;')
    file('articles/th.md', source)
    grant(source)
    expect(() => readPublication(root, trusted)).toThrow(/markup/i)
  })

  it('requires approval independently of status', () => {
    file('articles/th.md', article())
    expect(() => readPublication(root, trusted)).toThrow(/approval/i)
  })

  it('rejects synthetic grants in publication mode even with the matching public key', () => {
    file('articles/th.md', article())
    grant()
    expect(() => read(root, trusted)).toThrow(/approval payload/i)
  })

  it('rejects a signed article when the key belongs to a different owner', () => {
    const source = article({ owner: 'Other owner' })
    file('articles/th.md', source)
    grant(source)
    expect(() => readPublication(root, trusted)).toThrow(/mismatched approval/i)
  })

  it('rejects modified Markdown and untrusted signers', () => {
    grant()
    file('articles/th.md', article() + '\nEdited after signature')
    expect(() => readPublication(root, trusted)).toThrow(/digest/i)
    expect(() => readPublication(root, {})).toThrow(/signer/i)
  })

  it('rejects a modified image even when the article is unchanged', () => {
    const body = article({}, '![Synthetic image](/media/dot.png)')
    file('articles/th.md', body)
    grant(body, { assets: { 'dot.png': createHash('sha256').update(fixtureImage).digest('hex') } })
    file('assets/dot.png', fixtureImage)
    expect(readPublication(root, trusted).assets.get('dot.png')).toEqual(fixtureImage)
    file('assets/dot.png', 'changed')
    expect(() => readPublication(root, trusted)).toThrow(/asset/i)
  })

  it('rejects unsigned assets and unsupported markup', () => {
    const image = article({}, '![Unauthorized](/media/dot.png)')
    file('articles/th.md', image)
    grant(image)
    expect(() => readPublication(root, trusted)).toThrow(/asset/i)

    const markup = article({}, '<span>Untrusted HTML</span>')
    file('articles/th.md', markup)
    grant(markup)
    expect(() => readPublication(root, trusted)).toThrow(/markup/i)
  })
})
