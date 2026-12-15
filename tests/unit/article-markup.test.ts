import MarkdownIt from 'markdown-it'
import { expect, it } from 'vitest'
import type { MarkdownRenderer } from 'vitepress'
import { articleMarkup } from '../../docs/.vitepress/articleMarkup.ts'

function render(source: string) {
  const md = new MarkdownIt({ html: false })
  articleMarkup(md as unknown as MarkdownRenderer)
  return md.render(source)
}

it('places the article header after the title only', () => {
  expect(render('# Title\n\nBody')).toBe('<h1>Title</h1>\n<ArticleHeader />\n<p>Body</p>\n')
  expect(render('Intro\n\n# Later title')).not.toContain('ArticleHeader')
})

it('turns numbered third-level headings into steps that end at the next heading', () => {
  const html = render('## Steps\n\n### 1. Open\n\nDo this\n\n### 2. Save\n\nDone\n\n## After\n\n### Plain')
  expect(html).toContain('<h3 class="doc-step" data-step="1">Open</h3>\n<div class="doc-step-body">\n<p>Do this</p>\n</div>')
  expect(html).toContain('<h3 class="doc-step" data-step="2">Save</h3>\n<div class="doc-step-body">\n<p>Done</p>\n</div>\n<h2>After</h2>')
  expect(html).toContain('<h3>Plain</h3>')
  expect(html.match(/<div/g)).toHaveLength(html.match(/<\/div>/g)!.length)
})

it('labels callout blockquotes and leaves raw HTML escaped', () => {
  expect(render('> **หมายเหตุ:** ข้อความ')).toContain('<blockquote class="doc-callout doc-note">')
  expect(render('> **คำเตือน:** ข้อความ')).toContain('<blockquote class="doc-callout doc-warning">')
  expect(render('> [!NOTE] ข้อความ')).toContain('<blockquote>')
  expect(render('### 1. <script>alert(1)</script>')).toContain('&lt;script&gt;')
})
