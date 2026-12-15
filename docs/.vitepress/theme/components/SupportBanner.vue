<script setup lang="ts">
import { localizedPath } from '../../../../scripts/catalog.ts'
import type { Language } from '../../../../scripts/catalog.ts'
import DocIcon from './DocIcon.vue'

defineProps<{ language: Language; direct?: boolean }>()
</script>

<template>
  <aside class="home-help" aria-labelledby="home-help-title">
    <div>
      <h2 id="home-help-title">{{ language === 'th' ? 'ต้องการความช่วยเหลือจากเจ้าหน้าที่?' : 'Need help from IT support?' }}</h2>
      <p>{{ language === 'th' ? 'แจ้งปัญหาด้านไอทีหรือติดตามคำร้องผ่าน RMUTL Help Desk' : 'Report an IT issue or track a ticket through RMUTL Help Desk.' }}</p>
    </div>
    <a class="home-button" :href="direct ? 'https://help.rmutl.ac.th/' : localizedPath(language, '/support/')">
      {{ direct ? 'RMUTL Help Desk' : language === 'th' ? 'ช่องทางติดต่อ' : 'Support options' }}
      <DocIcon :name="direct ? 'external' : 'arrow'" />
    </a>
  </aside>
</template>
