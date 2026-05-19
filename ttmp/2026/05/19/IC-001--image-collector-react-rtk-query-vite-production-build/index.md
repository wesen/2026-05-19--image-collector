---
Title: 'Image Collector: React/RTK-Query/Vite Production Build'
Ticket: IC-001
Status: active
Topics:
    - frontend
    - react
    - rtk-query
    - design
    - api
DocType: index
Intent: long-term
Owners: []
RelatedFiles:
    - Path: ../../../../../../fonts/2605182V8RZQQYM2/TX-02-PXVK22M6/BerkeleyMono-Bold.woff2
      Note: Berkeley Mono Bold font file for self-hosting
    - Path: ../../../../../../fonts/2605182V8RZQQYM2/TX-02-PXVK22M6/BerkeleyMono-Regular.woff2
      Note: Berkeley Mono Regular font file for self-hosting
    - Path: b
      Note: 28px) and 4 typographic roles
    - Path: original-design/app-v2.jsx
      Note: V2 programme-strict app — drops typography tweak
    - Path: original-design/app.jsx
      Note: Root app component with routing
    - Path: original-design/data.js
      Note: Mock data model — 142 items
    - Path: original-design/styles-v2.css
      Note: V2 programme-strict CSS with only 2 sizes (a=13px
    - Path: original-design/styles.css
      Note: Full CSS design system — monospace
    - Path: original-design/views-v2.jsx
      Note: 'V2 views with programme-strict typography (4 roles: body/label/caption/display)'
    - Path: original-design/views.jsx
      Note: All 8 screen views (grid
ExternalSources: []
Summary: "Build a production React/RTK Query/Vite version of the Image Collector mock prototype, using Berkeley Mono as the sole typeface, following the v2 programme-strict design system (1 family, 2 sizes, 4 roles)."
LastUpdated: 2026-05-19T06:15:12.943144088-04:00
WhatFor: ""
WhenToUse: ""
---










# Image Collector: React/RTK-Query/Vite Production Build

## Overview

Build a real version of the mock Image Collector (in `original-design/`) using React 18, RTK Query, and Vite. The target design is the v2 prototype (programme-strict: Berkeley Mono, 2 sizes, 4 typographic roles, print-inspired monochrome aesthetic). The implementation guide provides a complete intern-ready spec covering architecture, API design, component inventory, screen-by-screen wireframes, and an 8-phase build plan.

### Documents

| Document | Type | Description |
|----------|------|-------------|
| [Implementation Guide](./implementation-guide/01-implementation-guide-image-collector.md) | implementation-guide | 50KB intern-ready guide: 20 sections, architecture, API, components, screens, build plan |
| [Design System & Typography Programme](./design-doc/01-design-system-typography-programme.md) | design-doc | Programme № 1 rationale, decisions, alternatives |
| [Diary](./diary/01-diary.md) | diary | Chronological investigation and authoring log |

### Key Design Decisions

- **Berkeley Mono** as sole typeface (self-hosted woff2)
- **2 sizes only** (13px / 28px) with 4 compositional roles
- **RTK Query** for all data fetching with tag-based cache invalidation
- **CSS custom properties** for design tokens (not Tailwind, not CSS-in-JS)
- **React Router v7** for navigation (replaces prototype's manual `setRoute` state)

## Key Links

- **Related Files**: See frontmatter RelatedFiles field
- **External Sources**: See frontmatter ExternalSources field

## Status

Current status: **active**

## Topics

- frontend
- react
- rtk-query
- design
- api

## Tasks

See [tasks.md](./tasks.md) for the current task list.

## Changelog

See [changelog.md](./changelog.md) for recent changes and decisions.

## Structure

- design/ - Architecture and design documents
- reference/ - Prompt packs, API contracts, context summaries
- playbooks/ - Command sequences and test procedures
- scripts/ - Temporary code and tooling
- various/ - Working notes and research
- archive/ - Deprecated or reference-only artifacts
