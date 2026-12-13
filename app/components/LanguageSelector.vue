<script setup lang="ts">
// Explicit import from our own composable file. Nuxt would auto-import it too.
import { languages, useLanguage } from '~/composables/useLanguage'

// `language` is the shared current choice; `setLanguage` changes it.
const { language, setLanguage } = useLanguage()
</script>

<template>
  <!-- A tiny FR / EN toggle for the header. It uses plain buttons rather than a
       dropdown so there are only two clicks at most to switch language. -->
  <div
    class="flex items-center gap-0.5 rounded-full border border-default p-0.5"
    role="group"
    aria-label="Language"
  >
    <!-- v-for draws one button per entry in `languages` (FR and EN).
         The button that matches the active language gets the filled primary style. -->
    <UButton
      v-for="lang in languages"
      :key="lang.code"
      :label="lang.label"
      :aria-label="lang.name"
      size="xs"
      :variant="language === lang.code ? 'solid' : 'ghost'"
      :color="language === lang.code ? 'primary' : 'neutral'"
      class="rounded-full"
      @click="setLanguage(lang.code)"
    />
  </div>
</template>
