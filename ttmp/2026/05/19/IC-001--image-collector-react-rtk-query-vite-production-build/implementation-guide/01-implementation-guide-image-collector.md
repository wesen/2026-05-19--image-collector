---
title: "Implementation Guide: Image Collector"
doc-type: implementation-guide
ticket: IC-001
status: active
topics: [frontend, react, rtk-query, design, api]
owners: []
created: 2026-05-19
---

# Implementation Guide: Image Collector

## A React / RTK Query / Vite Production Build

*This guide is written for a new intern joining the project. It explains every
part of the system — what it is, why it exists, how the pieces fit together,
and how to build it from scratch. Read it top to bottom before writing a single
line of code.*

---

## Table of Contents

1. [What We Are Building](#1-what-we-are-building)
2. [The Original Prototype](#2-the-original-prototype)
3. [Architecture Overview](#3-architecture-overview)
4. [Tech Stack & Rationale](#4-tech-stack--rationale)
5. [Project Scaffolding](#5-project-scaffolding)
6. [Design System & Typography Programme](#6-design-system--typography-programme)
7. [Berkeley Mono Font Setup](#7-berkeley-mono-font-setup)
8. [Data Model & API Shape](#8-data-model--api-shape)
9. [RTK Query API Layer](#9-rtk-query-api-layer)
10. [Route & Navigation Architecture](#10-route--navigation-architecture)
11. [Component Inventory](#11-component-inventory)
12. [Screen-by-Screen Implementation](#12-screen-by-screen-implementation)
13. [State Management Strategy](#13-state-management-strategy)
14. [The Tweaks Panel](#14-the-tweaks-panel)
15. [Decorative Layer (Margin Art)](#15-decorative-layer-margin-art)
16. [Placeholder Art System](#16-placeholder-art-system)
17. [Testing Strategy](#17-testing-strategy)
18. [Build & Deployment](#18-build--deployment)
19. [Implementation Order](#19-implementation-order)
20. [Appendix: File Map](#appendix-file-map)

---

## 1. What We Are Building

The **Image Collector** (also called **Link Collector** in the prototype) is a
private, single-user archive application for saving images, text fragments,
files, and URLs. Think of it as a personal digital shoebox — a place where
someone stores things they don't want to lose, organized into collections, with
tags and notes attached.

The aesthetic is strict and deliberate: **monochrome, monospace, print-inspired**.
There are no rounded corners, no gradients, no shadows. The interface looks
like a technical manual or a plotter printout — thin 1px rules, crop marks in
the margins, halftone dot patterns, and binary strings as decorative elements.
The entire UI is rendered in a single monospace typeface at two sizes, with four
typographic roles governing every piece of text on screen.

This is not a generic CRUD app with a coat of paint. The visual language is
integral to the product. If the typography or the print-artifact decorations are
removed, the application no longer reads as the same thing.

### What the real version changes

The original prototype lives in `original-design/` as a set of standalone HTML
files using CDN-loaded React, Babel in-browser transpilation, and `window.__DATA`
as a global mock. The real version must:

- **Use Vite** for HMR, bundling, and production builds.
- **Use React 18** with proper ES module imports and JSX transform.
- **Use RTK Query** for all data fetching, caching, and cache invalidation.
- **Self-host Berkeley Mono** (woff2 files from `../fonts/`) instead of Google
  Fonts IBM Plex Mono.
- **Implement a real backend API** (or a mock API that matches the RTK Query
  endpoints exactly).
- **Replace the Tweaks Panel** with a production settings/preferences system.
- **Keep every visual detail** from the v2 prototype: the programme-strict
  typography, the margin decorations, the print artifacts.

---

## 2. The Original Prototype

The prototype lives at `original-design/` and consists of two parallel versions:

### Version 1 (flexible typography)

| File | Purpose |
|------|---------|
| `index.html` | Entry point, loads React/Babel from CDN, wires all JSX files |
| `app.jsx` | Root component, routing state, tweaks wiring, font switching |
| `chrome.jsx` | TopBar, StatusBar, MarginDecor (crop marks, binary strings, halftone) |
| `views.jsx` | All 8 screens: Grid, Detail, Collections, CollectionDetail, Search, Profile, UploadModal, EmptyState |
| `placeholders.jsx` | 16 SVG/ASCII art components used as item thumbnails |
| `tweaks-panel.jsx` | Floating panel with radio/toggle/slider controls for prototype iteration |
| `data.js` | `window.__DATA` — 142 items, 8 collections, user profile |
| `styles.css` | Full CSS with 3 font families (IBM Plex Mono, Courier Prime, VT323) |

### Version 2 (programme-strict — **this is the target**)

| File | Purpose |
|------|---------|
| `Library v2.html` | Entry point, same CDN loading but uses v2 components |
| `app-v2.jsx` | Root — drops typography tweak, enforces programme |
| `chrome-v2.jsx` | TopBar/StatusBar/MarginDecor with 4 typographic roles |
| `views-v2.jsx` | All 8 screens using `.body` / `.label` / `.caption` / `.display` classes |
| `styles-v2.css` | Programme № 1: 1 family, 1 weight (400), 2 sizes, 4 roles |

**Key insight**: The v2 CSS defines only two font sizes — `--a: 13px` and
`--b: 28px` — and four typographic role classes that compose size, color,
case, and tracking together. Every line of text in the entire application is
one of these four roles. This is not a suggestion; it is the design programme,
and the real build must follow it.

---

## 3. Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                       Browser                               │
│                                                             │
│  ┌──────────┐  ┌──────────────┐  ┌────────────────────┐    │
│  │  React   │  │  RTK Store   │  │  RTK Query API    │    │
│  │  Router  │  │  (Redux)     │  │  Service           │    │
│  │          │  │              │  │                    │    │
│  │  /       │  │  ui: {      │  │  /api/items        │    │
│  │  /items  │  │    density,  │  │  /api/items/:id    │    │
│  │  /items/ │  │    card,     │  │  /api/collections  │    │
│  │   :id    │  │    sort      │  │  /api/collections/ │    │
│  │  /colls  │  │  }          │  │   :id              │    │
│  │  /search │  │              │  │  /api/search       │    │
│  │  /profile│  │              │  │  /api/user         │    │
│  └──────────┘  └──────────────┘  └────────────────────┘    │
│                       │                      │              │
│                       └──────────┬───────────┘              │
│                                  │ fetch()                  │
└──────────────────────────────────┼──────────────────────────┘
                                   │
                          ┌────────▼────────┐
                          │   Backend API   │
                          │   (Express or   │
                          │   mock handler) │
                          └─────────────────┘
```

### Data flow

1. The user navigates to a route (e.g., `/items/plot_01`).
2. React Router matches the route and renders the `DetailView` component.
3. `DetailView` calls `useGetItemQuery('plot_01')` from the RTK Query hook.
4. RTK Query checks its cache. If the item is already cached and not stale,
   it returns immediately. Otherwise, it fires `GET /api/items/plot_01`.
5. The backend returns the item JSON. RTK Query normalizes and caches it.
6. The component re-renders with the data.
7. If the user edits the item and calls `updateItem()`, RTK Query sends
   `PATCH /api/items/plot_01`, then **automatically invalidates** the
   `getItem` and `getItems` cache entries so the next read is fresh.

---

## 4. Tech Stack & Rationale

| Layer | Choice | Why |
|-------|--------|-----|
| **Bundler** | Vite 6 | Sub-50ms HMR, native ESM, first-class React plugin support |
| **Framework** | React 18 | Hooks, concurrent features, the prototype is already React |
| **Routing** | React Router v7 (or `react-router` v6) | Declarative route tree, typed params, data loading hooks |
| **State** | Redux Toolkit (RTK) | Proven, devtools, middleware; required for RTK Query |
| **Data fetching** | RTK Query | Cache normalization, automatic refetching, optimistic updates, tags-based invalidation — all built into RTK |
| **CSS** | CSS Modules + custom properties | No runtime cost, scoped class names, the prototype's design system is already CSS-variable-based |
| **Font** | Berkeley Mono (self-hosted woff2) | Licensed, no Google Fonts dependency, matches the print/terminal aesthetic |
| **Testing** | Vitest + React Testing Library | Native Vite integration, component-level tests |
| **Linting** | ESLint + Prettier | Standard React config |
| **Backend** | Express + lowdb (JSON file) or full mock handler | Start with mock, upgrade to real DB later; RTK Query doesn't care |

### Why RTK Query over alternatives

- **vs. React Query / TanStack Query**: RTK Query is integrated into the Redux
  store. If you're already using RTK (which we are for UI state like sort order,
  density preference, and active filters), RTK Query adds zero bundle overhead
  and shares the same devtools.
- **vs. SWR**: SWR is simpler but lacks the tag-based cache invalidation that
  RTK Query provides. When an item is updated, we need to invalidate both the
  single-item cache entry and the list cache entry. RTK Query's `providesTags`
  and `invalidatesTags` handle this declaratively.
- **vs. hand-rolled fetch + useState**: No caching, no deduplication, no
  background refetching, no loading/error states. Don't.

---

## 5. Project Scaffolding

### Initial setup

```bash
# From the project root
npm create vite@latest app -- --template react
cd app
npm install @reduxjs/toolkit react-redux react-router-dom
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom
```

### Directory structure

```
app/
├── index.html                  # Vite entry
├── vite.config.js              # Vite config (dev proxy, CSS modules)
├── package.json
├── public/
│   └── fonts/
│       ├── BerkeleyMono-Regular.woff2
│       ├── BerkeleyMono-Bold.woff2
│       ├── BerkeleyMono-Oblique.woff2
│       └── BerkeleyMono-Bold-Oblique.woff2
├── src/
│   ├── main.jsx                 # ReactDOM.createRoot + providers
│   ├── App.jsx                  # Router + layout shell
│   ├── app/
│   │   ├── store.js             # configureStore with API middleware
│   │   └── reducer.js           # UI slice (density, cardLayout, sort)
│   ├── api/
│   │   ├── apiSlice.js          # createApi + baseQuery
│   │   └── mockHandler.js       # MSW or lowdb mock for development
│   ├── routes/
│   │   ├── LibraryRoute.jsx     # GET /api/items → GridView
│   │   ├── DetailRoute.jsx      # GET /api/items/:id → DetailView
│   │   ├── CollectionsRoute.jsx # GET /api/collections → CollectionsView
│   │   ├── CollectionRoute.jsx  # GET /api/collections/:id → CollectionDetail
│   │   ├── SearchRoute.jsx      # GET /api/search?q=… → SearchView
│   │   └── ProfileRoute.jsx     # GET /api/user → ProfileView
│   ├── features/
│   │   ├── items/
│   │   │   ├── itemsSlice.js    # RTK Query endpoints for /api/items
│   │   │   ├── GridView.jsx
│   │   │   ├── ItemsGrid.jsx
│   │   │   ├── ItemCard.jsx
│   │   │   ├── DetailView.jsx
│   │   │   └── ListHead.jsx
│   │   ├── collections/
│   │   │   ├── collectionsSlice.js  # RTK Query endpoints for /api/collections
│   │   │   ├── CollectionsView.jsx
│   │   │   ├── CollectionCard.jsx
│   │   │   └── CollectionDetail.jsx
│   │   ├── search/
│   │   │   ├── SearchView.jsx
│   │   │   └── FilterBar.jsx
│   │   ├── profile/
│   │   │   └── ProfileView.jsx
│   │   └── upload/
│   │       └── UploadModal.jsx
│   ├── components/
│   │   ├── TopBar.jsx
│   │   ├── StatusBar.jsx
│   │   ├── MarginDecor.jsx
│   │   ├── MetaBar.jsx
│   │   ├── Button.jsx
│   │   ├── Tag.jsx
│   │   ├── Input.jsx
│   │   ├── Rule.jsx
│   │   ├── Badge.jsx
│   │   ├── SortDropdown.jsx
│   │   ├── ViewToggle.jsx
│   │   └── EmptyState.jsx
│   ├── art/
│   │   ├── ArtMountains.jsx
│   │   ├── ArtQuote.jsx
│   │   ├── ArtDiagram.jsx
│   │   ├── ArtDotCircle.jsx
│   │   ├── ArtAphorism.jsx
│   │   ├── ArtBook.jsx
│   │   ├── ArtAlphabet.jsx
│   │   ├── ArtFlow.jsx
│   │   ├── ArtFrames.jsx
│   │   ├── ArtQuote2.jsx
│   │   ├── ArtNetwork.jsx
│   │   ├── ArtTerminal.jsx
│   │   ├── ArtCrt.jsx
│   │   ├── ArtManuscript.jsx
│   │   ├── ArtFace.jsx
│   │   ├── ArtCircuit.jsx
│   │   └── index.js             # Art component that dispatches by name
│   └── styles/
│       ├── programme.css        # CSS custom properties + role classes
│       ├── layout.css           # Grid, page, margin, app shell
│       ├── components.css       # Button, Tag, Input, Badge, Rule
│       ├── topbar.css
│       ├── statusbar.css
│       ├── metabar.css
│       ├── grid.css             # ItemsGrid (sparse/dense/list + card layouts)
│       ├── detail.css
│       ├── collections.css
│       ├── modal.css
│       ├── search.css
│       ├── profile.css
│       ├── empty.css
│       ├── margin-decor.css
│       └── fonts.css            # @font-face declarations for Berkeley Mono
```

---

## 6. Design System & Typography Programme

### Programme № 1 (the binding visual rule)

The v2 prototype defines the following programme, which is **non-negotiable**
for the real build:

> **1 family · 1 weight · 2 sizes · 2 cases · 3 values · 4 roles**

| Role | Size | Color | Case | Tracking | Usage |
|------|------|-------|------|----------|-------|
| **body** | `--a` (13px) | `--ink` (#111) | lowercase | 0 | Filenames, descriptions, note text |
| **label** | `--a` (13px) | `--mute` (#8a8a85) | UPPERCASE | 0.06em | Section heads, field labels, counts, dates |
| **caption** | `--a` (13px) | `--ink` (#111) | UPPERCASE | 0.06em | Key metadata that needs to stand out (dates in grids, "PUBLIC" badges) |
| **display** | `--b` (28px) | `--ink` (#111) | lowercase | -0.005em | The one large moment per page (item count, item name, collection name, modal title) |

### CSS custom properties (from `styles-v2.css`)

```css
:root {
  --paper: #f4f1ea;
  --ink:   #111111;
  --mute:  #8a8a85;
  --rule:  #111111;
  --hover: #00000010;

  --a: 13px;   /* the only small size */
  --b: 28px;   /* the only large size */

  --u: 8px;    /* spacing unit */
  --u2: 16px;
  --u3: 24px;
  --u4: 32px;
  --u6: 48px;
  --u8: 64px;

  --tracking: 0.06em;
  --leading: 1.5;
  --family: "Berkeley Mono", ui-monospace, monospace;

  --pad: 56px;
}
```

### The four role classes

```css
.body    { font-size: var(--a); color: var(--ink); text-transform: none; letter-spacing: 0; }
.label   { font-size: var(--a); color: var(--mute); text-transform: uppercase; letter-spacing: var(--tracking); }
.caption { font-size: var(--a); color: var(--ink);  text-transform: uppercase; letter-spacing: var(--tracking); }
.display { font-size: var(--b); color: var(--ink); line-height: 1.2; letter-spacing: -0.005em; }
```

**Rule**: No other `font-size` or `font-weight` declarations anywhere in the
application. If you find yourself writing `font-size: 14px` or `font-weight:
600`, you are violating the programme. Use the four role classes instead.

### Paper grain effect

The prototype applies a subtle halftone grain to the entire page background.
This must be preserved:

```css
body::before {
  content: "";
  position: fixed; inset: 0;
  pointer-events: none; z-index: 1;
  background-image:
    radial-gradient(rgba(0,0,0,0.04) 1px, transparent 1px),
    radial-gradient(rgba(0,0,0,0.03) 1px, transparent 1px);
  background-size: 3px 3px, 7px 7px;
  background-position: 0 0, 1px 2px;
  mix-blend-mode: multiply;
  opacity: 0.5;
}
body > * { position: relative; z-index: 2; }
```

### Selection style

```css
::selection { background: var(--ink); color: var(--paper); }
```

This inverts the color scheme on text selection, matching the print aesthetic.

---

## 7. Berkeley Mono Font Setup

The font files are at:

```
/home/manuel/code/wesen/fonts/2605182V8RZQQYM2/TX-02-PXVK22M6/
├── BerkeleyMono-Regular.woff2
├── BerkeleyMono-Bold.woff2
├── BerkeleyMono-Oblique.woff2
└── BerkeleyMono-Bold-Oblique.woff2
```

### Copy to public directory

```bash
mkdir -p app/public/fonts
cp /home/manuel/code/wesen/fonts/2605182V8RZQQYM2/TX-02-PXVK22M6/*.woff2 app/public/fonts/
```

### @font-face declaration (`src/styles/fonts.css`)

```css
@font-face {
  font-family: "Berkeley Mono";
  src: url("/fonts/BerkeleyMono-Regular.woff2") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: "Berkeley Mono";
  src: url("/fonts/BerkeleyMono-Bold.woff2") format("woff2");
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: "Berkeley Mono";
  src: url("/fonts/BerkeleyMono-Oblique.woff2") format("woff2");
  font-weight: 400;
  font-style: italic;
  font-display: swap;
}

@font-face {
  font-family: "Berkeley Mono";
  src: url("/fonts/BerkeleyMono-Bold-Oblique.woff2") format("woff2");
  font-weight: 700;
  font-style: italic;
  font-display: swap;
}
```

**Important**: The `font-display: swap` ensures text is visible immediately
with a fallback monospace font, then swaps to Berkeley Mono once loaded. This
prevents a flash of invisible text (FOIT).

### Font stack

```css
--family: "Berkeley Mono", ui-monospace, "Cascadia Code", "Source Code Pro", Menlo, Consolas, monospace;
```

The fallback chain goes: Berkeley Mono → OS monospace → generic monospace.

---

## 8. Data Model & API Shape

The prototype's `data.js` defines three entity types. The real API must serve
JSON that matches these shapes exactly (or a superset with additional fields).

### Item

```typescript
interface Item {
  id: string;            // e.g. "plot_01"
  name: string;          // e.g. "plot_01.png"
  type: "image" | "text" | "file";
  dim: string | null;    // e.g. "512×342" — null for non-images
  size: string;          // e.g. "28 KB", "1.1 KB", "1.3 MB"
  date: string;          // short: "MAY 24"
  dateFull: string;      // long: "MAY 24, 2026  14:32"
  art: string;           // placeholder art key: "mountains", "quote", etc.
  tags: string[];        // e.g. ["data", "plot", "graph", "wireframe"]
  note: string;          // multiline notes
  coll: string;          // collection ID this item belongs to
}
```

### Collection

```typescript
interface Collection {
  id: string;            // e.g. "research"
  name: string;          // e.g. "Research"
  items: number;         // item count (denormalized)
  public: boolean;       // whether the collection is public
  date: string;          // e.g. "MAY 22, 2026"
  desc: string;          // description
}
```

### User

```typescript
interface User {
  name: string;          // e.g. "A. Private"
  handle: string;        // e.g. "@private_collector"
  bio: string;           // bio text
  itemCount: number;     // total items across all collections
  collCount: number;     // total collections
  joined: string;        // e.g. "JAN 2025"
}
```

### API Endpoints

| Method | Path | Response | RTK Query tag |
|--------|------|----------|---------------|
| `GET` | `/api/items` | `{ items: Item[] }` | `Item` |
| `GET` | `/api/items/:id` | `{ item: Item }` | `Item`, `{ type: 'Item', id: id }` |
| `POST` | `/api/items` | `{ item: Item }` (created) | invalidates `Item` |
| `PATCH` | `/api/items/:id` | `{ item: Item }` (updated) | invalidates `Item`, `{ type: 'Item', id }` |
| `DELETE` | `/api/items/:id` | `{ success: true }` | invalidates `Item`, `{ type: 'Item', id }` |
| `GET` | `/api/collections` | `{ collections: Collection[] }` | `Collection` |
| `GET` | `/api/collections/:id` | `{ collection: Collection, items: Item[] }` | `Collection`, `{ type: 'Collection', id }` |
| `POST` | `/api/collections` | `{ collection: Collection }` | invalidates `Collection` |
| `PATCH` | `/api/collections/:id` | `{ collection: Collection }` | invalidates `Collection`, `{ type: 'Collection', id }` |
| `GET` | `/api/search` | `{ items: Item[], total: number }` | `Item` |
| `GET` | `/api/user` | `{ user: User }` | `User` |

### Search query parameters

```
GET /api/search?q=wireframe&type=image&tag=data&collection=research
```

All parameters are optional. The API filters items by each provided parameter
using AND logic (all conditions must match).

---

## 9. RTK Query API Layer

### Store setup (`src/app/store.js`)

```javascript
import { configureStore } from '@reduxjs/toolkit';
import { apiSlice } from '../api/apiSlice';
import uiReducer from './reducer';

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    [apiSlice.reducerPath]: apiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware),
});
```

### API slice (`src/api/apiSlice.js`)

```javascript
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['Item', 'Collection', 'User'],
  endpoints: (builder) => ({
    // ── Items ──────────────────────────────────────────────
    getItems: builder.query({
      query: () => '/items',
      providesTags: (result) =>
        result
          ? [
              ...result.items.map(({ id }) => ({ type: 'Item', id })),
              { type: 'Item', id: 'LIST' },
            ]
          : [{ type: 'Item', id: 'LIST' }],
    }),

    getItem: builder.query({
      query: (id) => `/items/${id}`,
      providesTags: (_r, _e, id) => [{ type: 'Item', id }],
    }),

    createItem: builder.mutation({
      query: (body) => ({ url: '/items', method: 'POST', body }),
      invalidatesTags: [{ type: 'Item', id: 'LIST' }],
    }),

    updateItem: builder.mutation({
      query: ({ id, ...patch }) => ({
        url: `/items/${id}`, method: 'PATCH', body: patch,
      }),
      invalidatesTags: (_r, _e, { id }) => [
        { type: 'Item', id },
        { type: 'Item', id: 'LIST' },
      ],
    }),

    deleteItem: builder.mutation({
      query: (id) => ({ url: `/items/${id}`, method: 'DELETE' }),
      invalidatesTags: (_r, _e, id) => [
        { type: 'Item', id },
        { type: 'Item', id: 'LIST' },
      ],
    }),

    // ── Collections ────────────────────────────────────────
    getCollections: builder.query({
      query: () => '/collections',
      providesTags: (result) =>
        result
          ? [
              ...result.collections.map(({ id }) => ({ type: 'Collection', id })),
              { type: 'Collection', id: 'LIST' },
            ]
          : [{ type: 'Collection', id: 'LIST' }],
    }),

    getCollection: builder.query({
      query: (id) => `/collections/${id}`,
      providesTags: (_r, _e, id) => [
        { type: 'Collection', id },
        { type: 'Item', id: 'LIST' },
      ],
    }),

    createCollection: builder.mutation({
      query: (body) => ({ url: '/collections', method: 'POST', body }),
      invalidatesTags: [{ type: 'Collection', id: 'LIST' }],
    }),

    updateCollection: builder.mutation({
      query: ({ id, ...patch }) => ({
        url: `/collections/${id}`, method: 'PATCH', body: patch,
      }),
      invalidatesTags: (_r, _e, { id }) => [
        { type: 'Collection', id },
        { type: 'Collection', id: 'LIST' },
      ],
    }),

    // ── Search ─────────────────────────────────────────────
    searchItems: builder.query({
      query: (params) => ({
        url: '/search',
        params,  // { q, type, tag, collection }
      }),
      providesTags: [{ type: 'Item', id: 'LIST' }],
    }),

    // ── User ───────────────────────────────────────────────
    getUser: builder.query({
      query: () => '/user',
      providesTags: ['User'],
    }),
  }),
});

export const {
  useGetItemsQuery,
  useGetItemQuery,
  useCreateItemMutation,
  useUpdateItemMutation,
  useDeleteItemMutation,
  useGetCollectionsQuery,
  useGetCollectionQuery,
  useCreateCollectionMutation,
  useUpdateCollectionMutation,
  useSearchItemsQuery,
  useGetUserQuery,
} = apiSlice;
```

### How cache invalidation works (pseudocode)

```
1. Component calls useGetItemsQuery()
   → RTK Query: GET /api/items
   → Cache entry tagged: Item:LIST, Item:plot_01, Item:quote_safer, ...

2. User clicks "DELETE" on plot_01
   → Component calls deleteItem('plot_01')
   → RTK Query: DELETE /api/items/plot_01
   → Invalidates: Item:plot_01, Item:LIST
   → Any mounted component using useGetItemsQuery() auto-refetches
   → The item disappears from the grid without manual refetch code
```

---

## 10. Route & Navigation Architecture

### Route tree

```
/                    → LibraryRoute     (GridView)
/items/:id           → DetailRoute      (DetailView)
/collections         → CollectionsRoute (CollectionsView)
/collections/:id     → CollectionRoute  (CollectionDetail)
/search              → SearchRoute      (SearchView)
/profile             → ProfileRoute     (ProfileView)
```

### Router setup (`src/App.jsx`)

```jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './app/store';
import Layout from './components/Layout';

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<LibraryRoute />} />
            <Route path="items/:id" element={<DetailRoute />} />
            <Route path="collections" element={<CollectionsRoute />} />
            <Route path="collections/:id" element={<CollectionRoute />} />
            <Route path="search" element={<SearchRoute />} />
            <Route path="profile" element={<ProfileRoute />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}
```

### Layout component (shared chrome)

The `Layout` component renders the persistent chrome — `TopBar`, `MarginDecor`,
`<Outlet />`, and `StatusBar` — around every route:

```jsx
import { Outlet } from 'react-router-dom';
import TopBar from './TopBar';
import StatusBar from './StatusBar';
import MarginDecor from './MarginDecor';

export default function Layout() {
  return (
    <div className="app">
      <MarginDecor />
      <TopBar />
      <div className="rule" />
      <main className="page">
        <Outlet />
      </main>
      <StatusBar />
    </div>
  );
}
```

### Navigation vs. the prototype

The prototype uses manual `setRoute({ name: 'grid' })` state and custom event
dispatching. The real build uses React Router's `useNavigate()` and `<Link>`
components. Every `setRoute` call in the prototype maps to a `navigate()` call:

```
Prototype: setRoute({ name: 'detail', id: 'plot_01' })
Real:      navigate('/items/plot_01')

Prototype: setRoute({ name: 'grid' })
Real:      navigate('/')

Prototype: setRoute({ name: 'collection', id: 'research' })
Real:      navigate('/collections/research')
```

---

## 11. Component Inventory

Every component from the prototype must have a corresponding React component
in the real build. Here is the full inventory, grouped by category:

### Shell / Chrome (always visible)

| Component | Prototype location | Notes |
|-----------|-------------------|-------|
| `Layout` | N/A (new) | Wraps TopBar + Outlet + StatusBar + MarginDecor |
| `TopBar` | `chrome-v2.jsx → TopBarV2` | Brand mark, nav tabs, add button, binary decoration |
| `StatusBar` | `chrome-v2.jsx → StatusBarV2` | Footer with status badge, dots, page counter |
| `MarginDecor` | `chrome-v2.jsx → MarginDecorV2` | Crop marks, binary strings, halftone SVGs, tick marks |
| `Rule` | CSS class `.rule` | Horizontal rule — solid, dashed, or dotted variant |

### Reusable building blocks

| Component | CSS class | Purpose |
|-----------|-----------|---------|
| `Button` | `.btn` | Outlined button, ghost variant, icon variant |
| `Tag` | `.tag` | Pill/chip for tags and filter toggles |
| `Badge` | `.badge` | Non-interactive outlined label |
| `Input` | `.input` | Text input with border |
| `MetaBar` | `.metabar` | 3-column bar: count (display) + sort + view toggle |
| `SortDropdown` | `.dropdown` | Dropdown menu for sort options |
| `ViewToggle` | `.view-toggle` | Button group (SPARSE / DENSE / LIST) |

### Item components

| Component | Description |
|-----------|-------------|
| `GridView` | Full library page with MetaBar + ItemsGrid |
| `ItemsGrid` | Renders items in sparse/dense/list layout |
| `ItemCard` | Single card in sparse/dense grid |
| `ListHead` | Table header row in list view |
| `DetailView` | Item detail page: viewer + zoom + info panel |
| `EmptyState` | New-user state with ASCII art and CTA |

### Collection components

| Component | Description |
|-----------|-------------|
| `CollectionsView` | Grid of collection cards + "new" card |
| `CollectionCard` | Single collection card with preview thumbnails |
| `CollectionDetail` | Collection page: header + items grid |

### Other views

| Component | Description |
|-----------|-------------|
| `SearchView` | Search bar + filter groups + results grid |
| `FilterBar` | Type/tag/collection filter groups |
| `ProfileView` | User profile + public collections + activity log |
| `UploadModal` | 2-step modal: file drop → metadata form |

---

## 12. Screen-by-Screen Implementation

### Screen 1: Library (Grid View)

**Route**: `/`
**RTK Query**: `useGetItemsQuery()`
**Key state**: `density` (sparse/dense/list), `cardLayout` (metadata/minimal/overlay), `sort` (date/name/type/size/random)

```
┌──────────────────────────────────────────────────────────────┐
│ ■ link-collector    LIBRARY  COLLECTIONS  SEARCH  PROFILE    │
│                                              1010   □□□□ +   │
│──────────────────────────────────────────────────────────────│
│                                                              │
│  142 items        SORTED BY DATE ADDED ▼     VIEW            │
│                   ▸ date added               SPARSE DENSE LIST│
│                   ▸ name (a→z)                               │
│                   ▸ type                                     │
│                   ▸ size                                     │
│                                                              │
│  ┌─────┐  ┌─────┐  ┌─────┐  ┌─────┐                        │
│  │ art │  │ art │  │ art │  │ art │                          │
│  │     │  │     │  │     │  │     │                            │
│  ├─────┤  ├─────┤  ├─────┤  ├─────┤                          │
│  │name │  │name │  │name │  │name │                            │
│  │meta │  │meta │  │meta │  │meta │                             │
│  └─────┘  └─────┘  └─────┘  └─────┘                          │
│                                                              │
│  ... (4 columns × N rows in sparse mode)                     │
│                                                              │
│──────────────────────────────────────────────────────────────│
│ ● A PRIVATE ARCHIVE   / / / / / ···· + ░░░   TOTAL 142 · 01 │
└──────────────────────────────────────────────────────────────┘
```

**Implementation notes**:
- The MetaBar's count uses the `.display` class — it's the "one large moment" for this page.
- Sort is client-side for now (sort the cached items array). The dropdown is a `position: absolute` panel that toggles on click.
- View toggle dispatches actions to the UI slice: `setDensity('sparse')`.
- Clicking an item navigates to `/items/:id`.

### Screen 2: Item Detail

**Route**: `/items/:id`
**RTK Query**: `useGetItemQuery(id)`

```
┌──────────────────────────────────────────────────────────────┐
│ ■ link-collector    LIBRARY  COLLECTIONS  SEARCH  PROFILE    │
│──────────────────────────────────────────────────────────────│
│                                                              │
│  ← ALL ITEMS                                                 │
│  ─────────────────────────────────────────────────────────   │
│                                                              │
│  ┌──────────────────────┐   EDIT INFO  DELETE                │
│  │                      │                                    │
│  │                      │   ITEM                             │
│  │      [Art/Preview]   │   plot_01.png                      │
│  │                      │                                    │
│  │                      │   TYPE    image                     │
│  │                      │   DIM     512×342                   │
│  │                      │   SIZE    28 KB                     │
│  │                      │   ADDED   MAY 24, 2026  14:32      │
│  │                      │   URL     link-collector://item/..  │
│  └──────────────────────┘                                    │
│   [−]  100%  [+]         ─────────────────────────────────   │
│                             TAGS                              │
│                             DATA  PLOT  GRAPH  +ADD           │
│                             ─────────────────────────────────   │
│                             NOTES                             │
│                             ┌───────────────────────┐        │
│                             │ Early batch plot...   │        │
│                             └───────────────────────┘        │
│                             ─────────────────────────────────   │
│                             COLLECTION                        │
│                             ■ RESEARCH        MAY 22, 2026    │
│                                                              │
│──────────────────────────────────────────────────────────────│
│ ● ITEM DETAIL   / / / / / ···· + ░░░   TOTAL 142 · DETAIL   │
└──────────────────────────────────────────────────────────────┘
```

**Implementation notes**:
- Two-column layout: `1.4fr 1fr` grid.
- The viewer box has a `1px solid var(--ink)` border and `min-height: 540px`.
- Zoom controls: `Math.max(20, zoom - 10)` / `Math.min(400, zoom + 10)`.
- The item name uses `.display` — it's the page's large moment.
- Tags are rendered as `.tag` components. The "+ ADD" tag has `.dashed` class.
- The note box is a bordered textarea-like div with `min-height: 96px`.
- Clicking the collection name navigates to `/collections/:id`.
- The `EDIT INFO` and `DELETE` buttons are `.btn` components.

### Screen 3: Collections List

**Route**: `/collections`
**RTK Query**: `useGetCollectionsQuery()`

```
3-column card grid. Each card:
  - Title (body case: "research")
  - Item count ("38 items" — label)
  - 2×2 preview grid of first 4 items' art
  - Footer: PUBLIC/PRIVATE (caption/label) + date
  - "New collection" dashed card at the end
```

**Implementation notes**:
- Filter tabs: ALL / PRIVATE / PUBLIC — stored in local component state.
- Collection count in the MetaBar uses `.display`.
- Cards navigate to `/collections/:id` on click.

### Screen 4: Collection Detail

**Route**: `/collections/:id`
**RTK Query**: `useGetCollectionQuery(id)`

```
Header: COLLECTION · PRIVATE (label) + collection name (display) + description
Key-value grid: ITEMS / STARTED / UPDATED / URL
Rule (dashed)
MetaBar: count + ADD ITEM / SHARE buttons
ItemsGrid (same component as Library)
```

### Screen 5: Search

**Route**: `/search`
**RTK Query**: `useSearchItemsQuery(params)` — debounced

```
Search bar with ">" prompt and blinking cursor
Filter groups (3 columns):
  - TYPE: IMAGE / TEXT / FILE toggle tags
  - TAGS: first 14 unique tags as toggle tags
  - COLLECTION: first 6 collections as toggle tags
Results: ItemsGrid (same component)
```

**Implementation notes**:
- The search query is debounced (300ms) before hitting the API.
- Filters are local state (`Set<string>` for types, `Set<string>` for active tags, `string | null` for collection).
- The result count in the MetaBar uses `.display`.
- The blinking cursor is a CSS animation: `@keyframes blink { 50% { opacity: 0; } }`.

### Screen 6: Profile

**Route**: `/profile`
**RTK Query**: `useGetUserQuery()`

```
3-column header: Avatar (Art) | Name/handle/bio/buttons | Stats grid
Public collections grid (reuse CollectionsView cards)
Activity log (date | action | context — 3-column table)
```

### Screen 7: Upload Modal

**Trigger**: Click "+ ADD" in TopBar or "ADD FIRST ITEM" in EmptyState
**State**: 2-step wizard — Step 1 (drop/browse/paste URL), Step 2 (metadata)

```
Step 1: Dropzone + "OR PASTE URL" divider + URL input + SUPPORTED list
Step 2: Name input, Collection selector (tag buttons), Tags input,
        Notes textarea, "Make public" checkbox, BACK / SAVE buttons
```

**Implementation notes**:
- Modal scrim: `position: fixed; inset: 0; background: rgba(244,241,234,0.85); backdrop-filter: blur(2px);`
- Click scrim to dismiss. Click modal content to stop propagation.
- Step 2's title uses `.display`.
- On save, call `useCreateItemMutation()` then close the modal.
- After creation, RTK Query invalidates the `Item:LIST` tag, so the grid auto-updates.

### Screen 8: Empty State

**Trigger**: When no items exist in the database (or for demo via tweaks toggle)

```
ASCII art box ("EMPTY ARCHIVE")
Display text: "nothing here yet — just paper and a margin."
Body text with call-to-action
"+ ADD FIRST ITEM" button + "BROWSE EXAMPLES" ghost button
"OR HIT ⌘N TO CREATE" label
```

---

## 13. State Management Strategy

### What goes in Redux (RTK)

| Slice | Fields | Why |
|-------|--------|-----|
| `ui` | `density`, `cardLayout`, `sort`, `uploadModalOpen` | Cross-cutting UI preferences that multiple components read and write |
| `api` | (auto-managed by RTK Query) | Server cache — items, collections, user, search results |

### What stays in local component state

| Component | State | Why |
|-----------|-------|-----|
| `SearchView` | `query`, `activeTypes`, `activeTags`, `activeCollection` | Ephemeral filter state, not shared across routes |
| `CollectionsView` | `tab` (all/private/public) | View-local filter |
| `DetailView` | `zoom` | View-local zoom level |
| `UploadModal` | `step`, `name`, `tags`, `coll` | Form state, destroyed on close |
| `SortDropdown` | `open` | Toggle state |

### UI slice (`src/app/reducer.js`)

```javascript
import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    density: 'sparse',
    cardLayout: 'metadata',
    sort: 'date added',
    uploadModalOpen: false,
  },
  reducers: {
    setDensity(state, action) { state.density = action.payload; },
    setCardLayout(state, action) { state.cardLayout = action.payload; },
    setSort(state, action) { state.sort = action.payload; },
    openUploadModal(state) { state.uploadModalOpen = true; },
    closeUploadModal(state) { state.uploadModalOpen = false; },
  },
});

export const {
  setDensity, setCardLayout, setSort,
  openUploadModal, closeUploadModal,
} = uiSlice.actions;

export default uiSlice.reducer;
```

---

## 14. The Tweaks Panel

The prototype includes a floating `TweaksPanel` component that lets the designer
iterate on density, typography, card layout, and empty-state visibility. This
panel uses `window.postMessage` to communicate with a "host" (like a
deck-stage slide system).

**For the real build**: The Tweaks Panel should be removed from production.
Its functionality is replaced by:

- **Density** → persisted in the Redux `ui` slice + `localStorage`
- **Card layout** → persisted in the Redux `ui` slice + `localStorage`
- **Typography** → hard-coded to Berkeley Mono (the programme is binding)
- **Empty state** → naturally shown when the database has 0 items

If you want a developer-only settings panel for testing, build it as a separate
DevTools panel that only renders in development mode:

```jsx
{import.meta.env.DEV && <DevTweaksPanel />}
```

---

## 15. Decorative Layer (Margin Art)

The margin decorations are **not** optional. They are part of the design
programme. Every screen must render them.

### What the decorations are

The `MarginDecor` component renders the following elements at fixed positions
within the `.app` container (which has `position: relative`):

| Element | Position | Description |
|---------|----------|-------------|
| Crop marks | 4 corners | 14×14px L-shaped borders (CSS only, no SVG) |
| Binary string | top-right (14px, 130px from right) | `"1010   0101   1010"` — `.deco.mute` class |
| Dot blocks | top-right (12px, 14px from right) | 4 inline-block 7×7 squares |
| Tick column | left margin (120px from top) | Pipe/plus ASCII art |
| Halftone smudge | left margin (360px from top) | SVG with 60 random circles, `r ≤ 1.3` |
| Tag column | right margin (200px from top) | `/  A` / `/  X` etc. — `.deco.mute` |
| Dot matrix | bottom-right | SVG 6×8 grid of circles, `r = 1.3` |
| Code refs | bottom-right | `00_142` / `AA_09` etc. — `.deco.mute` |
| Arc | bottom-right | SVG path — quarter circle |
| L mark | bottom-center | `└` character |
| Dotted scatter | top-center | SVG with 80 random tiny circles |

### Implementation approach

Each decorative element is a simple JSX element with inline positioning styles.
The SVG-based elements use `Math.random()` to generate positions — this means
they will re-render with different positions on every mount. For production,
either:

1. **Pre-generate the random positions** and hard-code them (recommended), or
2. **Seed a PRNG** so the same positions appear every time.

The prototype's approach (calling `Math.random()` inside `Array.from().map()`)
is fine for a prototype but will cause unnecessary re-renders in React 18's
strict mode (components render twice in development).

---

## 16. Placeholder Art System

The 16 art components in `placeholders.jsx` serve as visual stand-ins for
item thumbnails when no real image is available. Each produces either an SVG
or a styled `<pre>` block that represents the item's content category.

### Art components

| Name | Type | Description |
|------|------|-------------|
| `mountains` | SVG | Wireframe ridge lines with dashed verticals |
| `quote` | HTML | Styled text: "The arrangement of complexity." |
| `diagram` | SVG | 4 rectangles connected by curves |
| `dotcircle` | SVG | Halftone sphere (radial gradient mask + dot pattern) |
| `aphorism` | HTML | "EVERY SYSTEM IS A MODEL OF A CHOICE." |
| `book` | HTML | Bordered card: PDP-11 handbook |
| `alphabet` | `<pre>` | Full alphanumeric grid |
| `flow` | SVG | INPUT → PROCESS → OUTPUT boxes with arrows |
| `frames` | SVG | Nested rectangles |
| `quote2` | HTML | "In the beginning, the interface was also the machine." |
| `network` | SVG | Force-directed graph with 12 nodes and 16 edges |
| `terminal` | `<pre>` | DOS directory listing |
| `crt` | SVG | CRT monitor outline with scan lines |
| `manuscript` | SVG | Page with horizontal text lines |
| `face` | `<pre>` | ASCII art face |
| `circuit` | SVG | Circuit board traces with component pads |

### Dispatch component

```jsx
// src/art/index.js
export default function Art({ name, scale = 1 }) {
  switch (name) {
    case 'mountains':  return <ArtMountains s={scale} />;
    case 'quote':      return <ArtQuote />;
    // ... all 16
    default:           return <ArtFrames s={scale} />;
  }
}
```

**In the real build**: These art components should be converted from the
prototype's `window.Art` global to proper ES module imports. Each one gets
its own file under `src/art/`.

---

## 17. Testing Strategy

### Unit tests (Vitest)

Test the RTK Query slice and UI slice in isolation:

```javascript
// src/app/reducer.test.js
import reducer, { setDensity } from './reducer';

test('setDensity updates density', () => {
  const state = reducer({ density: 'sparse' }, setDensity('dense'));
  expect(state.density).toBe('dense');
});
```

### Component tests (React Testing Library)

Test each screen component with mocked API responses:

```javascript
// src/features/items/GridView.test.jsx
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { store } from '../../app/store';
import GridView from './GridView';

// Mock the RTK Query hook
vi.mock('../../api/apiSlice', () => ({
  useGetItemsQuery: () => ({
    data: { items: mockItems },
    isLoading: false,
  }),
}));

test('renders item count', () => {
  render(
    <Provider store={store}>
      <GridView />
    </Provider>
  );
  expect(screen.getByText(/142 items/i)).toBeInTheDocument();
});
```

### Visual regression tests

Consider using Playwright screenshot comparison for the margin decorations
and overall page layouts. The print aesthetic means even small CSS regressions
are visible.

---

## 18. Build & Deployment

### Vite configuration (`vite.config.js`)

```javascript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:3001',  // backend in development
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
});
```

### Mock API server (development)

For development without a real backend, use MSW (Mock Service Worker) or a
simple Express server that serves the prototype's `data.js` as JSON:

```javascript
// server.js (simplified)
import express from 'express';
import data from './mock-data.json' assert { type: 'json' };

const app = express();
app.get('/api/items', (req, res) => res.json({ items: data.items }));
app.get('/api/items/:id', (req, res) => {
  const item = data.items.find(i => i.id === req.params.id);
  item ? res.json({ item }) : res.status(404).json({ error: 'Not found' });
});
app.get('/api/collections', (req, res) => res.json({ collections: data.collections }));
app.get('/api/collections/:id', (req, res) => {
  const coll = data.collections.find(c => c.id === req.params.id);
  const items = data.items.filter(i => i.coll === req.params.id);
  coll ? res.json({ collection: coll, items }) : res.status(404).json({ error: 'Not found' });
});
app.get('/api/search', (req, res) => {
  let results = data.items;
  if (req.query.q) results = results.filter(i =>
    i.name.includes(req.query.q) || i.tags.some(t => t.includes(req.query.q))
  );
  if (req.query.type) results = results.filter(i => i.type === req.query.type);
  res.json({ items: results, total: results.length });
});
app.get('/api/user', (req, res) => res.json({ user: data.user }));
app.listen(3001);
```

### Production build

```bash
npm run build    # Vite builds to dist/
npm run preview  # Preview production build locally
```

---

## 19. Implementation Order

Build in this order. Each step is testable on its own.

### Phase 1: Foundation (Day 1)

1. **Scaffold Vite + React project** — `npm create vite@latest app -- --template react`
2. **Install dependencies** — RTK, React Router, Vitest
3. **Set up Berkeley Mono** — Copy woff2 files, write `@font-face`, set `--family`
4. **Write programme.css** — CSS custom properties, role classes, body reset
5. **Write layout.css** — `.app`, `.page`, `.rule`, `.crop`
6. **Build Layout component** — TopBar shell + StatusBar + MarginDecor
7. **Verify**: You should see the chrome (header, footer, crop marks) with Berkeley Mono

### Phase 2: Reusable Components (Day 1–2)

8. **Button** — `.btn`, `.ghost`, `.icon-btn`
9. **Tag** — `.tag`, `.on`, `.dashed`
10. **Input** — `.input`
11. **Badge** — `.badge`
12. **MetaBar** — 3-column layout with count + sort + toggle
13. **SortDropdown** — Click-to-open dropdown
14. **ViewToggle** — Button group with `.on` state
15. **Rule** — Solid/dashed/dotted variants
16. **Verify**: MetaBar renders with mock sort options, ViewToggle works

### Phase 3: Data Layer (Day 2)

17. **Configure Redux store** — `store.js` with `apiSlice` middleware
18. **Write apiSlice** — All endpoints with `providesTags` / `invalidatesTags`
19. **Set up mock API server** — Express or MSW with prototype data
20. **Verify**: `useGetItemsQuery()` returns data in the browser console

### Phase 4: Core Screens (Day 2–3)

21. **ItemsGrid + ItemCard** — Sparse/dense/list layouts with card layout variants
22. **GridView (Library)** — MetaBar + ItemsGrid, sort client-side
23. **Art components** — Port all 16 placeholders.jsx components
24. **DetailView** — Two-column layout, zoom, info panel
25. **Verify**: Library grid and detail view render with real API data

### Phase 5: Collections & Search (Day 3–4)

26. **CollectionsView** — Card grid with ALL/PRIVATE/PUBLIC tabs
27. **CollectionDetail** — Header + ItemsGrid
28. **SearchView** — Search bar, filter groups, debounced API query
29. **ProfileView** — Avatar, stats, public collections, activity log
30. **Verify**: All 6 routes render correctly with real data

### Phase 6: Mutation Flows (Day 4)

31. **UploadModal** — 2-step wizard, `useCreateItemMutation()`
32. **Item edit** — Inline edit or modal for item metadata
33. **Collection create** — New collection dashed card → modal
34. **Delete** — Confirm dialog → `useDeleteItemMutation()`
35. **Verify**: Create/edit/delete flows work, cache invalidation refreshes UI

### Phase 7: Polish (Day 4–5)

36. **MarginDecor** — Port all decorative elements from prototype
37. **Paper grain** — `body::before` halftone effect
38. **Empty state** — ASCII art + CTA
39. **Loading states** — Skeleton placeholders while API responds
40. **Error states** — Error messages for failed API calls
41. **Responsive** — Test at various widths (the prototype is desktop-only; consider tablet)
42. **Persist UI prefs** — `localStorage` for density, cardLayout, sort

### Phase 8: Testing & Ship (Day 5)

43. **Unit tests** — UI slice, RTK Query hooks
44. **Component tests** — Key screens with mocked API
45. **E2E test** — Full flow: browse → search → open item → edit → verify
46. **Build & deploy** — `npm run build`, serve static files

---

## Appendix: File Map

### Prototype files (reference — do not modify)

```
original-design/
├── index.html            # V1 entry
├── Library v2.html       # V2 entry (target)
├── app.jsx               # V1 root component
├── app-v2.jsx            # V2 root component (target)
├── chrome.jsx            # V1 chrome
├── chrome-v2.jsx         # V2 chrome (target)
├── views.jsx             # V1 views
├── views-v2.jsx          # V2 views (target)
├── placeholders.jsx      # 16 art components
├── tweaks-panel.jsx      # Prototype iteration panel
├── data.js               # Mock data (API shape target)
├── styles.css            # V1 CSS
├── styles-v2.css         # V2 CSS (target — programme-strict)
└── uploads/              # Reference screenshots
```

### Font files

```
/home/manuel/code/wesen/fonts/2605182V8RZQQYM2/TX-02-PXVK22M6/
├── BerkeleyMono-Regular.woff2
├── BerkeleyMono-Bold.woff2
├── BerkeleyMono-Oblique.woff2
└── BerkeleyMono-Bold-Oblique.woff2
```

### Real build files (to create)

```
app/
├── index.html
├── vite.config.js
├── package.json
├── public/fonts/          ← Berkeley Mono woff2 copies
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── app/
│   │   ├── store.js
│   │   └── reducer.js
│   ├── api/
│   │   ├── apiSlice.js
│   │   └── mockHandler.js
│   ├── routes/           ← 6 route components
│   ├── features/         ← domain components (items, collections, search, profile, upload)
│   ├── components/       ← shared UI components
│   ├── art/              ← 16 art components + dispatch
│   └── styles/           ← CSS files (programme, layout, components, screens)
└── server.js             ← Mock API server for development
```

---

*End of implementation guide. Read this once, then start with Phase 1, Step 1.
When in doubt about a visual detail, open `original-design/Library v2.html` in
a browser and compare. The prototype is the spec.*
