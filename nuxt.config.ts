// nuxt.config.ts is the main configuration file. Nuxt reads it when it starts.
// Unlike app.config.ts, changes here require restarting `pnpm dev`.
// See https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  // Modules are plugins that add features. Nuxt auto-imports their components
  // and composables (UButton, Motion, queryCollection, useClipboard...).
  modules: [
    '@nuxt/eslint', // linting rules
    '@nuxt/content', // reads content/index.yml
    '@nuxt/ui', // the U* component library and theme
    '@vueuse/nuxt', // VueUse helpers such as useClipboard
    'motion-v/nuxt', // the <Motion> animation component
    '@nuxtjs/sitemap', // generates /sitemap.xml at build time
    '@nuxtjs/robots' // generates /robots.txt (and links the sitemap in it)
  ],

  devtools: {
    enabled: true // enables the Nuxt DevTools overlay in development
  },

  // Global CSS files. `~/` is a shortcut for the app/ directory in Nuxt 4.
  css: ['~/assets/css/main.css'],

  // Canonical production URL. The sitemap/robots modules need this to build
  // absolute URLs — without it, pre-rendering the sitemap fails.
  site: {
    url: 'https://pixelatlas.online',
    name: 'Pixel Atlas'
  },

  content: {
    experimental: {
      sqliteConnector: 'native'
    }
  },

  mdc: {
    highlight: {
      noApiRoute: false
    }
  },

  ui: {
    eslint: {
      // Improve linting of Tailwind classes inside :ui objects.
      rules: {
        'no-unknown-classes': 'error',
        'no-conflicting-classes': 'error',
        'no-palette-colors': 'error'
      }
    }
  },

  // Pins the Nuxt behaviour to a specific date so future upgrades don't
  // silently change how the app works.
  compatibilityDate: '2026-06-30',

  // Build a fully static site. The homepage is prerendered (see `prerender`
  // below) and all content is baked into the HTML/payload, so the output in
  // .output/public can be served directly by nginx — no Node server needed.
  nitro: {
    preset: 'static'
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never', // no trailing comma after the last item
        braceStyle: '1tbs' // opening brace on the same line
      }
    }
  },

  // Pre-render '/' at build time: the homepage is generated as static HTML,
  // which is faster to load and better for search engines. '/robots.txt' is
  // pre-rendered for the same reason as the sitemap above: static hosting.
  prerender: {
    routes: [
      '/',
      '/robots.txt'
    ]
  },

  // zeroRuntime generates /sitemap.xml as a static file during the build and
  // adds it to the prerender routes automatically. This matters because the
  // site is hosted as static files by nginx — there is no Node server at
  // runtime to generate the sitemap on request.
  sitemap: {
    zeroRuntime: true
  }
})
