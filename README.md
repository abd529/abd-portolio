# abd-portolio

Personal portfolio of Abdullah Ayaz, served by GitHub Pages from the root of `main`.

- Source lives in `site/` (Vite + React + TypeScript).
- All content is in `site/src/data.ts`.
- `index.html` and `assets/` at the repo root are build output. Do not edit them by hand.

## Develop

```bash
cd site && npm install && npm run dev
```

## Build

```bash
cd site && npm run build
```

Commit the regenerated `index.html` and `assets/` along with your source changes.

## Real screenshots

Put images in `site/public/shots/` and set `shot: './shots/<file>'` on a project in `site/src/data.ts`. The drawn phone screen is replaced by the image.
