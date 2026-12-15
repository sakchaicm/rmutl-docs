<script setup lang="ts">
import { computed } from 'vue'
import type { Language } from '../../../../scripts/catalog.ts'

const props = defineProps<{
  language: Language
  article: {
    id: string; version: string; reviewed: string | null; nextReview?: string | null
    alternate: string; hasTranslation: boolean; views?: number
  }
}>()
const dateFormat = computed(() => new Intl.DateTimeFormat(props.language === 'th' ? 'th-TH' : 'en-GB', {
  dateStyle: 'medium', timeZone: 'UTC',
}))
</script>

<template>
  <aside class="article-details" :aria-label="language === 'th' ? 'ข้อมูลเอกสาร' : 'Document information'">
    <p class="article-details-title" aria-hidden="true">{{ language === 'th' ? 'ข้อมูลเอกสาร' : 'Document information' }}</p>
    <dl class="doc-facts">
      <div><dt>{{ language === 'th' ? 'รหัสเอกสาร' : 'Document ID' }}</dt><dd class="doc-id">{{ article.id }}</dd></div>
      <div><dt>{{ language === 'th' ? 'เวอร์ชัน' : 'Version' }}</dt><dd class="doc-id">{{ article.version }}</dd></div>
      <div v-if="article.views !== undefined">
        <dt>{{ language === 'th' ? 'เข้าชม' : 'Views' }}</dt>
        <dd>{{ article.views.toLocaleString(language === 'th' ? 'th-TH' : 'en-GB') }}{{ language === 'th' ? ' ครั้ง' : '' }}</dd>
      </div>
      <div v-if="article.reviewed">
        <dt>{{ language === 'th' ? 'ทบทวนล่าสุด' : 'Last reviewed' }}</dt>
        <dd><time :datetime="article.reviewed">{{ dateFormat.format(new Date(article.reviewed)) }}</time></dd>
      </div>
      <div v-if="article.nextReview">
        <dt>{{ language === 'th' ? 'ทบทวนครั้งถัดไป' : 'Next review' }}</dt>
        <dd><time :datetime="article.nextReview">{{ dateFormat.format(new Date(article.nextReview)) }}</time></dd>
      </div>
    </dl>
    <a :href="article.alternate" :hreflang="language === 'th' ? 'en' : 'th'">
      {{ language === 'th' ? (article.hasTranslation ? 'English' : 'ไปยังหมวดภาษาอังกฤษ') : 'ไทย' }}
    </a>
  </aside>
</template>
