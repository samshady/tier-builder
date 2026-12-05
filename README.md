# TierCraft: Modern Local-First Tier List Maker

> **Live Application:** [https://tier.samshady.dev/](https://tier.samshady.dev/)  
> **Source Repository:** [https://github.com/samshady/tier-builder](https://github.com/samshady/tier-builder)

A fast, tactile, client-side tier list maker designed for modern web browsers and hosted on Cloudflare Workers Static Assets. Built with Vite, React, TypeScript, Tailwind CSS, and `@dnd-kit`.


## Key Features

- **Local-First & Private**: Powered by IndexedDB (via Dexie.js). Images and boards are stored directly in your browser. No accounts, no data harvesting, no cloud servers.
- **Dual Item Types**: Rank both uploaded images (with automatic client-side WebP compression) and custom text cards with tags and accent colors.
- **1v1 Gauntlet Mode**: Binary comparison ranking ("Which is better?") to automatically position and distribute unranked items across tiers.
- **2x Retina PNG Export**: Crisp screenshot export using `html-to-image` without blurry watermarks.
- **Zero-Knowledge Encrypted Short Links**: Share templates or finished lists via compact compressed URL hashes (`fflate`) or end-to-end 128-bit AES-GCM encrypted short links (`#z=<id>.<key>`) where the decryption key never leaves the browser.
- **Saved Boards & Templates**: Switch between multiple saved boards or jump straight into starter templates (Programming Languages, Blank Canvas).
- **Mobile & Touch Friendly**: Smooth drag-and-drop with activation distance protection for mobile scrolling.
- **Cloudflare Workers Ready**: Deployed on an isolated subdomain (`tier.samshady.dev`) with strict CSP headers and immutable edge asset caching.

## Getting Started

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Run quality test suite
npm test

# Deploy to tier.samshady.dev (Cloudflare Workers Static Assets)
npm run deploy
```

## Hosting on Cloudflare Workers

1. Configure `wrangler.jsonc` with your target subdomain.
2. Run `npm run deploy` to execute tests, build `dist/`, and publish static assets with strict `_headers` and `robots.txt`.

## Quality Constraints

- Strictly zero em-dashes across all copy and templates.
- Mobile touch targets adhere to Fitts's Law (minimum 44px).
- Bricolage Grotesque + Inter + JetBrains Mono typography.
- Catppuccin Mocha color tokens.
