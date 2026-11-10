# OrganUI · Interactive anatomy explorer

Explore **all 44 anatomical 3D models in the OrganUI registry** in a polished, multilingual dashboard. Search and filter the anatomy library, select a structure in the viewer, save favourites, share direct links to models, and choose from 12 colour themes.

| Persian | English | 中文 | العربية |
|---|---|---|---|
| [راهنمای فارسی](README.fa.md) | [English](README.md) | [简体中文指南](README.zh-CN.md) | [الدليل العربي](README.ar.md) |

![OrganUI interactive anatomy dashboard preview](docs/images/organui-overview.svg)

## Features

- **44 on-demand 3D models** — organs, systems, tissues and other anatomy published by OrganUI; only the selected model and its 3D asset load.
- **Four complete interface languages** — Persian, English, Simplified Chinese and Arabic, with right-to-left layouts for Persian and Arabic.
- **12 persistent themes** — Clinic, Ocean, Forest, Rose, Violet, Amber, Midnight, Slate, Mint, Coral, High contrast and Graphite.
- **Search and filters** — look up a model by its translated name, English name, description or registry ID; filter by system and favourites.
- **Interactive anatomy** — rotate, zoom, switch views, select individual structures, and view translated heart anatomy labels.
- **Structure guide** — browse every structure for the selected organ, read its available description, and select it from the guide to highlight it in the model.
- **Refined pickers** — choose languages from a compact multilingual panel and preview all 12 themes in a color-swatch palette.
- **Model discovery and sharing** — explore a random organ or share a direct link that opens a specific model.
- **Local preferences** — language, theme, last selected model and favourites stay in the browser; the app sends no analytics or patient data.
- Keyboard search shortcut (`/`), responsive layout, and reduced-motion support.

## Run locally

**Requirements:** Node.js 20.19+ and npm. Bun, Python and a backend server are not required.

```bash
git clone https://github.com/aliahmadiannight77-lgtm/organui-medical-ui.git
cd organui-medical-ui
npm ci
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). The 3D anatomy assets are fetched from the OrganUI-hosted, commit-pinned sources; an internet connection is needed to load them.

```bash
npm run lint
npm run build
npm run preview
```

The output in `dist/` is a static website. **There is no API or Python backend to deploy.**

## Deploy on Cloudflare Pages (optional)

Cloudflare Pages can host the static site at no cost; a separate server is unnecessary.

1. In Cloudflare, create a Pages project named `organui-medical-ui` with `main` as its production branch. From a terminal with `wrangler` configured, the equivalent is:

   ```bash
   npx wrangler@4 pages project create organui-medical-ui --production-branch main
   ```

2. In the GitHub repository, open **Settings → Secrets and variables → Actions → New repository secret** and add `CLOUDFLARE_API_TOKEN` (a token with Cloudflare Pages edit permission) and `CLOUDFLARE_ACCOUNT_ID`.
3. Push to `main`. The GitHub Actions workflow runs the checks and deploys `dist/` to Cloudflare Pages when both secrets are present. Without them, the deployment step is skipped and the static build still succeeds.

## OrganUI models, attribution and medical disclaimer

The components and the model files have separate licences. Keep the 3D viewer's **model-credit button** enabled: it links to the source and licence for each model. Review the current [OrganUI licence notes](https://organui.com/docs/licences) and individual component pages before redistributing models or changing their attribution. This repository does not bundle or re-host the model files.

This project is an educational UI demonstration. The models are **not medical devices** and must not be used to diagnose, monitor, or make decisions about patient care.

## Acknowledgements and project licence

Built with React, Vite, Tailwind CSS, shadcn/Base UI, Three.js and the open-source components from [OrganUI](https://organui.com). OrganUI component source is MIT-licensed; individual anatomical models retain their respective upstream licences and attribution. See [LICENSE](LICENSE).

Copyright © 2026 OrganUI Medical UI contributors.
