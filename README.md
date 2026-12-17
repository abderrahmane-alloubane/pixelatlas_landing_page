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

## Deployment

The site is fully prerendered, so it is served as plain static files by nginx at
`https://pixelatlas.online` from `/var/www/landing-page` — no Node process needed.

To publish changes:

```bash
npm run deploy
```

This builds the site and syncs `.output/public/` into `/var/www/landing-page/`.
nginx is configured in `/etc/nginx/sites-available/pixelatlas.online` to cache the
hashed `/_nuxt/` assets for a year and revalidate `/_payload.json`.
