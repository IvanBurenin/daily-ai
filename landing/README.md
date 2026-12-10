# Daily landing

Public landing page for **Daily** — habits, goals and a quiet garden inside
Telegram. Built with Vite, React and TypeScript. It is a standalone app: it does
not import code from the Mini App and does not call the product API.

The main action on the page is the Telegram bot link:
`https://t.me/theAiDailyBot`.

## Run locally

```bash
cd landing
npm install
npm run dev
```

Open `http://127.0.0.1:5174/`.

## Build

```bash
npm run build
```

Static output goes to `dist/`.

## Deploy

Every push to `main` builds the landing and publishes it to GitHub Pages through
`.github/workflows/pages.yml`.

Live site: <https://ivanburenin.github.io/daily-ai/>

## Structure

```text
landing/
├── DESIGN.md             art direction, palette, type, grid
├── index.html            static metadata and noscript fallback
├── public/
│   ├── app-icon.png      Daily mark
│   ├── og.png            social preview
│   └── screens/          real Mini App screenshots
└── src/
    ├── App.tsx           page sections
    ├── components/
    │   ├── GardenSim.tsx interactive isometric garden
    │   ├── Phone.tsx     device frame for screenshots
    │   └── TreeMark.tsx  custom tree illustration for the hero
    ├── content.ts        six locales, language list and page metadata
    └── styles.css        tokens, layout, components, responsive rules
```

## Design rules

The page uses the product palette: warm paper, deep moss, marigold and a quiet
cream. Display type is **Fraunces**; UI copy is **Inter Tight**; the Daily
wordmark is **Geist Mono**. Screenshots keep the product's own colors.

The header is static and scrolls away with the page. The hero pairs an editorial
headline with a custom SVG tree mark inside two quiet orbits: a cream disc,
layered hill, branching trunk, rounded canopy, small flowers, two leaves and a
marigold sun. The primary action and the ghost "how it works" action are both
46px tall. The rest alternates paper, surface and a deep moss band.

The garden is the signature section: a real interactive isometric scene, not a
screenshot. Drag horizontally to rotate the camera, drag vertically (with a
mouse) to change the angle, use the wheel or the −/+ buttons to zoom, and the
reset button to return to the opening view. The scene also works with the
keyboard when focused: arrow keys rotate, plus and minus zoom, zero resets.

The mobile menu is a full-screen sheet with its own brand row, a visible
**Close** button, the language dropdown and the primary action. It closes on
Escape, on the close button and on any navigation link, locks body scroll and
keeps keyboard focus inside while open. The dropdown's own Escape closes the
list first.

## Languages

The landing ships six locales, matching the Mini App: **English (default)**,
Russian, Chinese, French, German and Spanish. The header and the mobile menu use
a custom dropdown: a compact pill button opens a styled listbox with the six
language names, a check on the active language, arrow-key navigation, Escape and
outside-click closing. The mobile menu opens the panel upward. The choice is
stored in `localStorage`, updates `<html lang>`, the document title and the meta
description.

Chinese headings and body copy fall back to system CJK fonts. The CJK fonts sit
after the Latin/Cyrillic fonts in the stacks, so Russian is rendered by
Georgia/Times rather than by a wide CJK face.

Controls use one pill button style, 9–14px corners and a single focus ring.
Motion is limited to small transforms and opacity changes, plus the garden
butterflies, and is disabled under `prefers-reduced-motion`.

## Assets

All paths are resolved through `import.meta.env.BASE_URL`, so the site works
from the `/daily-ai/` GitHub Pages sub-path.

English is the default language; the visitor's explicit choice is stored in
`localStorage`.
