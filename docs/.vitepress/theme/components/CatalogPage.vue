<script setup lang="ts">
import { computed } from 'vue'
import { categories, localizedPath } from '../../../../scripts/catalog.ts'
import type { CatalogEntry, Category, Language } from '../../../../scripts/catalog.ts'
import ArticleBrowser from './ArticleBrowser.vue'
import ArticleList from './ArticleList.vue'
import DocBreadcrumb from './DocBreadcrumb.vue'
import FaqAccordion from './FaqAccordion.vue'
import SupportBanner from './SupportBanner.vue'
import { categoryNotes } from './categoryNotes.ts'

const props = defineProps<{
  title: string; language: Language; section: string; entries: CatalogEntry[]
  countArticles: (slug: Category) => number
}>()
const thai = computed(() => props.language === 'th')
const category = computed(() => categories.find(entry => entry.slug === props.section))
const browsing = computed(() => !!category.value || props.section === 'articles')
const total = computed(() => categories.reduce((sum, entry) => sum + props.countArticles(entry.slug), 0))
const lead = computed(() => {
  if (props.section === 'articles') {
    return thai.value
      ? 'คู่มือและบทความที่เผยแพร่แล้วจากทุกหมวดบริการ กรองตามหมวด ประเภทเอกสาร หรือกลุ่มผู้อ่านได้'
      : 'Published guides and articles from every service category. Filter by category, document type or audience.'
  }
  return category.value && categoryNotes[category.value.slug]?.[props.language]
})
const latest = computed(() => props.entries.flatMap(entry => entry.reviewed ?? []).sort().at(-1))
const dateFormat = computed(() => new Intl.DateTimeFormat(thai.value ? 'th-TH' : 'en-GB', {
  dateStyle: 'medium', timeZone: 'UTC',
}))
const other = computed<Language>(() => thai.value ? 'en' : 'th')
</script>

<template>
  <div :class="{ 'browse-layout': category }">
    <nav v-if="category" class="browse-nav" :aria-label="thai ? 'หมวดบริการ' : 'Service categories'">
      <a :href="localizedPath(language, '/articles/')">
        <span>{{ thai ? 'บทความทั้งหมด' : 'All articles' }}</span><span class="browse-nav-count">{{ total }}</span>
      </a>
      <p class="browse-nav-title">{{ thai ? 'หมวดบริการ' : 'Service categories' }}</p>
      <ul>
        <li v-for="entry in categories" :key="entry.slug">
          <a :href="localizedPath(language, '/' + entry.slug + '/')" :aria-current="entry.slug === section ? 'page' : undefined">
            <span>{{ entry[language] }}</span><span class="browse-nav-count">{{ countArticles(entry.slug) }}</span>
          </a>
        </li>
      </ul>
    </nav>

    <main class="catalog-page" :class="{ 'catalog-wide': section === 'articles' }">
      <DocBreadcrumb :language="language" :current="title" />
      <h1>{{ title }}</h1>
      <p v-if="lead" class="page-lead">{{ lead }}</p>
      <div v-if="browsing" class="page-summary">
        <span>{{ entries.length }} {{ thai ? 'บทความ' : 'articles' }}</span>
        <span v-if="latest">{{ thai ? 'ทบทวนล่าสุด' : 'Last reviewed' }}
          <time :datetime="latest">{{ dateFormat.format(new Date(latest)) }}</time></span>
        <a :href="localizedPath(other, '/' + section + '/')" :hreflang="other" :lang="other">{{ thai ? 'English' : 'ไทย' }}</a>
      </div>

      <FaqAccordion v-if="section === 'faq'" :language="language" :entries="entries" />
      <template v-else-if="section === 'support'">
        <p class="page-note">{{ thai ? 'ตรวจคำถามที่พบบ่อย หรือติดต่อเจ้าหน้าที่เพื่อแจ้งปัญหาด้านไอที' : 'Check common questions or contact the IT team for help with an issue.' }}</p>
        <p class="catalog-link"><a :href="localizedPath(language, '/faq/')">{{ thai ? 'คำถามที่พบบ่อยและการแก้ปัญหา' : 'FAQ and troubleshooting' }}</a></p>
        <ArticleBrowser v-if="entries.length" :entries="entries" :language="language" />
        <SupportBanner :language="language" direct />
      </template>
      <template v-else>
        <div v-if="section === 'developer'" class="developer-index">
          <p>{{ thai ? 'ดัชนีสาธารณะสำหรับเชื่อมไปยังคู่มือ มีรหัสเอกสาร URL ภาษา หมวด และเวอร์ชัน' : 'The public index lists document IDs, URLs, languages, categories and versions for linking to guides.' }}</p>
          <a href="/knowledge-index.json">{{ thai ? 'เปิดดัชนีบทความ (JSON)' : 'Open the article index (JSON)' }}</a>
        </div>
        <ArticleBrowser :entries="entries" :language="language" :facets="section === 'articles'" />
        <SupportBanner :language="language" direct />
      </template>
    </main>
  </div>
</template>
