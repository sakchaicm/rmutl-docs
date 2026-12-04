import { createHash } from 'node:crypto'

export const privateMarkers = ['SYNTHETIC_DRAFT_NEVER_PUBLIC', 'SYNTHETIC_RESTRICTED_NEVER_PUBLIC', 'SYNTHETIC_UNAUTHORIZED_ASSET']
export const fixtureImage = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGOo8NP+DwAEJAHxAJhfBgAAAABJRU5ErkJggg==', 'base64')

export function article(overrides: Record<string, unknown> = {}, body = '## คู่มือดอกบัว\n\nlotusguide synthetic fixture.\n') {
  const metadata = {
    doc_id: 'DOCS-ACC-KB-901',
    title: 'บทความสังเคราะห์ดอกบัว',
    description: 'ข้อมูลสังเคราะห์สำหรับทดสอบเท่านั้น',
    version: '1.0.0',
    lang: 'th',
    category: 'account',
    type: 'KB',
    status: 'approved',
    visibility: 'public',
    owner: 'Synthetic owner',
    reviewer: 'Synthetic reviewer',
    approval_ref: 'SYNTHETIC-REVIEW-01',
    reviewed_at: '2026-12-04',
    next_review_at: '2099-12-04',
    source_ids: [],
    original_author_ref: 'Synthetic test suite',
    tags: ['lotus'],
    translated_from_version: null,
    audience: ['public'],
    slug: 'sample-fixture',
    ...overrides,
  }
  return `---\n${JSON.stringify(metadata)}\n---\n${body}\n`
}

export function approvalFor(markdown: string, lang = 'th', file = 'th.md') {
  return {
    schema: 1,
    mode: 'test',
    file,
    doc_id: 'DOCS-ACC-KB-901',
    lang,
    approval_ref: 'SYNTHETIC-REVIEW-01',
    sha256: createHash('sha256').update(markdown).digest('hex'),
    assets: {},
  }
}
