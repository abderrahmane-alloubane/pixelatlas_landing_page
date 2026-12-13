<script setup lang="ts">
// Motion and its TypeScript type come from the motion-v library (installed in package.json).
// Most Nuxt UI things are auto-imported, but explicit imports like these also work.
import { Motion } from 'motion-v'
import type { VariantType } from 'motion-v'

// useNuxtApp() gives access to Nuxt itself, including its lifecycle "hooks".
const nuxtApp = useNuxtApp()

// ref() makes a single value reactive: change .value and the template updates.
const activeSection = ref<string>()

// computed() builds a value from other reactive values. Here the navigation items
// are recalculated whenever activeSection changes, so the current link is highlighted.
// "to: '#features'" jumps to the element with id="features" in app/pages/index.vue.
const items = computed(() => [

])

// hookOnce = run this only the first time a page finishes loading.
// An IntersectionObserver watches the two sections and reports when they cross the
// middle of the screen (rootMargin '-50% 0px -50% 0px' shrinks the viewport to its centre line).
// That tells us which nav item should look active while you scroll.
nuxtApp.hooks.hookOnce('page:loading:end', () => {
  const observer = new IntersectionObserver((entries) => {
    const visible = entries.find(e => e.isIntersecting)
    if (visible) {
      activeSection.value = visible.target.id
    } else if (entries.every(e => !e.isIntersecting)) {
      activeSection.value = undefined
    }
  }, { rootMargin: '-50% 0px -50% 0px' })

  document.querySelectorAll('#features, #metrics').forEach(el => observer.observe(el))
})

// Animation "variants" for the mobile hamburger button.
// The three lines morph into an X: line 1 rotates +45deg, line 3 rotates -45deg,
// line 2 fades out. "custom" tells the variant which line it is (1, 2 or 3).
const variants: Record<string, VariantType | ((custom: unknown) => VariantType)> = {
  normal: {
    rotate: 0,
    y: 0,
    opacity: 1
  },
  close: (custom: unknown) => {
    const c = custom as number
    return {
      rotate: c === 1 ? 45 : c === 3 ? -45 : 0,
      y: c === 1 ? 6 : c === 3 ? -6 : 0,
      opacity: c === 2 ? 0 : 1,
      transition: {
        type: 'spring',
        stiffness: 260,
        damping: 20
      }
    }
  }
}
</script>

<template>
  <!-- UHeader is Nuxt UI's responsive header. Its named slots control each area:
       #left = logo area, default = middle nav, #toggle = menu button on mobile,
       #body = menu panel that opens on mobile. -->
  <UHeader>
    <template #left>
      <!-- NuxtLink is Nuxt's link component for navigation inside the site.
           External URLs use a normal <a> or UButton with a to="https://..." -->
      <NuxtLink
        to="/"
        class="focus-visible:outline-3 outline-primary/25 rounded-md p-1 -ms-1"
      >
        <AppLogo class="h-8 w-auto shrink-0" />
      </NuxtLink>
    </template>

    <!-- Navigation links from the `items` computed above. variant="link" removes
         the button background so they look like plain text links. -->
    <UNavigationMenu
      :items="items"
      variant="link"
    />

    <!-- #right is the far side of the header. Our FR/EN toggle lives here.
         LanguageSelector.vue is in app/components/, so Nuxt auto-imports it. -->
    <template #right>
      <LanguageSelector />
    </template>

    <!-- Slot props: open, toggle and ui are given to us by UHeader.
         `open` = is the mobile menu open? `toggle` = function that flips it.
         ui.toggle(...) returns the header's own classes for the button. -->
    <template #toggle="{ open, toggle, ui }">
      <UButton
        size="sm"
        variant="ghost"
        color="neutral"
        square
        :aria-label="open ? 'Close navigation' : 'Open navigation'"
        :aria-expanded="open"
        :class="ui.toggle({ toggleSide: 'right' })"
        @click="toggle"
      >
        <!-- Three SVG lines = the hamburger icon. Each becomes part of the X
             when open is true, using the variants defined in the script. -->
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="size-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <Motion
            as="line"
            x1="4"
            y1="6"
            x2="20"
            y2="6"
            :variants="variants"
            :animate="open ? 'close' : 'normal'"
            :custom="1"
            tabindex="-1"
          />
          <Motion
            as="line"
            x1="4"
            y1="12"
            x2="20"
            y2="12"
            :variants="variants"
            :animate="open ? 'close' : 'normal'"
            :custom="2"
            tabindex="-1"
          />
          <Motion
            as="line"
            x1="4"
            y1="18"
            x2="20"
            y2="18"
            :variants="variants"
            :animate="open ? 'close' : 'normal'"
            :custom="3"
            tabindex="-1"
          />
        </svg>
      </UButton>
    </template>

    <!-- The same menu, stacked vertically inside the mobile dropdown.
         The language toggle is repeated here because #right is hidden on small screens. -->
    <template #body>
      <UNavigationMenu
        :items="items"
        orientation="vertical"
      />

      <div class="mt-4">
        <LanguageSelector />
      </div>
    </template>
  </UHeader>
</template>
