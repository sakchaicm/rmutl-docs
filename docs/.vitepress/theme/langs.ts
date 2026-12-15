import { computed } from 'vue'
import { useData } from 'vitepress'

// Replaces VitePress's theme-default useLangs (aliased in config.ts). The language menu opens the
// same page in the other language: an article's translation (or the English category when there
// is none), and the same home or category page. Hashes are dropped because anchors differ by language.
export function useLangs({ correspondingLink = false } = {}) {
  const { site, localeIndex, page, frontmatter } = useData()

  const currentLang = computed(() => ({
    label: site.value.locales[localeIndex.value]?.label,
    link: site.value.locales[localeIndex.value]?.link ||
      (localeIndex.value === 'root' ? '/' : `/${localeIndex.value}/`),
  }))

  function target(key: string, root: string) {
    if (!correspondingLink || page.value.isNotFound) return root
    const alternate: unknown = frontmatter.value.article?.alternate
    if (typeof alternate === 'string') return alternate
    // Home and category pages exist in every language.
    const path = page.value.relativePath.replace(/^en\//, '').replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
    return (key === 'root' ? '/' : root) + path
  }

  const localeLinks = computed(() => Object.entries(site.value.locales).flatMap(([key, value]) => {
    if (currentLang.value.label === value.label) return []
    const root = value.link || (key === 'root' ? '/' : `/${key}/`)
    return { text: value.label, link: target(key, root) }
  }))

  return { localeLinks, currentLang }
}
