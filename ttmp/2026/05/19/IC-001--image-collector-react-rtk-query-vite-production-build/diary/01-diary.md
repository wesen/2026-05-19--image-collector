---
title: "Diary"
doc-type: diary
ticket: IC-001
status: active
topics: [frontend, react, rtk-query, design, api]
owners: []
created: 2026-05-19
---

# Diary

## Goal

Capture the investigation, analysis, and documentation phase for building the
Image Collector as a real React/RTK Query/Vite application.

## Step 1: Analysis & Implementation Guide Authoring

### Prompt Context

**User prompt (verbatim):** "Create a new docmgr ticket to make a real version with react / rtk-query / vite of the mock image collector in @original-design/. We want to use berkeley mono as well, see ../fonts for woff2. Keep a diary as you work. First analyze and detail out your approach in an implementation guide. Create a detailed analysis / design / implementation guide that is for a new intern, explaining all the parts of the system needed to understand what it is, with prose paragraphs and bullet points and pseudocode and diagrams and api references and file references. It should be very clear and technical. Store in the ticket and then upload to remarkable."

**Assistant interpretation:** Create a docmgr ticket for the Image Collector production build, write a comprehensive intern-ready implementation guide covering every part of the system, and upload to reMarkable.

**Inferred user intent:** Have a thorough, self-contained technical document that an intern could use to build the entire application from scratch, with no hand-waving.

### What I did

- Read all 8 prototype source files (app.jsx, app-v2.jsx, chrome.jsx, chrome-v2.jsx, views.jsx, views-v2.jsx, placeholders.jsx, tweaks-panel.jsx, data.js, styles.css, styles-v2.css, index.html, Library v2.html)
- Analyzed the 3 reference screenshots using VLM to confirm visual design language
- Located Berkeley Mono woff2 files at `/home/manuel/code/wesen/fonts/2605182V8RZQQYM2/TX-02-PXVK22M6/` (4 weights: Regular, Bold, Oblique, Bold-Oblique)
- Created docmgr ticket IC-001 with vocabulary (frontend, react, rtk-query, design, api topics + implementation-guide, diary doc types)
- Created 3 documents in the ticket: implementation guide, design system doc, diary
- Related 10 source files to the ticket index
- Wrote a 50KB implementation guide covering:
  - What we're building (context and goals)
  - The original prototype (v1 vs v2, file inventory)
  - Architecture overview (ASCII diagram, data flow)
  - Tech stack rationale (Vite, React 18, RTK Query, CSS Modules, Berkeley Mono)
  - Project scaffolding (directory structure with 80+ files)
  - Design system & typography programme (4 roles, CSS custom properties)
  - Berkeley Mono font setup (@font-face, font stack)
  - Data model & API shape (TypeScript interfaces, 11 endpoints)
  - RTK Query API layer (full apiSlice with tags, cache invalidation)
  - Route & navigation architecture (6 routes, router setup)
  - Component inventory (30+ components)
  - Screen-by-screen implementation (8 screens with ASCII wireframes)
  - State management (Redux vs local state decisions)
  - Tweaks panel migration (what to keep, what to remove)
  - Decorative layer (margin art element inventory)
  - Placeholder art system (16 components)
  - Testing strategy (Vitest, RTL, Playwright)
  - Build & deployment (Vite config, mock server)
  - Implementation order (8 phases, 46 steps, day-by-day)
  - File map appendix

### Why

The implementation guide needs to be comprehensive enough that an intern with
no prior context can build the entire application. Every design decision,
every component, every API endpoint, every CSS class must be documented so
there are no ambiguous "figure it out" gaps.

### What worked

- Reading both v1 and v2 prototype files revealed the design programme
  evolution — v2 strips out the typography variation and enforces a strict
  2-size/4-role system. This is the critical insight.
- The VLM analysis confirmed the print/monochrome aesthetic and identified
  all 8 screens.
- The prototype's `data.js` directly maps to the API response shapes, making
  the RTK Query endpoint design straightforward.

### What didn't work

- The fonts directory listing was confusing at first — the paths contain
  what look like serial numbers (2605182V8RZQQYM2/TX-02-PXVK22M6). Had to
  find the actual woff2 files manually.

### What I learned

- The v2 prototype is the definitive spec, not v1. The v1 prototype has
  typography switching (3 font families) that was deliberately removed in v2.
