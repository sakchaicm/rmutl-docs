<script setup lang="ts">
import type { Language } from '../../../../scripts/catalog.ts'

defineProps<{
  language: Language
  article: { id: string; version: string; reviewed: string; alternate: string; hasTranslation: boolean }
}>()
</script>

<template>
  <aside class="article-details" :aria-label="language === 'th' ? 'ข้อมูลเอกสาร' : 'Document information'">
    <dl>
      <div><dt>{{ language === 'th' ? 'รหัสเอกสาร' : 'Document ID' }}</dt><dd>{{ article.id }}</dd></div>
      <div><dt>{{ language === 'th' ? 'เวอร์ชัน' : 'Version' }}</dt><dd>{{ article.version }}</dd></div>
      <div><dt>{{ language === 'th' ? 'ทบทวนล่าสุด' : 'Last reviewed' }}</dt><dd><time :datetime="article.reviewed">{{ article.reviewed }}</time></dd></div>
    </dl>
    <a :href="article.alternate" :hreflang="language === 'th' ? 'en' : 'th'">
      {{ language === 'th' ? (article.hasTranslation ? 'English' : 'ไปยังหมวดภาษาอังกฤษ') : 'ไทย' }}
    </a>
  </aside>
</template>
