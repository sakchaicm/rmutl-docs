<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useData, useRoute } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import AnalyticsConsent from './AnalyticsConsent.vue'
import ArticleList from './components/ArticleList.vue'
import CatalogPage from './components/CatalogPage.vue'
import DocBreadcrumb from './components/DocBreadcrumb.vue'
import DocMetadata from './components/DocMetadata.vue'
import KnowledgeHero from './components/KnowledgeHero.vue'
import KnowledgePage from './components/KnowledgePage.vue'
import ServiceCategoryGrid from './components/ServiceCategoryGrid.vue'
import ServiceShortcuts from './components/ServiceShortcuts.vue'
import SupportBanner from './components/SupportBanner.vue'
import { audienceName, typeName } from './components/docLabels.ts'
import { categories, localizedPath, subcategories, subcategoryPath } from '../../../scripts/catalog.ts'
import type { Category, Language } from '../../../scripts/catalog.ts'

const { frontmatter, theme } = useData()
const route = useRoute()
const mounted = ref(false)
onMounted(() => { mounted.value = true })

const language = computed<Language>(() => frontmatter.value.catalogLanguage ?? frontmatter.value.article?.lang ??
  (mounted.value && route.path.startsWith('/en/') ? 'en' : 'th'))
const thai = computed(() => language.value === 'th')
const article = computed(() => frontmatter.value.article)
const parent = computed(() => {
  const category = categories.find(entry => entry.slug === article.value?.category)
  return category && {
    title: category[language.value],
    route: localizedPath(language.value, '/' + category.slug + '/'),
  }
})

const articleSubcategory = computed(() => {
  const entry = subcategories.find(entry => entry.category === article.value?.category && entry.slug === article.value?.subcategory)
  return entry && { title: entry[language.value], route: subcategoryPath(language.value, entry) }
})

// Only article links contribute to the count; category and subcategory overview routes end in '/'.
type SidebarItem = { link?: string; items?: SidebarItem[] }
function countLinks(items: SidebarItem[]): number {
  return items.reduce((total, item) => total + (item.link && !item.link.endsWith('/') ? 1 : 0) + countLinks(item.items ?? []), 0)
}
function articleCount(slug: Category) {
  const sidebar = theme.value.sidebar as Record<string, SidebarItem[]> | undefined
  const group = sidebar?.[localizedPath(language.value, '/' + slug + '/')]?.[0]
  return countLinks(group?.items ?? [])
}
</script>