- The "programme" concept (1 family, 1 weight, 2 sizes, 4 roles) is the
  binding design rule — not a suggestion.
- The Tweaks Panel uses `window.postMessage` for a host protocol that we
  don't need in the real build.
- The margin decorations use `Math.random()` for SVG element positions,
  which will cause re-render issues in React strict mode.

### What was tricky to build

- Understanding the 4 typographic roles and when to use each. The difference
  between `.label` and `.caption` is subtle (same size, same tracking, same
  case — only color differs). `.caption` is `--ink` colored, `.label` is
  `--mute` colored. This means captions stand out (e.g., dates in a list row)
  while labels recede (e.g., section headers).

### What warrants a second pair of eyes

- The RTK Query cache invalidation tags — specifically whether `searchItems`
  should use `Item:LIST` or a separate `Search` tag. Currently using
  `Item:LIST`, which means any item mutation will refetch search results.
  This is correct for the current data model but may need adjustment if
  search becomes a heavy operation.
- The decision to use CSS Modules vs. plain CSS. The prototype uses plain
  CSS with global class names. CSS Modules would add scoping but might make
  it harder to use the programme role classes (`.body`, `.label`, etc.)
  globally. Recommendation: use CSS Modules for component-specific styles,
  keep programme.css as a global stylesheet.

### What should be done in the future

- Implement Phase 1 of the build plan (scaffold + font + programme CSS + Layout)
- Add ESLint rule to enforce the programme (no `font-size` outside programme.css)
- Consider a Storybook setup for the design system

### Code review instructions

- Read `implementation-guide/01-implementation-guide-image-collector.md` top to bottom
- Verify the RTK Query endpoint design matches the data model
- Verify the 4 role class definitions match `styles-v2.css`
- Check that the route map covers all 8 prototype screens

### Technical details

- Ticket path: `ttmp/2026/05/19/IC-001--image-collector-react-rtk-query-vite-production-build/`
- Implementation guide: 51KB, ~1500 lines
- Design system doc: 5KB
- Related files: 10 (8 prototype files + 2 font files)

## Step 2: Full Application Build

### Prompt Context

**User prompt (verbatim):** (see Step 1)

**Assistant interpretation:** Implement the entire application from the implementation guide, commit at intervals, keep the diary.

**Inferred user intent:** Get a working, visually correct app that matches the v2 prototype, with all screens functional, not just a design document.

**Commit (code):** c839011 — "IC-001: Scaffold React/RTK-Query/Vite app with all screens"
**Commit (code):** c4309fe — "IC-001: Clean up Vite template files, fix title, add unit tests"
**Commit (code):** f8731ce — "IC-001: Add .gitignore for playwright artifacts and screenshots"

### What I did

- Scaffolded Vite + React project with `npm create vite@latest app -- --template react`
- Installed @reduxjs/toolkit, react-redux, react-router-dom, vitest, testing-library
- Copied Berkeley Mono woff2 (4 files: Regular, Bold, Oblique, Bold-Oblique) to `app/public/fonts/`
- Wrote `fonts.css` with 4 `@font-face` declarations using `font-display: swap`
- Wrote `programme.css` — all CSS custom properties from v2 prototype, 4 role classes, body reset, paper grain, selection style
- Wrote `layout.css` — .app shell, .rule variants (solid/dashed/dotted), .crop marks, .deco, .smudge, stack helpers
- Wrote `components.css` — 800+ lines covering: .btn, .tag, .input, .badge, .topbar, .nav, .metabar, .dropdown, .grid (sparse/dense/list), .item, .statusbar, .detail, .kv, .coll-grid, .coll-card, .modal, .dropzone, .search-bar, .filters, .profile-head, .activity, .empty, .back, .page-h
- Configured Redux store with `apiSlice` middleware and `uiReducer`
- Wrote `apiSlice.js` with 11 endpoints: getItems, getItem, createItem, updateItem, deleteItem, getCollections, getCollection, createCollection, updateCollection, searchItems, getUser
- Built Express mock API server with 11 routes serving prototype data as JSON
- Configured Vite proxy (`/api` → `localhost:3001`)
- Ported all 16 Art components from `placeholders.jsx` to `src/art/index.jsx` as ES modules with pre-generated random positions
- Built Layout component (TopBar + StatusBar + MarginDecor + Outlet) with React Router
- Built 6 route components: GridView, DetailView, CollectionsView, CollectionDetail, SearchView, ProfileView
- Built UploadModal (2-step wizard), EmptyState, MetaBar with SortDropdown and ViewToggle
- Built MarginDecor with deterministic positions (seeded pseudo-random for SVG elements)
- Wrote 6 unit tests for UI reducer — all passing
- Verified all screens visually via Playwright + VLM analysis
- 3 git commits with clean messages

