# Spotify UI — New Tab Chrome Extension

A Spotify-inspired music player UI built with Next.js, designed to replace your browser's default new tab page. Features a dynamic background that extracts colors from album art, smooth animations, and a settings panel to customize the experience.

## Features

- **Dynamic background** — album art fills the viewport; dominant color is extracted via Canvas API and used to tint shadows, gradients, and the sidebar
- **Player controls** — seek bar, volume slider, shuffle, repeat, prev/next/play — all interactive
- **Hover reveal animation** — controls fade and rise in on mouse movement, auto-hide after 3 seconds (toggleable)
- **Glass settings sidebar** — collapsible, album-color tinted panel with three toggles, all persisted to `localStorage`
  - Player reveal transition on/off
  - Play controls visibility
  - Song description visibility
- **Chrome extension** — overrides the new tab page with the full UI

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router, static export) |
| Styling | Tailwind CSS v4 |
| Icons | lucide-react |
| UI primitives | shadcn/ui (base-ui) |
| Fonts | Playfair Display + DM Sans (Google Fonts) |
| Color extraction | Canvas API (`useImageColor` hook) |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Chrome Extension

### Build

```bash
npm run build:ext
```

This runs `next build` (static export to `out/`) then copies the output into `chrome-extension/`.

### Install

1. Open Chrome → `chrome://extensions`
2. Enable **Developer mode** (top-right toggle)
3. Click **Load unpacked**
4. Select the `chrome-extension/` folder
5. Open a new tab

### Update after code changes

```bash
npm run build:ext
```

Then click the refresh icon on the extension card in `chrome://extensions`.

## Project Structure

```
app/
├── components/
│   ├── AlbumHero.tsx        # Album title, stars, description
│   ├── DynamicBackground.tsx # Canvas color extraction + gradient overlays
│   ├── FriendActivity.tsx   # Settings sidebar (glass, collapsible)
│   ├── MainContent.tsx      # Shared state (settings) + layout
│   ├── Player.tsx           # Playback controls + seek/volume sliders
│   └── PlayerReveal.tsx     # Mouse-movement reveal wrapper
├── globals.css              # Tailwind + custom slider styles
└── page.tsx                 # Entry point

hooks/
└── useImageColor.ts         # Extracts dominant RGB from an image via Canvas

lib/
├── mock-data.ts             # Swap this for real API calls
├── types.ts                 # Album, Track, Friend, User interfaces
└── utils.ts                 # cn() utility

chrome-extension/
└── manifest.json            # Chrome extension manifest (MV3)

scripts/
└── copy-to-extension.mjs   # Post-build copy script
```

## Swapping Album Art

All data lives in `lib/mock-data.ts`. Drop a new image in `public/` and update `currentAlbum.imageUrl` and `currentTrack.coverUrl` — the background gradients, sidebar tint, and color glow all update automatically.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server at localhost:3000 |
| `npm run build` | Production build (static export to `out/`) |
| `npm run build:ext` | Build + copy to `chrome-extension/` |
