<script setup lang="ts">
defineProps<{ name: 'arrow' | 'external' | 'chevron' }>()
</script>

<template>
  <!-- Lucide arrow-right, external-link and chevron-down (ISC). -->
  <svg class="doc-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor"
    stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
    <path v-if="name === 'arrow'" d="M5 12h14m-7-7 7 7-7 7" />
    <path v-else-if="name === 'external'" d="M15 3h6v6m0-6-9 9m6 1v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <path v-else d="m6 9 6 6 6-6" />
  </svg>
</template>