### Why

The implementation guide was the blueprint. I followed the Phase 1–5 order: foundation → components → data layer → core screens → collections/search. This worked because each phase builds on the previous, and I could verify incrementally (build passes → dev server renders → screenshots confirm).

### What worked

- The programme CSS ported directly from `styles-v2.css` — every CSS custom property, every class mapped 1:1.
- RTK Query's `providesTags` / `invalidatesTags` design means the API layer works declaratively. No manual refetch code anywhere.
- Pre-generating the SVG random positions in MarginDecor prevents the strict-mode double-render flicker from `Math.random()`.
- Vite build succeeded on first attempt after fixing import paths.
- VLM visual analysis confirmed all screens render correctly.

### What didn't work

- **Import path errors**: `Layout.jsx` imported `./components/TopBar` instead of `./TopBar`, and `ItemsGrid.jsx` imported `../art` instead of `../../art`. Caught by the build, not by the dev server (Vite resolves differently in dev vs build). Lesson: always run `vite build` after adding new files.
- **Detail view art not showing**: The inner `transform: scale()` wrapper div had no `width: 100%` or `height: 100%`, so it collapsed. Fixed by adding explicit dimensions to the flex container.
- **Mock server ESM import**: `data.js` used `module.exports` but the server uses `"type": "module"` in package.json. Had to change to `export` syntax.

### What I learned

- Always run `vite build` after adding files — Vite dev server resolves imports more loosely than the production build.
- The prototype's CSS is almost entirely portable. The only changes needed were: `--family` value from IBM Plex Mono to Berkeley Mono, and removing the Google Fonts `<link>` tags.
- React Router v7's `NavLink` with `className` as a function is the cleanest way to handle active tab styling.
- RTK Query hooks like `useGetItemsQuery()` return `{ data, isLoading }` — the `data` shape matches the API response exactly, so `data.items` works out of the box.

### What was tricky to build

- The MarginDecor SVG elements used `Math.random()` in the prototype for halftone dots and scatter patterns. In React 18 strict mode, components render twice, causing different random positions each time. The fix was to pre-generate positions using a deterministic function (`Math.sin(i * constant)`) at module level, so the same positions appear on every render.
- The sort dropdown positioning (`position: absolute; left: 50%; transform: translateX(-50%)`) works but can clip if the viewport is narrow. This matches the prototype behavior.

### What warrants a second pair of eyes

- The StatusBar calls `useGetItemsQuery()` on every page — this means items are fetched on every route change. RTK Query caches the result, so no extra network requests, but it's worth confirming the cache behavior is correct.
- The UploadModal's `handleSave` calls `createItem()` but doesn't handle the error case. Should add error handling.
- The SearchView does client-side filtering instead of server-side. This works for 16 items but won't scale. The `useSearchItemsQuery` endpoint exists but isn't used yet.

### What should be done in the future

- Wire `useSearchItemsQuery` for server-side search (currently filtering client-side)
- Add error handling for mutations (upload, edit, delete)
- Add loading skeletons for async screens
- Consider responsive design (the prototype is desktop-only)
- Add ESLint rule to enforce programme compliance

### Code review instructions

- Start at `app/src/main.jsx` → trace the Provider → Router → Layout → Outlet chain
- Check `app/src/styles/programme.css` against `original-design/styles-v2.css` for fidelity
- Run `npx vitest` in `app/` for unit tests
- Run `npm run build` for production build
- Start mock server (`node server/index.js`) then dev server (`npm run dev`) to verify all 6 routes

### Technical details

- 3 commits: c839011, c4309fe, f8731ce
- Build output: 14.49 KB CSS + 340 KB JS (106 KB gzipped)
- All 6 screens verified via Playwright + VLM
- 6 unit tests passing
