# Handoff — Masuma Khatun Architecture Portfolio

Read this first in any new session. It captures what this project is, what's
been built, decisions made along the way (and why), and what's still open —
so a fresh conversation can pick up without re-deriving context.

## What this is

A personal architecture portfolio site for **Masuma Khatun**, Assistant
Architect (Kolkata). It is presented as a restrained, printed-monograph-style
site (Behance "architecture anthology" register — light tracked type,
numbered chapters, a Contents index, calm plate spreads) built around **real
drawings from five projects** she worked on as Assistant Architect at
**Agarwal & Agarwal Architects Pvt. Ltd.** — the firm is credited as
architect-of-record on every project; Masuma is the site owner/author.

**Live site:** https://masuma-khatun.onrender.com
**GitHub repo:** https://github.com/Subharjun/Portfolio-lady (branch `main`)
**Render service:** static site `masuma-khatun` (id `srv-d97a5d0k1i2s73acgpcg`),
auto-deploys on every push to `main`.

## Tech stack

- Next.js 14 (App Router) + TypeScript, `output: "export"` (static export)
- Tailwind CSS — palette: near-black `#111` ink, off-white `#F7F5F2` paper,
  terracotta accent `#C15A32` (pulled from the drawings' building blocks),
  used only for interactive/accent moments
- Framer Motion — mask-up headline reveals, understated drawing fade/scale,
  hero parallax; hardened against "content stuck invisible" (see below)
- Fonts: Fraunces (light weight, `.mono-title`/`.mono-cover`) for display,
  Inter for body/labels
- next/image with blur placeholders baked at build time
- Deployed as a Render **Static Site** (`npm install && npm run build`,
  publish dir `out`)

## Content model — where the real data lives

`lib/projects.ts` is the single source of truth:
- `PROFILE` — Masuma's identity, CV summary, work history (Agarwal & Agarwal
  Jan 2024–present; Rhythm Space Design Mar 2022–Dec 2023), skills with
  proficiency %, languages, education, hobbies, contact details, LinkedIn.
  (`FIRM` is kept as a backwards-compatible alias to `PROFILE` — some older
  imports reference it.)
- `projects[]` — one entry per project folder, each with: stats transcribed
  directly off the drawing sheets (plot area, heights, podium/club areas,
  unit BUA, typology mix), a master plan (+ numbered legend where the sheet
  has one), variants (design-option comparator) where a project has multiple
  massing/height schemes, typical floor + unit schedule, clubhouse/amenities
  list, circulation figure where relevant, and a full `gallery[]` covering
  **every remaining drawing in that project's source folder** — nothing is
  dropped, and no project ever shows another project's images (verified
  programmatically; the only intentional cross-project image is the "Next —
  Chapter" teaser thumbnail at the bottom of each project page).

**Every figure is transcribed from the actual drawing title blocks — nothing
is placeholder/lorem ipsum.** E.g. Ambuja Neotia: plot 8,827 sq.m / 95,013
sq.ft, two height schemes (66.5 m vs 80 m·G+22); Oswal Newtown club 22,045
sq.ft with a 3,500 sq.ft pool; Jagardanga B+G+XVIII, 9,299 sq.ft club, 41,519
sq.ft parking; etc. Full breakdown was captured earlier by reading every
sheet in each project folder.

## Image pipeline

Raw source drawings (`AMBUJA/`, `BAGJOLA/`, `JAGARDANGA/`, `NEWTOWN/`,
`RANCHI SMART CITY/` at repo root) are large — ~400MB combined — and are
**gitignored, never committed**. `scripts/optimize-images.mjs` (sharp)
compresses them into:
- `public/projects/<slug>/<key>.jpg` — display/lightbox size (≤2600px,
  mozjpeg q82, 4:4:4 chroma, preserves line/text legibility)
- `public/projects/<slug>/<key>-thumb.jpg` — grid/inline size (≤1100px, q74)
- `lib/generated/images.json` — manifest with `{ src, thumb, width, height,
  blurDataURL }` per image, keyed `"<slug>/<file-slug>"`

