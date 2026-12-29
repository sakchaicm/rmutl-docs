import { readFileSync } from 'node:fs'
import Ajv2020 from 'ajv/dist/2020.js'
import addFormats from 'ajv-formats'
import { parse, parseDocument } from 'yaml'
import { categories, subcategories } from './catalog.ts'
import type { Category, Language } from './catalog.ts'

export interface Metadata {
  doc_id: string
  title: string
  description: string
  version: string
  lang: Language
  category: Category
  subcategory?: string
  type: string
  status: 'draft' | 'in_review' | 'approved' | 'published' | 'archived' | 'retired'
  visibility: 'public' | 'internal' | 'restricted'
  owner: string | null
  reviewer: string | null
  approval_ref: string | null
  reviewed_at: string | null
  next_review_at: string | null
  source_ids: string[]
  original_author_ref: string | null
  tags: string[]
  keywords?: string[]
  translated_from_version: string | null
  audience: string[]
  slug: string
}

const schema = parse(readFileSync(new URL('../schema/metadata.schema.yaml', import.meta.url), 'utf8'))
const ajv = new Ajv2020({ allErrors: true, strictTypes: false })
addFormats(ajv, ['date'])
const validate = ajv.compile<Metadata>(schema)

export function readMarkdown(markdown: string, name: string) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/u.exec(markdown)
  if (!match) throw new Error('Missing metadata: ' + name)
  const data = parseDocument(match[1], { uniqueKeys: true })
  if (data.errors.length) throw new Error('Invalid metadata YAML: ' + name)
  const metadata: unknown = data.toJS({ maxAliasCount: 0 })
  if (!validate(metadata)) {
    throw new Error('Invalid metadata for ' + name + ': ' + ajv.errorsText(validate.errors))
  }
  const category = categories.find(category => category.slug === metadata.category)
  if (metadata.subcategory && !subcategories.some(entry => entry.category === metadata.category && entry.slug === metadata.subcategory)) {
    throw new Error('Unknown subcategory for category: ' + name)
  }
  if (!metadata.doc_id.startsWith('DOCS-' + category?.code + '-' + metadata.type + '-') ||
      [metadata.title, metadata.description, ...(metadata.keywords ?? [])].some(value =>
        !value.trim() || /[<>{}\x00-\x1f]|&(?:#[0-9]+|#x[0-9a-f]+|[a-z][a-z0-9]*);/iu.test(value))) {
    throw new Error('Inconsistent metadata: ' + name)
  }
  if (metadata.reviewed_at && metadata.next_review_at &&
      metadata.reviewed_at >= metadata.next_review_at) {
    throw new Error('Invalid metadata review interval: ' + name)
  }
  return { metadata, body: markdown.slice(match[0].length) }
}
