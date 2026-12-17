<script setup lang="ts">
// Our own composable holds the selected language (French by default).
import { useLanguage } from '~/composables/useLanguage'

// <script setup> is Vue's "write plain JavaScript/TypeScript here" block.
// Anything declared here (variables, functions, imported components) is automatically
// available in the <template> below — no export needed.
// Nuxt also AUTO-IMPORTS lots of things: components (UButton, Motion...),
// composables (computed, useSeoMeta, queryCollection...) and Vue APIs (ref, computed).
// That is why you rarely see import statements in Nuxt files.

// Page metadata. Here we force this page to always use dark mode.
definePageMeta({
  colorMode: 'dark'
})

// Read BOTH content files: content/index.yml (fr) and content/index.en.yml (en).
// await is needed because Nuxt renders the page on the server before sending it to the browser.
// The result is a "ref": use .value in script, but just `pages` in the template.
const { data: pages } = await useAsyncData('pages', () => queryCollection('content').all())

// The language chosen in the header (shared via useLanguage.ts).
const { language } = useLanguage()

// Pick the document whose `locale` field matches the active language.
// Because this is computed(), it re-runs automatically the moment you click FR/EN,
// and every {{ ... }} in the template below updates without a page reload.
const page = computed(() => pages.value?.find(p => p.locale === language.value))
if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

// `||` means "use the seo value if it exists, otherwise fall back to the normal value".
// These are computed too, so the browser tab title changes with the language.
const title = computed(() => page.value?.seo?.title || page.value?.title || '')
const description = computed(() => page.value?.seo?.description || page.value?.description || '')

// Sets the browser tab title, description, and Facebook/OpenGraph preview tags.
// Nuxt accepts computed values here and keeps the tags in sync with them.
useSeoMeta({
  title,
  ogTitle: title,
  description,
  ogDescription: description,
  ogType: 'website',
  ogUrl: 'https://pixelatlas.online/',
  ogSiteName: 'Pixel Atlas',
  // public/og-image.png is the existing 1200x300 horizontal logo for now.
  // A proper 1200x630 card can replace that single file later — no code
  // change needed, only ogImageHeight would change.
  ogImage: 'https://pixelatlas.online/og-image.png',
  ogImageWidth: 1200,
  ogImageHeight: 300,
  ogImageAlt: title,
  twitterImage: 'https://pixelatlas.online/og-image.png'
})

// computed() = a value that recalculates automatically when its inputs change.
// Here we split the title on the "\n" from the YAML file into two lines,
// so the second line can get the shiny gradient treatment in the template.
const heroTitle = computed(() => {
  const [primary = '', ...secondaryParts] = (page.value?.title ?? '').split('\n')

  return {
    primary,
    secondary: secondaryParts.join(' ').trim()
  }
})

// Motion helpers from the motion-v library. They return plain objects describing
// an animation. v-bind="enterMotion(0.2)" spreads the object onto <Motion> as props.
// initial = starting state, animate = final state, transition = how long it takes.
function enterMotion(delay: number = 0) {
  return {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay }
  }
}

// Same idea, but "whileInView" starts the animation only when the element is scrolled
// into view. once: true means it plays a single time instead of every scroll.
function scrollMotion(delay: number = 0) {
  return {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    inViewOptions: { once: true, amount: 1 },
    transition: { duration: 0.6, delay }
  }
}

// Used for lists of cards: each item appears slightly after the previous one.
// index * 0.08 = item 0 waits 0s, item 1 waits 0.08s, item 2 waits 0.16s, etc.
function staggerMotion(index: number = 0) {
  return {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    inViewOptions: { once: true, amount: 1 },
    transition: { duration: 0.6, delay: index * 0.08 }
  }
}

// A browser clipboard helper: copy(text) writes text, copied is true right after.
const { copy, copied } = useClipboard()
</script>