**Important nuance:** `public/projects/` and `lib/generated/images.json` ARE
committed to git (36MB total) — Render's build environment never has the raw
source folders, only the checked-out repo. The optimize script was made
resilient to this: it seeds its manifest from whatever's already on disk, and
if it finds *zero* raw source folders present (the Render case) it leaves the
committed manifest and images untouched rather than overwriting them empty.
Locally (with raw folders present) it fully regenerates and overwrites as
normal, skipping any individual file it's already produced.

`npm run dev` and `npm run build` both run `predev`/`prebuild` → the
optimize script → then Next. Render's build command is
`npm install && npm run build`, so this happens automatically there too
(and safely no-ops on the missing-source-folders path).

## Key interactions built

- **Pan-zoom lightbox** (`components/Lightbox.tsx`) on every drawing — wheel
  zoom, pinch, drag-to-pan, double-click toggle, full keyboard control
  (+/-/0/arrows), Esc to close.
- **Contents index** (`components/Contents.tsx`) on the landing page —
  numbered "chapters" with circle numerals, hairline rules, a sticky plate
  preview that swaps on hover — this is the monograph-style project list,
  replacing a plain grid.
- **Design-options comparator** (`components/VariantComparator.tsx`) —
  draggable before/after slider for projects with two massing/height schemes
  (Ambuja 66.5m vs 80m·G+22; Oswal Newtown floor-plate Type 1 vs Type 2).
- **Interactive numbered legend** (`components/LegendPlan.tsx`) on master
  plans that have a printed legend (Ranchi Smart City, Ambuja, Jagardanga,
  Oswal Newtown, Bagjola).
- **Unit schedule** (`components/UnitSchedule.tsx`) — translates flat labels
  (Flat-A 3B-2T 981 sq.ft, etc.) into a clean spec table.
- **Annotated amenity plan** (`components/AnnotatedPlan.tsx`) — clubhouse
  drawing + room-by-room amenity list with areas.
- **Résumé section** (`components/ResumeSection.tsx`) — full CV rendered:
  summary, work-history timeline with bullet points, skills with progress
  bars, languages, education, hobbies. Includes a **"Download Résumé" button**
  linking to `public/masuma-khatun-resume.pdf` (the actual PDF, committed).
- **Scroll progress** (`components/ScrollProgress.tsx`) — thin top line +
  percentage counter, replacing nav/tabs as wayfinding on project pages.
- Accessible: descriptive alt text on every drawing, keyboard-navigable
  lightbox, reduced-motion support, skip-to-content link, focus-visible rings.

## Design direction — history of what changed and why

1. **First pass** was an oversized-black-type "editorial architecture
   monograph" per the original spec (huge Fraunces headlines, full-bleed).
2. User pushed back with a Behance reference screenshot: a **restrained
   printed monograph** — delicate light-weight type, numbered chapters,
   circle numerals, a proper Contents/index page, calm spreads — NOT big bold
   type. Rebuilt around that: `.mono-title`/`.mono-cover` (Fraunces weight
   300), `.label`/`.label-sm` (tiny tracked uppercase), ghost chapter
   numerals (`.ghost-num`), `components/Contents.tsx` as the index.
   **Also required:** every project must show 100% of its own folder's
   drawings and never mix in another project's images (verified
   programmatically — see Content model section above).
3. User then clarified the real ask: **this is Masuma's personal portfolio**,
   not the firm's site — she produced these drawings as Assistant Architect
   *at* Agarwal & Agarwal. Reworked `lib/projects.ts`: added `PROFILE` (her
   CV data), changed every project's `architect` field to the firm (credited,
   not owner), added a "My Role" / credit line to each project opening,
   rebuilt Contact/Footer/Header around her identity, added `ResumeSection`.
