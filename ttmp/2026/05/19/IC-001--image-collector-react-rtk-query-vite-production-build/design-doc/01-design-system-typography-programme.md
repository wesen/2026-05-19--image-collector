---
title: "Design System & Typography Programme"
doc-type: design-doc
ticket: IC-001
status: active
topics: [frontend, design, react]
owners: []
created: 2026-05-19
---

# Design System & Typography Programme

## Executive Summary

The Image Collector uses a strict typographic programme — **Programme № 1** —
that governs every piece of text in the application. There is exactly one
font family (Berkeley Mono), one weight (regular/400), two sizes (13px and
28px), and four compositional roles. The visual language is monochrome,
print-inspired, with decorative margin artifacts (crop marks, halftone dots,
binary strings) that evoke technical manuals and plotter printouts.

## Problem Statement

The original prototype had three font families (IBM Plex Mono, Courier Prime,
VT323) and multiple font sizes, which diluted the print aesthetic. The v2
prototype tightened this into a binding programme, but it still relied on
Google Fonts. The real build must self-host Berkeley Mono and enforce the
programme at the CSS component level.

## Design Decisions

### Decision 1: Berkeley Mono as sole typeface

**Rationale**: Berkeley Mono is a licensed monospace typeface with excellent
readability at small sizes and a distinctive character that matches the
print/terminal aesthetic. Self-hosting eliminates the Google Fonts dependency
and the privacy concerns of third-party font CDNs.

**Alternatives considered**:
- IBM Plex Mono (Google Fonts): Good fallback, but requires CDN dependency
- JetBrains Mono: Too rounded, doesn't match the print aesthetic
- System monospace: Different per OS, inconsistent experience

### Decision 2: Two sizes only (13px / 28px)

**Rationale**: The programme enforces visual hierarchy through composition
(color, case, tracking) rather than size variation. This creates a disciplined,
mechanical feel that matches the print aesthetic. Every element either reads as
"body text" or "display moment."

### Decision 3: Four typographic roles

| Role | Size | Color | Case | Tracking | When to use |
|------|------|-------|------|----------|-------------|
| `.body` | 13px | #111111 | as-typed | 0 | Filenames, descriptions, note content |
| `.label` | 13px | #8a8a85 | UPPER | 0.06em | Section heads, field labels, secondary metadata |
| `.caption` | 13px | #111111 | UPPER | 0.06em | Key metadata that must stand out from labels |
| `.display` | 28px | #111111 | as-typed | -0.005em | One per page: item count, item name, modal title |

**Rationale**: Labels and captions share the same size and tracking but differ
in color. This lets metadata rows use labels for keys and captions for values,
creating a subtle hierarchy without size variation.

### Decision 4: Monochrome palette with paper texture

| Token | Value | Usage |
|-------|-------|-------|
| `--paper` | `#f4f1ea` | Background — warm off-white, like aged paper |
| `--ink` | `#111111` | Primary text, borders, rules |
| `--mute` | `#8a8a85` | Secondary text, labels, decorative elements |
| `--hover` | `#00000010` | Hover state background |

**Rationale**: The warm paper color (`#f4f1ea`) is intentional — it's not pure
white. It reads as physical paper, which reinforces the print metaphor.

### Decision 5: Spacing unit system

All spacing is multiples of `8px`:

```
--u:  8px
--u2: 16px
--u3: 24px
--u4: 32px
--u6: 48px
--u8: 64px
```

**Rationale**: 8px base unit creates a consistent rhythm. The naming convention
(`--u`, `--u2`, etc.) makes the mathematical relationship obvious and prevents
arbitrary spacing values.

### Decision 6: Decorative margin elements

The margin decorations (crop marks, binary strings, halftone SVGs, tick marks)
are **not** ornamental — they are part of the design programme and must be
present on every screen. They reference print production artifacts:
registration marks, measurement ticks, barcode fragments, and halftone screens.

## Implementation Plan

1. Port `styles-v2.css` custom properties verbatim to `programme.css`
2. Replace `--family` value with Berkeley Mono font stack
3. Add `@font-face` declarations in `fonts.css`
4. Implement `.body`, `.label`, `.caption`, `.display` as global utility
   classes available to all components
5. Add ESLint rule (optional) to flag `font-size` declarations outside of
   `programme.css`

## Alternatives Considered

- **CSS-in-JS (styled-components)**: Rejected — the design system is already
  expressed as CSS custom properties, and CSS Modules provide scoping without
  runtime overhead.
- **Tailwind CSS**: Rejected — the programme is too opinionated for utility
  classes to add value. Custom classes are clearer and enforce the rules.
- **Design tokens (Style Dictionary)**: Overkill for this scale. CSS custom
  properties are sufficient.
