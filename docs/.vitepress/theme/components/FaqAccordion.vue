<script setup lang="ts">
import { computed } from 'vue'
import { localizedPath } from '../../../../scripts/catalog.ts'
import type { CatalogEntry, Language } from '../../../../scripts/catalog.ts'
import DocIcon from './DocIcon.vue'

const props = defineProps<{ language: Language; entries: CatalogEntry[] }>()
const questions = computed(() => {
  const thai = props.language === 'th'
  const articleQuestions = props.entries.map(entry => ({
    question: entry.id === 'DOCS-ACC-HT-002'
      ? (thai ? 'ลืมรหัสผ่าน RMUTL Account ต้องทำอย่างไร?' : 'How do I reset a forgotten RMUTL Account password?')
      : (thai ? 'เปลี่ยนรหัสผ่านและเปิด 2FA อย่างไร?' : 'How do I change my password and enable 2FA?'),
    action: entry.title,
    route: entry.route,
  }))
  return [...articleQuestions, {
    question: thai ? 'ค้นหาคู่มือที่ตรงกับงานได้จากที่ไหน?' : 'Where can I find a guide for my task?',
    action: thai ? 'เรียกดูบทความทั้งหมด' : 'Browse all articles',
    route: localizedPath(props.language, '/articles/'),
  }, {
    question: thai ? 'ทำตามคู่มือแล้วยังแก้ปัญหาไม่ได้ ควรติดต่อใคร?' : 'Who can help if the guide does not resolve my issue?',
    action: thai ? 'ดูช่องทางขอความช่วยเหลือ' : 'See support options',
    route: localizedPath(props.language, '/support/'),
  }]
})
</script>

<template>
  <div class="faq-list">
    <details v-for="item in questions" :key="item.route">
      <summary>{{ item.question }} <DocIcon name="chevron" /></summary>
      <p><a :href="item.route">{{ item.action }}</a></p>
    </details>
  </div>
</template>
