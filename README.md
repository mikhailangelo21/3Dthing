# 3D Printing Service Website (Static)

A minimal 3-page website + order flow, built with:
- Vite + React + TypeScript
- GitHub Pages deployment via GitHub Actions
- Airtable embedded forms (no backend)
- Optional Formspree submission mode (still no backend)
- <model-viewer> for a 3D model preview

## Routes
- /#/printing (home)
- /#/order
- /#/products
- /#/about

> This project uses HashRouter because GitHub Pages doesn't handle SPA deep-linking well without extra 404 rewrites.

---

## Local dev
```bash
npm install
npm run dev
