# SUGE ATELIER · B2B Custom Leather Goods

B2B storefront for custom PU leather keychains and leather accessories, with a live configurator, tiered pricing, craft options, sample prioritization and an RFQ generator.

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- Motion: Motion, NumberFlow, dnd-kit, liquid-glass-react, Animate UI, Magic UI, React Bits, bezier-easing

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Output goes to `dist/`.

## Deployment

Live at **https://oneshine.cv** (also `www.oneshine.cv`).

The site is deployed as Cloudflare Workers static assets with a custom domain (see `wrangler.jsonc`):

```bash
npm run build
npx wrangler deploy
```

GitHub repository: `https://github.com/ljcheng1988/oneshine-site`
