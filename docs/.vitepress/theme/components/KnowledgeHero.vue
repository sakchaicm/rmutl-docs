<script setup lang="ts">
import { localizedPath } from '../../../../scripts/catalog.ts'
import type { Language } from '../../../../scripts/catalog.ts'

defineProps<{ title: string; language: Language }>()
</script>

<template>
  <header class="home-hero">
    <div class="home-hero-text">
      <p class="home-brand">RMUTL Docs</p>
      <h1>{{ language === 'en' ? title.replace('Knowledge Base', 'Knowledge\u00a0Base') : title }}</h1>
      <div class="home-rule" aria-hidden="true"></div>
      <p class="home-lead">
        {{ language === 'th'
          ? 'รวมคู่มือการใช้งานระบบสารสนเทศ บริการดิจิทัล และองค์ความรู้ของมหาวิทยาลัยไว้ในที่เดียว ค้นหาง่าย เข้าถึงสะดวก พร้อมเรียนรู้ได้ทุกเวลา'
          : 'Guides for the university’s information systems and digital services, in one place and ready to search.' }}
      </p>
      <div class="home-actions">
        <a class="home-button primary" href="#categories">{{ language === 'th' ? 'เริ่มต้นใช้งาน' : 'Get started' }}</a>
        <a class="home-button" :href="localizedPath(language, '/systems/')">{{ language === 'th' ? 'ดูระบบทั้งหมด' : 'All systems' }}</a>
        <a class="home-button" :href="localizedPath(language, '/support/')">{{ language === 'th' ? 'ความช่วยเหลือ' : 'Help' }}</a>
      </div>
    </div>
    <slot />
  </header>
</template>
