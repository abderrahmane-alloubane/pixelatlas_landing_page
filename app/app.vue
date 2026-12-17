<script setup lang="ts">
// app.vue is the ROOT component: everything on the site is rendered inside its template.
// It lives in app/ (Nuxt 4 keeps application code there) and runs on every page.

// Our language state: we read the saved choice once the app has mounted in the browser.
import { useLanguage } from '~/composables/useLanguage'

const { language, restoreLanguage } = useLanguage()

// onMounted runs once, after the HTML is in the browser.
// That is when it is safe to read localStorage and apply a previously saved language.
onMounted(restoreLanguage)

// useColorMode() comes from Nuxt UI. It tells us whether dark or light mode is active.
const colorMode = useColorMode()

// computed() recomputes when the mode changes. This value colours the mobile
// browser's address bar via the theme-color meta tag below.
const color = computed(() => colorMode.value === 'dark' ? '#0e1826' : 'white')

// useHead() manages things in the <head> of the HTML document.
// meta = description/theme tags, link = favicon, htmlAttrs = attributes on <html>.
// htmlAttrs.lang uses the active language ("fr" or "en"), which helps screen
// readers and search engines. It updates automatically when you switch.
useHead({
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { key: 'theme-color', name: 'theme-color', content: color },
    // Explicitly allow indexing. (Absence would also mean "index", but
    // stating it makes the intent clear to crawlers such as Bingbot.)
    { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' }
  ],
  link: [
    // The site has a single URL on the apex domain (www redirects to it in
    // nginx, and the FR/EN toggle does not change the URL), so the canonical
    // is always the homepage.
    { rel: 'canonical', href: 'https://pixelatlas.online/' },
    { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ProfessionalService',
        'name': 'Pixel Atlas',
        'url': 'https://pixelatlas.online/',
        'logo': 'https://pixelatlas.online/og-image.png',
        'image': 'https://pixelatlas.online/og-image.png',
        'areaServed': 'Worldwide',
        'description': 'Nous concevons et développons des sites web et applications mobiles rapides et modernes pour les entreprises et les indépendants.'
      })
    }
    { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }
  ],
  htmlAttrs: {
    lang: computed(() => language.value)
  }
})

// useSeoMeta() is the friendlier Nuxt way to set SEO/social tags.
// The page-specific title/description are set in app/pages/index.vue.
useSeoMeta({
  twitterCard: 'summary_large_image'
})
</script>

<template>
  <!-- UApp is Nuxt UI's root wrapper. It provides global services like toast
       notifications and makes the app theme available to all child components. -->
  <UApp :toaster="{ expand: false }">
    <!-- Components in app/components/ are auto-imported, so <AppHeader /> and
         <AppFooter /> work without any import statements. -->
    <AppHeader />

    <UMain>
      <!-- NuxtPage renders whichever page matches the current URL.
           For '/' that is app/pages/index.vue. -->
      <NuxtPage />
    </UMain>

    <AppFooter />
  </UApp>
</template>