<template>
  <DefaultTheme.Layout>
    <template #nav-bar-title-before>
      <!-- Site mark (design option C); decorative because the title text names the site. -->
      <svg class="brand-mark" viewBox="0 0 64 64" width="32" height="32" aria-hidden="true" focusable="false">
        <path class="brand-mark-page" d="M14 0H44L64 20V50a14 14 0 0 1-14 14H14A14 14 0 0 1 0 50V14A14 14 0 0 1 14 0Z" />
        <path class="brand-mark-fold" d="M44 0V14a6 6 0 0 0 6 6H64Z" />
        <path class="brand-mark-letter" fill-rule="evenodd" d="M17 20H33a10 10 0 0 1 3.6 19.3L44 50H35l-6.3-10H25V50H17ZM25 27v6h7.5a3 3 0 0 0 0-6Z" />
      </svg>
    </template>
    <template v-if="frontmatter.layout === 'home'" #home-hero-before>
      <main class="catalog">
        <KnowledgeHero :title="frontmatter.title" :language="language">
          <!-- Hero image (design option B): fanned documents with a search bar. Decorative. -->
          <svg class="home-hero-art" viewBox="0 0 640 640" aria-hidden="true" focusable="false">
            <defs>
              <filter id="hero-art-blur" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="48" /></filter>
              <filter id="hero-art-lift" filterUnits="userSpaceOnUse" x="-200" y="-200" width="1040" height="1040"><feDropShadow class="hero-art-shadow" dx="0" dy="14" stdDeviation="14" flood-color="#2a1806" /></filter>
            </defs>
            <g filter="url(#hero-art-blur)">
              <circle class="hero-art-glow-1" cx="250" cy="240" r="130" fill="#e0b36a" />
              <circle class="hero-art-glow-2" cx="390" cy="340" r="160" fill="#c8962e" />
              <circle class="hero-art-glow-3" cx="300" cy="450" r="110" fill="#92602c" />
            </g>
            <g transform="translate(0 -36)">
              <g transform="rotate(-15 320 360)">
                <rect class="hero-art-back" x="186" y="120" width="248" height="330" rx="26" />
                <rect class="hero-art-back-line" x="216" y="160" width="100" height="12" rx="6" /><rect class="hero-art-back-line" x="216" y="188" width="60" height="10" rx="5" />
              </g>
              <g transform="rotate(-4 320 360)">
                <rect x="196" y="116" width="248" height="330" rx="26" fill="#92602c" />
                <rect x="226" y="150" width="110" height="12" rx="6" fill="#c89a5c" />
              </g>
              <g transform="rotate(8 320 360)">
                <g filter="url(#hero-art-lift)"><rect x="204" y="112" width="248" height="330" rx="26" fill="#ffffff" stroke="#6b3f17" stroke-width="10" /></g>
                <g transform="translate(232 140) scale(1.25)"><path class="hero-art-page" d="M14 0H44L64 20V50a14 14 0 0 1-14 14H14A14 14 0 0 1 0 50V14A14 14 0 0 1 14 0Z" /><path class="hero-art-gold" d="M44 0V14a6 6 0 0 0 6 6H64Z" /><path fill="#ffffff" fill-rule="evenodd" d="M17 20H33a10 10 0 0 1 3.6 19.3L44 50H35l-6.3-10H25V50H17ZM25 27v6h7.5a3 3 0 0 0 0-6Z" /></g>
                <rect class="hero-art-gold" x="232" y="246" width="110" height="14" rx="7" />
                <rect x="232" y="276" width="190" height="10" rx="5" fill="#e4ddd3" /><rect x="232" y="298" width="190" height="10" rx="5" fill="#e4ddd3" /><rect x="232" y="320" width="130" height="10" rx="5" fill="#e4ddd3" />
              </g>
              <g filter="url(#hero-art-lift)">
                <rect x="150" y="424" width="340" height="68" rx="34" fill="#f8f6f3" stroke="#6b3f17" stroke-width="5" />
                <circle cx="190.8" cy="457" r="11.56" fill="none" stroke="#7a4a1e" stroke-width="5" /><path d="M199.47 465.67l9.25 9.25" stroke="#7a4a1e" stroke-width="5" stroke-linecap="round" />
                <rect x="221.4" y="449.84" width="153" height="16.32" rx="8.16" fill="#d9cfc2" />
                <rect x="418" y="444" width="48" height="28" rx="8" fill="#ffffff" stroke="#d9cfc2" stroke-width="2" /><rect x="430" y="455" width="24" height="6" rx="3" fill="#8f8475" />
              </g>
            </g>
          </svg>
        </KnowledgeHero>
        <ServiceShortcuts :language="language" />
        <ServiceCategoryGrid :language="language" :count-articles="articleCount" />

        <div v-if="frontmatter.recommended?.length || frontmatter.recent?.length" class="home-editorial">
          <section v-if="frontmatter.recommended?.length" aria-labelledby="recommended-title">
            <h2 id="recommended-title">{{ thai ? 'คู่มือแนะนำ' : 'Recommended guides' }}</h2>
            <ArticleList :entries="frontmatter.recommended" :language="language" />
          </section>
          <section v-if="frontmatter.recent?.length" aria-labelledby="recent-title">
            <h2 id="recent-title">{{ thai ? 'อัปเดตล่าสุด' : 'Recently updated' }}</h2>
            <ArticleList :entries="frontmatter.recent" :language="language" dates />
          </section>
        </div>

        <SupportBanner :language="language" />
      </main>
    </template>
    <template v-if="frontmatter.catalogPage" #page-top>
      <KnowledgePage v-if="frontmatter.catalogPage === 'knowledge'" :title="frontmatter.title" :language="language"
        :entries="frontmatter.entries" :faq="frontmatter.faq ?? []" />
      <CatalogPage v-else :title="frontmatter.title" :language="language" :section="frontmatter.catalogPage"
        :subcategory="frontmatter.subcategory" :entries="frontmatter.entries" :count-articles="articleCount" />
    </template>
    <template #doc-before>
      <template v-if="article && parent">
        <DocBreadcrumb :language="language" :parent="parent" :subcategory="articleSubcategory" />
        <p v-if="article.type" class="article-tags">
          <span class="doc-tag strong">{{ typeName(article.type, language) }}</span>
          <span v-for="audience in article.audience" :key="audience" class="doc-tag">{{ audienceName(audience, language) }}</span>
        </p>
      </template>
      <DocBreadcrumb v-else-if="frontmatter.guide" :language="language" :current="frontmatter.title" />
    </template>
    <template v-if="article" #doc-footer-before>
      <aside v-if="frontmatter.related?.length" class="related-articles" aria-labelledby="related-title">
        <h2 id="related-title">{{ thai ? 'บทความที่เกี่ยวข้อง' : 'Related articles' }}</h2>
        <ArticleList :entries="frontmatter.related" :language="language" />
      </aside>
      <SupportBanner :language="language" direct />
      <DocMetadata :article="article" :language="language" />
    </template>
    <template #not-found>
      <main class="catalog-page not-found" :lang="language">
        <h1>{{ thai ? 'ไม่พบหน้าที่ต้องการ' : 'Page not found' }}</h1>
        <p>{{ thai ? 'หน้านี้อาจถูกย้าย หรือ URL อาจไม่ถูกต้อง' : 'The page may have moved or the address may be incorrect.' }}</p>
        <div class="not-found-actions">
          <a class="home-button primary" :href="localizedPath(language)">{{ thai ? 'กลับหน้าหลัก' : 'Back to home' }}</a>
          <a class="home-button" :href="localizedPath(language, '/articles/')">{{ thai ? 'ดูบทความทั้งหมด' : 'Browse all articles' }}</a>
        </div>
      </main>
    </template>
    <template #layout-bottom>
      <AnalyticsConsent />
    </template>
  </DefaultTheme.Layout>
</template>
