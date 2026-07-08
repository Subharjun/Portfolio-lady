# Agrawal & Agrawal — Architecture Portfolio

An editorial, monograph-style portfolio for the architecture practice
**Agrawal & Agrawal** (studios in Baroda & Kolkata), specialising in large-scale
residential master planning and clubhouse/amenity design.

Built as a full-bleed, single-scroll experience where the **drawings are the
hero content** and oversized display type acts as the wayfinding device.

## Stack

- **Next.js (App Router) + TypeScript**, static export (`output: "export"`)
- **Tailwind CSS** — near-black `#111` / off-white `#F7F5F2` with a single
  terracotta accent pulled from the drawings' building blocks
- **Framer Motion** — clipped mask-up headline reveals, understated drawing
  fade/scale, hero parallax, scroll-progress wayfinding
- **next/image** everywhere, with blur placeholders baked at build time
- Fonts: **Fraunces** (oversized display) + **Inter** (specs/body)

## Content is real, not placeholder

Every figure — plot areas, podium/club areas, heights, unit BUA and typology
mix, room labels — is transcribed from the architects' drawing sheets into
[`lib/projects.ts`](lib/projects.ts). Nothing is invented.

## Drawing pipeline

The raw multi-MB JPGs live in the project folders at the repo root
(`AMBUJA/`, `BAGJOLA/`, `JAGARDANGA/`, `NEWTOWN/`, `RANCHI SMART CITY/`).

[`scripts/optimize-images.mjs`](scripts/optimize-images.mjs) (sharp) compresses
each into web-ready display + thumbnail JPEGs under `public/projects/<slug>/`
and generates a blur-placeholder manifest at `lib/generated/images.json`.
It preserves line/text legibility (2600px, mozjpeg q82, 4:4:4 chroma) and skips
files it has already processed. It runs automatically before `dev` and `build`.

```bash
npm install
npm run dev        # optimizes images (once), then starts the dev server
npm run build      # static export to ./out
```

Deploy the generated `out/` directory to any static host.

## Key interactions

- **Pan-zoom lightbox** on every drawing (wheel/pinch zoom, drag pan,
  double-click, full keyboard control, Esc to close) — architecture portfolios
  live or die on whether you can actually read the floor plan.
- **Design-options comparator** — a draggable before/after slider for projects
  with multiple massing/height schemes (Ambuja 66.5 m vs 80 m·G+22; Oswal
  Newtown floor-plate types).
- **Interactive numbered legend** on master plans.
- **Unit schedule** + **annotated amenity lists** translating flat/room labels
  into readable spec sheets.
- **Scroll-progress** line + percentage counter replacing nav/tabs.
- Accessible: descriptive alt text, keyboard-navigable lightbox, reduced-motion
  support, skip link, focus-visible rings.

> Drawings © the original architects; presented here for portfolio purposes.
