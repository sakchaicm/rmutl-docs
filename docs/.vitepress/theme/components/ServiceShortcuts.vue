<script setup lang="ts">
import { categories, localizedPath } from '../../../../scripts/catalog.ts'
import type { Language } from '../../../../scripts/catalog.ts'

defineProps<{ language: Language }>()

const shortcuts = [
  {
    slug: 'account', icon: 'user',
    th: 'บัญชีผู้ใช้ การเข้าสู่ระบบ และการยืนยันตัวตน',
    en: 'User accounts, sign-in and identity',
  },
  {
    slug: 'network', icon: 'network',
    th: 'การเชื่อมต่อเครือข่ายและอินเทอร์เน็ตของมหาวิทยาลัย',
    en: 'Connecting to the university network and internet',
  },
  {
    slug: 'systems', icon: 'grid',
    th: 'คู่มือระบบสารสนเทศของมหาวิทยาลัย',
    en: 'Guides for university information systems',
  },
  {
    slug: 'support', icon: 'help',
    th: 'ช่องทางขอความช่วยเหลือและการสนับสนุน',
    en: 'Where to get help and support',
  },
].map(shortcut => ({ ...shortcut, category: categories.find(category => category.slug === shortcut.slug)! }))
</script>

<template>
  <ul class="shortcuts" :aria-label="language === 'th' ? 'ทางลัด' : 'Shortcuts'">
    <li v-for="shortcut in shortcuts" :key="shortcut.slug">
      <a :href="localizedPath(language, '/' + shortcut.slug + '/')">
        <span class="shortcut-icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"
            stroke-linecap="round" stroke-linejoin="round" focusable="false">
            <template v-if="shortcut.icon === 'user'"><circle cx="12" cy="8" r="3.5" /><path d="M5 20a7 7 0 0 1 14 0" /></template>
            <template v-else-if="shortcut.icon === 'network'"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></template>
            <template v-else-if="shortcut.icon === 'grid'"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></template>
            <template v-else><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.7" /><path d="M12 17h.01" /></template>
          </svg>
        </span>
        <h2>{{ shortcut.category[language] }}</h2>
        <p>{{ shortcut[language] }}</p>
        <span class="shortcut-more">{{ language === 'th' ? 'ดูคู่มือ' : 'View guides' }} <span aria-hidden="true">→</span></span>
      </a>
    </li>
  </ul>
</template>