<template>
  <div v-if="page">
    <!-- v-if on the div above: render the page only once the content has loaded. -->
    <!-- ============================================================
         HERO — the big first screen.
         UPageHero is a Nuxt UI component. The :ui prop lets you override
         the styling of its internal parts ("slots") with Tailwind classes.
         Tailwind shorthand: sm: = from 640px wide, lg: = from 1024px wide.
         ============================================================ -->
    <UPageHero
      :ui="{
        root: 'pb-24 sm:pb-32',
        container: 'relative z-10 lg:py-42',
        wrapper: 'flex flex-col items-center',
        title: 'sm:text-6xl lg:text-7xl xl:text-[80px] tracking-tighter leading-[1.05]',
        description: 'mt-5 max-w-xl mx-auto text-base sm:text-lg leading-relaxed text-default',
        links: 'gap-3'
      }"
    >
      <!-- Named slots: #top, #headline, #title... are placeholders inside UPageHero.
           Whatever you put in a slot appears in that exact spot of the component. -->
      <template #top>
        <!-- Decorative background only. The wrapper MUST be absolute, otherwise
             the shader takes up space in the layout and pushes the headline far down. -->
        <div class="absolute inset-x-0 top-0 h-100 overflow-hidden">
          <Motion
            v-bind="staggerMotion(0)"
            class="h-full"
          >
            <HeroShaders class="absolute inset-x-0 top-0 h-full opacity-15" />
          </Motion>
        </div>

        <GradientGlow class="top-0 w-2/3 h-1/2" />
      </template>

      <template #headline>
        <Motion v-bind="enterMotion(0.2)">
          <!-- :label is short for v-bind:label — it passes a JavaScript value
               (here a string from the YAML) into the component instead of literal text. -->
          <UBadge
            color="neutral"
            variant="soft"
            :label="page.hero.headline"
            class="rounded-full px-3 py-1.5 gap-1.5 bg-white/5 backdrop-blur-sm"
          >
            <template #leading>
              <UChip
                inset
                standalone
                :ui="{ base: 'animate-pulse ring-0' }"
              />
            </template>
          </UBadge>
        </Motion>
      </template>

      <template #title>
        <!-- as="span" makes Motion render a <span> element instead of a <div>.
             {{ ... }} is Vue's interpolation: it prints a value as text. -->
        <Motion
          as="span"
          v-bind="enterMotion(0.35)"
          class="inline-block"
        >
          {{ heroTitle.primary }}
          <!-- v-if: only show the line break if there is a second line. -->
          <br v-if="heroTitle.secondary">
          <span
            v-if="heroTitle.secondary"
            class="animate-shimmer bg-size-[200%_auto] bg-clip-text text-transparent"
            :style="{
              backgroundImage: 'linear-gradient(135deg, var(--color-primary-400), var(--color-primary-300), var(--color-primary-200), var(--color-primary-100), var(--color-primary-200), var(--color-primary-300), var(--color-primary-400))',
              animationDuration: '10s'
            }"
          >
            {{ heroTitle.secondary }}
          </span>
        </Motion>
      </template>

      <template #description>
        <Motion
          as="span"
          v-bind="enterMotion(0.5)"
          class="inline-block"
        >
          {{ page.description }}
        </Motion>
      </template>

      <template #links>
        <!-- v-for renders one <UButton> per item in hero.links (from the YAML).
             :key helps Vue track which item is which when the list changes.
             v-bind="link" spreads the object's fields (label, color, size, to)
             into the component as individual props. -->
        <Motion
          class="flex flex-wrap justify-center gap-6"
          v-bind="enterMotion(0.65)"
        >
          <UButton
            v-for="link in page.hero.links"
            :key="link.label"
            v-bind="link"
          />
        </Motion>
      </template>

      <!-- The terminal window. as-child makes Motion apply its animation to its
           single child component rather than adding an extra wrapper element.
           :lines passes the YAML array into HeroTerminal.vue as a prop. -->
      <Motion
        as-child
        v-bind="enterMotion(0.85)"
        class="max-w-2xl mx-auto w-full"
      >
        <HeroTerminal :lines="page.terminal.lines" />
      </Motion>

      <Motion
        class="max-w-lg mx-auto w-full"
        v-bind="scrollMotion(0.95)"
      >
        <UPageLogos
          :title="page.logos.title"
          :items="page.logos.items"
          :ui="{
            title: 'font-mono uppercase text-xs tracking-[0.12em] text-dimmed',
            logos: 'gap-0',
            logo: 'text-muted size-6'
          }"
        />
      </Motion>
    </UPageHero>

    <!-- ============================================================
         FEATURES — id="features" is the target of the Features link
         in the header (#features scrolls here).
         ============================================================ -->
    <UPageSection
      id="features"
      :ui="{
        root: 'py-24 sm:py-2 scroll-mt-(--ui-header-height)',
        container: 'max-w-5xl',
        headline: 'font-mono font-medium text-xs text-primary uppercase tracking-[0.12em] text-center',
        title: 'max-w-lg mx-auto',
        description: 'max-w-md mx-auto text-dimmed'
      }"
    >
      <template #headline>
        <Motion
          as="span"
          v-bind="scrollMotion()"
          class="inline-block"
        >
          {{ page.features.headline }}
        </Motion>
      </template>

      <template #title>
        <Motion
          as="span"
          v-bind="scrollMotion(0.1)"
          class="inline-block"
        >
          {{ page.features.title }}
        </Motion>
      </template>

      <template #description>
        <Motion
          as="span"
          v-bind="scrollMotion(0.2)"
          class="inline-block"
        >
          {{ page.features.description }}
        </Motion>
      </template>

      <!-- A grid that shows 1 column on phones, 2 on tablets, 3 on desktop.
           gap-px draws hairline borders between the cards. -->
      <div class="rounded-2xl border border-default bg-default overflow-hidden">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px">
          <Motion
            v-for="(feature, index) in page.features.items"
            :key="feature.title"
            v-bind="staggerMotion(index)"
          >
            <UPageCard
              :icon="feature.icon"
              :title="feature.title"
              :description="feature.description"
              class="rounded-none duration-300"
              to="#"
              :ui="{
                leading: 'mb-5 flex size-9 justify-center rounded-lg bg-primary/10',
                title: 'text-sm tracking-tight',
                description: 'text-sm leading-relaxed sm:line-clamp-2 lg:line-clamp-3 text-dimmed'
              }"
            />
          </Motion>
        </div>
      </div>
    </UPageSection>

    <!-- ============================================================
         METRICS — same pattern as Features, this time 4 columns on desktop.
         id="metrics" matches the Metrics link in the header.
         ============================================================ -->
    <UPageSection
      id="metrics"
      :ui="{
        root: 'py-24 sm:py-32 scroll-mt-(--ui-header-height)',
        container: 'max-w-5xl',
        headline: 'font-mono font-medium text-xs text-primary uppercase tracking-[0.12em] text-center',
        title: 'max-w-lg mx-auto',
        description: 'max-w-md mx-auto text-dimmed'
      }"
    >
      <template #headline>
        <Motion
          as="span"
          v-bind="scrollMotion()"
          class="inline-block"
        >
          {{ page.metrics.headline }}
        </Motion>
      </template>

      <template #title>
        <Motion
          as="span"
          v-bind="scrollMotion(0.1)"
          class="inline-block"
        >
          {{ page.metrics.title }}
        </Motion>
      </template>

      <template #description>
        <Motion
          as="span"
          v-bind="scrollMotion(0.2)"
          class="inline-block"
        >
          {{ page.metrics.description }}
        </Motion>
      </template>

      <div class="rounded-2xl border border-default bg-default overflow-hidden">
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-px">
          <Motion
            v-for="(metric, index) in page.metrics.items"
            :key="metric.label"
            v-bind="staggerMotion(index)"
          >
            <UPageCard
              :title="metric.value"
              :description="metric.label"
              class="rounded-none duration-300"
              to="#"
              :ui="{
                root: 'text-center',
                wrapper: 'items-center',
                title: ['text-4xl font-bold tracking-tight leading-none', metric.class],
                description: 'font-mono text-xs uppercase tracking-[0.06em] text-dimmed mt-3'
              }"
            />
          </Motion>
        </div>
      </div>
    </UPageSection>

    <!-- ============================================================
         CTA — the final "call to action" block.
         ============================================================ -->
    <UPageCTA
      variant="naked"
      :ui="{
        root: 'py-24 sm:py-32',
        container: 'max-w-3xl text-center',
        title: 'lg:text-5xl tracking-tighter whitespace-pre-line',
        description: 'mx-auto max-w-sm leading-relaxed text-dimmed'
      }"
    >
      <template #top>
        <GradientGlow class="bottom-0 w-2/3 h-1/2" />
      </template>

      <template #title>
        <Motion
          as="span"
          v-bind="scrollMotion()"
          class="inline-block"
        >
          {{ page.cta.title }}
        </Motion>
      </template>

      <template #description>
        <Motion
          as="span"
          v-bind="scrollMotion(0.1)"
          class="inline-block"
        >
          {{ page.cta.description }}
        </Motion>
      </template>

      <template #links>
        <Motion
          class="flex flex-col items-center justify-center gap-6"
          v-bind="scrollMotion(0.2)"
        >
          <!-- Buttons from the YAML again. size="xl" here overrides the size in the data. -->
          <UButton
            v-for="link in page.cta.links"
            :key="link.label"
            v-bind="link"
            size="xl"
          />

          <!-- Copyable command button. @click listens for clicks and runs copy(text).
               The ternary `copied ? a : b` swaps the icon after you click it. -->
          <UButton
            :label="page.cta.command"
            :trailing-icon="copied ? 'i-lucide-copy-check' : 'i-lucide-copy'"
            color="neutral"
            variant="subtle"
            class="font-mono font-light text-toned gap-4"
            size="xl"
            :ui="{ trailingIcon: 'size-5' }"
            @click="copy(page.cta.command)"
          />
        </Motion>
      </template>
    </UPageCTA>
  </div>
</template>