4. User flagged **critical bug**: hero name and section labels were
   invisible on load — the Framer Motion `whileInView` reveal pattern left
   above-the-fold text hidden if the IntersectionObserver never fired (timing
   issues, some browsers). Fixed by hardening `components/Motion.tsx`:
   - Content added `immediate` prop for above-the-fold text → renders via a
     guaranteed-visible pure-CSS entrance (`rise-in` keyframe class in
     `globals.css`), no JS/observer dependency at all.
   - Below-the-fold content now renders **visible by default before mount**
     (no SSR-hidden state), then gains the scroll-reveal animation only after
     hydration + when scrolled into view, with a 900ms mount failsafe so it's
     never permanently stuck at opacity/transform zero.
   - Also fixed a stray oversized "—" ghost-numeral artifact in
     `SectionHeading` (now only renders the ghost numeral when `number` is
     actually numeric).
   - Bumped label contrast (`.label`/`.label-sm`) since the monograph-faint
     version read as "not visible" on screen even once un-stuck.
5. User asked for the **real LinkedIn URL** wired in:
   `https://www.linkedin.com/in/masuma-khatun-58887a225` — added to
   `PROFILE.linkedin`, linked from Contact section and Footer (opens in new
   tab).
6. User asked to **create a GitHub repo, push, and deploy on Render**.
   - Repo: `Subharjun/Portfolio-lady` (public), created via `gh repo create`,
     pushed to `main`.
   - Before the first commit: caught that the raw drawing source folders
     (~400MB) were not yet gitignored and would've been swept into git by
     accident, and that `scripts/optimize-images.mjs` would silently **wipe
     the committed manifest/images** on any environment without those raw
     folders (i.e. Render) because it unconditionally overwrote the manifest
     each run. Fixed both: raw folders added to `.gitignore`;
     `public/projects/` + `lib/generated/images.json` committed instead (the
     36MB optimized output); optimize script rewritten to seed from the
     existing manifest and leave it untouched when zero source folders are
     found, rather than overwriting with an empty one. Verified this works
     both ways (regenerates fully when sources exist locally; no-ops safely
     without them).
   - Render: static site service `masuma-khatun`
     (`srv-d97a5d0k1i2s73acgpcg`), build `npm install && npm run build`,
     publish path `out`, auto-deploy on push to `main`. Confirmed live and
     serving 200s at https://masuma-khatun.onrender.com, including project
     detail pages.
   - A follow-up commit ("Add resume PDF and download button in Resume
     section") added the actual downloadable PDF and shipped fine via
     auto-deploy.

## Known loose ends / things to check in a new session

- **Untracked duplicate file:** `Masuma Khatun Resume.pdf` sits at the repo
  root, untracked by git — it's a duplicate of the committed
  `public/masuma-khatun-resume.pdf` (same byte size). Harmless, but ask the
  user whether to delete it or `.gitignore` it before it's accidentally
  committed at the root.
- **Repo naming:** GitHub repo is `Portfolio-lady` (kept the folder's
  original name), not `masuma-khatun-portfolio` — if that mismatch bothers
  the user it's a simple `gh repo rename`.
- **Spelling mismatch, still unresolved:** the CV/LinkedIn spell it
  "**Agarwal** & Agarwal Architects Pvt. Ltd."; the actual drawing title
  blocks read "**Agrawal** & Agrawal". Current code uses the CV spelling
  everywhere. Confirm with the user which is correct before this goes out
  further, since it's printed on every project page as the credited firm.
- **Contact form** (`components/ContactSection.tsx`) is still a non-submitting
  demo — it doesn't send anywhere. If a real inbox is wanted, wire it to
  something like Formspree/Netlify Forms (note: Formspree works fine from a
  static Render site; Netlify Forms would not, since that's Netlify-specific).
- No custom domain configured yet — currently on the default
  `masuma-khatun.onrender.com`. Render supports custom domains on the free
  static-site tier if the user wants one later.

## Useful commands

```bash
npm install
npm run dev          # runs the optimizer (if raw source folders exist), then dev server
npm run build         # runs the optimizer, then next build -> ./out
npx next build         # build without re-running the optimizer

# Render (CLI already authenticated in this environment)
render deploys list srv-d97a5d0k1i2s73acgpcg --output json --confirm
render services --output json          # list all services on this account

# GitHub (gh CLI already authenticated)
git remote -v                            # -> origin github.com/Subharjun/Portfolio-lady
git log --oneline
```
