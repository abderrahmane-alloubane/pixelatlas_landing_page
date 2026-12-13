# Pixel Atlas

Pixel Atlas is a bilingual landing page for an independent web development studio based in Morocco. It is built with Nuxt 4, Vue, Nuxt UI, and Nuxt Content.

The site is available in French and English. Its content, including page copy, services, metrics, and contact links, lives in the YAML files under `content/`. The shared Pixel Atlas color palette and UI theme are configured in `app/assets/css/main.css` and `app/app.config.ts`.

## Requirements

- Node.js
- pnpm

## Setup

Install dependencies:

```bash
pnpm install
```

Start the development server at `http://localhost:3000`:

```bash
pnpm dev
```

## Validation

```bash
pnpm lint
pnpm typecheck
pnpm build
```

Preview a production build locally:

```bash
pnpm preview
```
