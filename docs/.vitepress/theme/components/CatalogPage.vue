<script setup lang="ts">
import { computed } from 'vue'
import { localizedPath } from '../../../../scripts/catalog.ts'
import type { CatalogEntry, Language } from '../../../../scripts/catalog.ts'
import ArticleList from './ArticleList.vue'
import DocBreadcrumb from './DocBreadcrumb.vue'
import FaqAccordion from './FaqAccordion.vue'
import SupportBanner from './SupportBanner.vue'

const props = defineProps<{ title: string; language: Language; section: string; entries: CatalogEntry[] }>()
const thai = computed(() => props.language === 'th')
</script>

<template>
  <main class="catalog-page">
    <DocBreadcrumb :language="language" />
    <h1>{{ title }}</h1>
    <FaqAccordion v-if="section === 'faq'" :language="language" :entries="entries" />
    <template v-else-if="section === 'support'">
      <p class="page-note">{{ thai ? 'ตรวจคำถามที่พบบ่อย หรือติดต่อเจ้าหน้าที่เพื่อแจ้งปัญหาด้านไอที' : 'Check common questions or contact the IT team for help with an issue.' }}</p>
      <p class="catalog-link"><a :href="localizedPath(language, '/faq/')">{{ thai ? 'คำถามที่พบบ่อยและการแก้ปัญหา' : 'FAQ and troubleshooting' }}</a></p>
      <ArticleList v-if="entries.length" :entries="entries" :language="language" summaries />
      <SupportBanner :language="language" direct />
    </template>
    <template v-else>
      <div v-if="section === 'developer'" class="developer-index">
        <p>{{ thai ? 'ดัชนีสาธารณะสำหรับเชื่อมไปยังคู่มือ มีรหัสเอกสาร URL ภาษา หมวด และเวอร์ชัน' : 'The public index lists document IDs, URLs, languages, categories and versions for linking to guides.' }}</p>
        <a href="/knowledge-index.json">{{ thai ? 'เปิดดัชนีบทความ (JSON)' : 'Open the article index (JSON)' }}</a>
      </div>
      <ArticleList :entries="entries" :language="language" summaries dates />
    </template>
  </main>
</template>
