# Design System & UI Specification: Acoustic Environments (`DESIGN.md`)

Engineering-ready design tokens, typography, UI primitives (`DS1`), composite components (`DS2`), and screen-by-screen UX blueprints.

---

## 1. Visual Philosophy & UX Principles

- **Theme Name:** "Sonoran Obsidian"
- **Core Concept:** Dark-mode-only architectural minimalism (`#09090B` canvas, `#111113` surfaces, `1px` hairline structural grids, and `#D4845A` bronze-copper accents). Paired with twilight architectural photography of Scottsdale and Glendale **Home** and **Office** spaces.
- **Design & Anti-Verbosity Rules:**
  1. Architectural Hairline Grids replace generic rounded card boxes with `1px` hairline grids (`gap: 1px`).
  2. Plain Register strips redundant intro paragraphs, italic serif cliches, and marketing buzzwords.
  3. Inline SVG icons (`14px` to `16px`) pair with status colors and text labels under WCAG 1.4.1.
  4. Touch targets on buttons, tabs, chips, and `<summary>` disclosures stay at least `44px` tall.

---

## 2. Design Tokens & Primitives

### 2.1 Dark-Only Color System

| Token | Value | Role / Usage |
| :--- | :--- | :--- |
| `--bg-canvas` | `#09090B` | Main page background |
| `--bg-surface` | `#111113` | Hairline grid cells, composer panels, and `<dialog>` surfaces |
| `--bg-surface-alt` | `#18181B` | Secondary panels, table headers, draft preview container |
| `--bg-surface-glass` | `rgba(9, 9, 11, 0.84)` | Sticky `.app-header` backdrop blur surface |
| `--bg-studio` | `#050506` | Storyboard-only `.studio-bar` control deck |
| `--text-primary` | `#F4F4F5` | Headlines, titles, high-contrast copy |
| `--text-secondary` | `#A1A1AA` | Descriptions, table cells, secondary copy |
| `--text-muted` | `#71717A` | Eyebrows, metadata, placeholders |
| `--accent-primary` | `#D4845A` | Warm Bronze-Copper — primary CTAs, active tab underline, highlights |
| `--accent-primary-hover` | `#E0966F` | Hover/pressed state for primary actions |
| `--accent-primary-soft` | `rgba(212, 132, 90, 0.14)` | Tinted chip fills and **Home** tags |
| `--accent-secondary` | `#7FA89B` | Muted Sage — **Office** segment tags |
| `--accent-secondary-soft` | `rgba(127, 168, 155, 0.14)` | Tinted fill for **Office** tags |
| `--status-ok` | `#4ADE80` | Valid / ready / copied state ink |
| `--status-ok-soft` | `rgba(74, 222, 128, 0.12)` | Valid / copied status fill |
| `--status-warn` | `#FBBF24` | URI truncation / missing selection notice ink |
| `--status-warn-soft` | `rgba(251, 191, 36, 0.12)` | Warning banner fill |
| `--status-danger` | `#F87171` | Required field validation error ink |
| `--status-danger-soft` | `rgba(248, 113, 113, 0.12)` | Validation error fill |
| `--border-hairline` | `rgba(255, 255, 255, 0.08)` | 1px architectural grid lines and dividers |
| `--border-strong` | `rgba(255, 255, 255, 0.18)` | Input borders, interactive outlines, focus rings |
| `--scrim-hero` | `linear-gradient(180deg, rgba(9, 9, 11, 0.08) 0%, rgba(9, 9, 11, 0.34) 48%, rgba(9, 9, 11, 0.88) 100%)` | Photographic hero contrast scrim |
| `--scrim-card` | `linear-gradient(180deg, rgba(9, 9, 11, 0.02) 0%, rgba(9, 9, 11, 0.25) 45%, rgba(9, 9, 11, 0.82) 100%)` | Photo card overlay scrim |
| `--shadow-card` | `0 12px 32px rgba(0, 0, 0, 0.45)` | Modal and frame depth |

### 2.2 Domain-Specific Semantic Tokens

