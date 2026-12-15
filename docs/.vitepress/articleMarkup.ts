import type { MarkdownRenderer } from 'vitepress'

type Token = ReturnType<MarkdownRenderer['parse']>[number]

// A blockquote that opens with one of these bold labels becomes a coloured callout.
const callouts: [RegExp, string][] = [
  [/^(?:หมายเหตุ|note)\s*:?$/iu, 'note'],
  [/^(?:คำเตือน|ข้อควรระวัง|warning|caution)\s*:?$/iu, 'warning'],
  [/^(?:คำแนะนำ|เคล็ดลับ|tip)\s*:?$/iu, 'tip'],
]

// Article layout of the design canvas, derived from plain Markdown because content may not use raw HTML:
// the article header follows the title, "### 1. Step" headings become numbered steps with an indented body,
// and labelled blockquotes become callouts. The tags emitted here are fixed strings, never content.
export function articleMarkup(md: MarkdownRenderer) {
  md.core.ruler.push('docs_article_markup', state => {
    const tokens = state.tokens
    const out: Token[] = []
    const html = (content: string) => {
      const token = new state.Token('html_block', '', 0)
      token.content = content + '\n'
      token.block = true
      return token
    }
    let stepOpen = false
    for (let index = 0; index < tokens.length; index++) {
      const token = tokens[index]
      const topHeading = token.type === 'heading_open' && token.level === 0
      if (topHeading && /^h[1-3]$/u.test(token.tag) && stepOpen) {
        out.push(html('</div>'))
        stepOpen = false
      }
      if (topHeading && token.tag === 'h3') {
        const text = tokens[index + 1]?.children?.[0]
        const step = text?.type === 'text' ? /^(\d{1,2})\.\s+(?=\S)/u.exec(text.content) : null
        if (text && step) {
          token.attrJoin('class', 'doc-step')
          token.attrSet('data-step', step[1])
          text.content = text.content.slice(step[0].length)
          out.push(token, tokens[index + 1], tokens[index + 2], html('<div class="doc-step-body">'))
          index += 2
          stepOpen = true
          continue
        }
      }
      if (token.type === 'blockquote_open') {
        // markdown-it may emit an empty text token before the opening marker.
        const label = tokens[index + 2]?.children?.filter(child => child.type !== 'text' || child.content)
        const kind = label?.[0]?.type === 'strong_open' && label[1]?.type === 'text' &&
          callouts.find(([pattern]) => pattern.test(label[1].content.trim()))?.[1]
        if (kind) token.attrJoin('class', 'doc-callout doc-' + kind)
      }
      out.push(token)
      if (index === 2 && token.type === 'heading_close' && token.tag === 'h1') out.push(html('<ArticleHeader />'))
    }
    if (stepOpen) out.push(html('</div>'))
    state.tokens = out
  })
}
