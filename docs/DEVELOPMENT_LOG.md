# Website Development Log

## Development

The website uses React, Vite, TypeScript and Tailwind CSS with Node.js 24.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Development and preview use port 3000. The build validates TypeScript and generates static files in `dist/`. Preview hosts are configured in `config/vite.config.ts`.

## Repository layout

- `src/`: React components, styles and bundled images.
- `public/`: domain configuration, verification document and font licenses copied into the build.
- `config/`: Vite, CSS processing and TypeScript configuration.
- `scripts/`: build-time rendering.
- `docs/`: technical maintenance notes.
- `.github/workflows/`: website publishing.

The root README introduces the company. Documentation and commit titles describe the current website and concrete technical changes.

## Implementation

- `src/App.tsx`: company information, contact details and three language variants.
- `src/index.css`: typography and responsive layout.
- `src/main.tsx`: client initialization and hydration.
- `scripts/prerender.mjs`: generates homepage content at build time so it remains visible without JavaScript.
- `src/assets/radiology-room.png`: illustrative scanner-room image, identified as a concept on the website.
- Font files are bundled locally; license notices are included in the build.

Language preferences are stored locally. Navigation and contact links work without JavaScript. Motion preferences are respected.

## Brand assets

- `src/assets/brand/promontory-linkedin-wordmark-zh-hant.png`: 1254 × 1254 square avatar with the English wordmark and Traditional Chinese 遠嶠, for the LinkedIn company page.
- `src/assets/brand/promontory-symbol.png`: blue and teal graphic symbol, kept separately from the typographic wordmark.

The navigation renders the wordmark as text. The build publishes the bilingual wordmark at `/promontory.png` for link previews and the organization logo. The graphic symbol stays out of the build.

`index.html` links the WebSite to its publisher in JSON-LD. Promontory is the public name, Promontory Technology Limited is the legal name, and Yuanqiao is the romanization of 远峤 (遠嶠). All language variants share the canonical URL `https://yuanqiao.io/`.

## Deployment

The GitHub Actions workflow builds and deploys `dist/` to GitHub Pages. Repository Pages settings must use GitHub Actions. The build includes `CNAME`, domain verification and font licenses.

Production website: https://yuanqiao.io

## Validation

Check the production build, three language variants, responsive layout, contact links and visibility with JavaScript disabled when making relevant changes. Dependencies and generated output are excluded from version control.