| Segment / Cue | Fill | Ink | Border | Non-Color SVG Cue |
| :--- | :--- | :--- | :--- | :--- |
| **Home** Tag | `--accent-primary-soft` | `--accent-primary` | `rgba(212, 132, 90, 0.32)` | Home outline icon + `Home` |
| **Office** Tag | `--accent-secondary-soft` | `--accent-secondary` | `rgba(127, 168, 155, 0.32)` | Building/briefcase icon + `Office` |
| **Home & Office** Corridor Tag | `--bg-surface-alt` | `--text-primary` | `--border-strong` | Grid dot + `Home & Office` |
| **Ready / Copied** Cue | `--status-ok-soft` | `--status-ok` | `--status-ok` | Check circle SVG + `Ready` / `Copied` |
| **URI Limit Warning** Cue | `--status-warn-soft` | `--status-warn` | `--status-warn` | Alert triangle SVG + `Note trimmed for mailto` |
| **Validation Error** Cue | `--status-danger-soft` | `--status-danger` | `--status-danger` | Alert circle SVG + `Required` |

### 2.3 Typography System

- **Display Font (`--font-display`):** `'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif` (geometric grotesk, tight tracking `-0.035em`, weight `500–600`)
- **UI & Body Sans (`--font-sans`):** `'Inter', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`
- **Technical / Spec Mono (`--font-mono`):** `'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace`
- **Tabular Rule:** `.tabular { font-variant-numeric: lining-nums tabular-nums; }` on counters, step numbers, and metrics.

| Scale Token | Font Family | Size (Mobile / Desktop) | Weight | Tracking / Leading | Example |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `Type / Hero` | `--font-display` | `clamp(1.75rem, 6vw, 2.25rem)` / `3.25rem` | `500` | `-0.035em` / `1.06` | `Low-voltage and acoustics for Scottsdale and Glendale.` |
| `Type / H2` | `--font-display` | `1.5rem` / `2.1rem` | `500` | `-0.025em` / `1.14` | `Scottsdale & East Valley` |
| `Type / Cell Title` | `--font-sans` | `1.02rem` / `1.06rem` | `600` | `-0.015em` / `1.3` | `Whole-Home Wi-Fi & Desert-Wall Networking` |
| `Type / Body` | `--font-sans` | `0.94rem` / `0.96rem` | `400` | `0` / `1.55` | `Hardwired APs fed by concealed Cat6A.` |
| `Type / Eyebrow` | `--font-mono` | `0.72rem` | `500` | `0.08em` uppercase / `1.2` | `REGION / #region-scottsdale` |
| `Type / Spec` | `--font-mono` | `0.78rem` | `500` | `0` / `1.4` | `info@acousticenvironments.com · 412 / 1,500` |

### 2.4 Spacing & Radii

- **Base Grid:** `4px` (`4`, `8`, `12`, `16`, `24`, `32`, `48`).
- **Radii:** `--radius-sm: 4px`, `--radius-md: 8px`, `--radius-lg: 12px`, `--radius-pill: 999px`.

---

## 3. Core UI Primitives (`DS1`) & Composite Components (`DS2`)

### 3.1 Atomic Primitives (`DS1`)
1. **`EyebrowLabel`**: Monospace uppercase section identifier (`--text-muted` or `--accent-primary`).
2. **`DisplayHeadline`**: `--font-display` grotesk heading with tight `-0.035em` tracking.
3. **`HairlineDivider`**: `1px solid var(--border-hairline)` structural rule.
4. **`CorridorBadge`**: Pill displaying `Home & Office` coverage on regional cards.
5. **`SpaceSegmentPill`**: SVG-paired tag distinguishing `Home` (`--accent-primary`) from `Office` (`--accent-secondary`).
6. **`StatusCueBadge`**: WCAG 1.4.1 inline SVG + text badge for `READY`, `COPIED_TO_CLIPBOARD`, `VALIDATION_ERROR`, and `1,500`-char URI limit alerts.
7. **`SpecMetricTile`**: Hairline cell with monospace tabular index (`01`–`04`) and crisp label.
8. **`EmailAddressChip`**: Monospace pill displaying `info@acousticenvironments.com` with mail SVG icon (`min-height: 44px`).

### 3.2 Interactive Controls & Composite Components (`DS2`)
- **Button Hierarchy:** `.btn-primary` (`--accent-primary`, `#09090B` dark ink for crisp contrast), `.btn-secondary` (`--bg-surface-alt`, `--border-strong`), `.btn-action` (borderless or subtle hairline action link `44px+`), `.btn-sm`, `[disabled]`.
- **Selection Chips:** `44px+` touch pills for Space (`Home` / `Office`), Corridor, and Service Focus toggles.
- **Architectural Hairline Grid (`ServiceCell` & `NeighborhoodCell`):** `display: grid; gap: 1px; background: var(--border-hairline); border: 1px solid var(--border-hairline)` housing flat `--bg-surface` cells with clean spacing and zero noisy card drop-shadows.
- **Editorial Media Banner / Card:** Responsive `16:9` architectural photography (`assets/images/*.jpg`) with `--scrim-hero` or `--scrim-card` overlay.
- **`DifferentiatorMatrix`**: Accessible scrollable comparison table (`tabindex="0" role="region"`).
- **`ScopeComposerPanel`**: Live split panel (Left: inputs; Right: dynamic scenario/space photo preview + live `info@acousticenvironments.com` draft, `tabular` char counter, `mailto:` + Copy actions).
- **`FaqDisclosureList`**: Multi-open `<details>` disclosures (`48px+` summary height).
- **Native Overlays:** `<dialog closedby="any">` Manual Copy Fallback + live `<div class="toast" role="status" aria-live="polite">`.

---

## 4. View-by-View UI/UX Blueprints

- **Global App Shell:** Single-row sticky `.app-header` (`<= 56px` height on mobile) with geometric acoustic-wave SVG mark + `Acoustic Environments` + `Email Us` CTA, and scrollable `role="tablist"` (`Overview`, `Home`, `Office`, `Service Areas`, `Inquire`) with `2px solid var(--accent-primary)` active underline.
- **`P1 · Overview` (`index.html`):** Full-bleed dark photo hero (`hero-desert-architecture.jpg`), 2-column photo split (`type-home.jpg` and `type-office.jpg`), 4-column hairline discipline grid, 2-column craft feature (`craft-rack-cabling.jpg`), and comparison table.
- **`P2 · Home` (`home.html`):** Wide twilight residential banner (`type-home.jpg`), desert-construction factual note, and 2-column hairline grid of 6 **Home** services.
- **`P3 · Office` (`office.html`):** Wide conference-suite banner (`type-office.jpg`), single-partner suite note, and 2-column hairline grid of 6 **Office** services.
- **`P4 · Service Areas` (`service-areas.html`):** Jump-pills (`#region-scottsdale`, `#region-glendale`, `FAQ`), regional photo banners (`scenario-scottsdale-home.jpg` and `scenario-glendale-office.jpg`), hairline neighborhood grids (`6` Scottsdale and `5` Glendale), and multi-open `<details>` FAQ.
- **`P5 · Inquiry & Scope Composer` (`#inquire`):** Split **Scope Brief** inputs + dynamic visual preview card + live `mailto:info@acousticenvironments.com` draft, `1,500`-char guard, and `<dialog closedby="any">` fallback.
- **`DS1`, `DS2`, `DS3` (Storyboard Only):** Live dark-only tokens/primitives (`DS1`), interactive controls & photo card specimens (`DS2`), and searchable 15-term Glossary (`DS3`).

---

## 5. Implementation Notes

1. **Dark-Only Color Scheme:** `<html lang="en" data-theme="dark">` and `<meta name="color-scheme" content="dark">` with zero theme-toggle JS overhead.
2. **Native `<dialog closedby="any">` + Safari Fallback:** Click outside `dialog.getBoundingClientRect()` closes the dialog.
3. **Target Production Directory Tree:**
   ```text
   /
   ├── index.html          (P1)
   ├── home.html           (P2)
   ├── office.html         (P3)
   ├── service-areas.html  (P4 + #region-scottsdale + #region-glendale)
   └── assets/
       ├── styles.css      (Dark-only tokens + hairline grid + editorial media styles)
       ├── app.js          (Pure domain engine + Scope Composer + FAQ/anchor logic)
       └── images/         (6 Nano Banana architectural .jpg photographs)
   ```
