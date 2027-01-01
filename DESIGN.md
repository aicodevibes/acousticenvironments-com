# Design System & UI Specification — Acoustic Environments (`DESIGN.md`)

Engineering-ready design tokens, typography, UI primitives (`DS1`), composite components (`DS2`), and screen-by-screen UX blueprints.

---

## 1. Visual Philosophy & UX Principles

- **Theme Name:** **"Desert Architectural Precision"**
- **Core Concept:** Inspired by `pse-av.com`'s editorial clarity and adapted for Scottsdale and Glendale, pairing warm Sonoran limestone surfaces (**Light mode default**) and a deep charcoal-slate **Dark mode** toggle with **Sonoran Copper** (`#A64B2A` light / `#D97B56` dark — echoing Cat6A copper conductors and desert warmth) and **Desert Sage** secondary accents.
- **Design & Anti-Verbosity Rules:**
  1. **Strict Anti-Verbosity:** Omit redundant explanatory paragraphs under self-evident headings; let structured labels, neighborhood tags, and clear CTAs speak.
  2. **Factual Callouts Only:** Secondary copy explains real Arizona constraints (stucco/CMU Wi-Fi attenuation, summer rack cooling, labeled handoffs)—never generic marketing fluff.
  3. **Non-Color-Only Status (WCAG 1.4.1):** Every status pill, validation error, or limit warning pairs color with an explicit icon/symbol (`✓`, `⚠`, `•`) and text label.
  4. **Touch Ergonomics:** Every primary button, nav tab, chip selector, and FAQ summary meets a **`44px` minimum height/tap target** on mobile (`360px–402px`).

---

## 2. Design Tokens & Primitives

### 2.1 Dual-Mode Color System (Light Default / Dark Mode)

| Token | Light (Default) | Dark | Role / Usage |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#F7F5F0` | `#141413` | Main page background (warm limestone / obsidian slate) |
| `--bg-surface` | `#FFFFFF` | `#1D1C1A` | Primary card, composer panel, and dialog surface |
| `--bg-surface-alt` | `#EFECE5` | `#262421` | Secondary panels, table headers, subtle containers |
| `--bg-surface-glass` | `rgba(247, 245, 240, 0.88)` | `rgba(20, 20, 19, 0.88)` | Sticky `.app-header` backdrop blur surface |
| `--bg-studio` | `#171614` | `#0D0D0C` | Storyboard-only `.studio-bar` control deck |
| `--text-primary` | `#1A1917` | `#F3EFE8` | Headlines, body titles, high-contrast copy |
| `--text-secondary` | `#4A4741` | `#C7C0B5` | Card descriptions, table cells, secondary copy |
| `--text-muted` | `#69645B` | `#9A9387` | Eyebrows, metadata, placeholders (`>= 4.5:1` on canvas/surface) |
| `--accent-primary` | `#A64B2A` | `#D97B56` | Sonoran Copper — primary CTAs, active tab underline, key highlights |
| `--accent-primary-hover` | `#8C3D20` | `#E5906E` | Hover/pressed state for primary actions |
| `--accent-primary-soft` | `rgba(166, 75, 42, 0.10)` | `rgba(217, 123, 86, 0.16)` | Tinted chip backgrounds and selected states |
| `--accent-secondary` | `#2F5249` | `#75A89A` | Desert Sage — **Light Office** & architectural badges |
| `--accent-secondary-soft` | `rgba(47, 82, 73, 0.10)` | `rgba(117, 168, 154, 0.16)` | Tinted badge background for **Light Office** / regional tags |
| `--status-ok` | `#1F6B48` | `#5EC290` | Valid / copied / ready state ink |
| `--status-ok-soft` | `rgba(31, 107, 72, 0.12)` | `rgba(94, 194, 144, 0.16)` | Valid / copied pill fill |
| `--status-warn` | `#9A5B13` | `#E5A94C` | URI truncation / character limit warning ink |
| `--status-warn-soft` | `rgba(154, 91, 19, 0.12)` | `rgba(229, 169, 76, 0.16)` | Warning banner fill |
| `--status-danger` | `#B42318` | `#F07167` | Required field validation error ink |
| `--status-danger-soft` | `rgba(180, 35, 24, 0.10)` | `rgba(240, 113, 103, 0.16)` | Error banner fill |
| `--border-hairline` | `#DDD7CC` | `#2F2D29` | 1px architectural grid dividers and card borders |
| `--border-strong` | `#BFB7A9` | `#46433D` | Hover borders, input outlines, focus contrast |
| `--hero-gradient` | `linear-gradient(135deg, rgba(166, 75, 42, 0.08) 0%, rgba(47, 82, 73, 0.06) 100%)` | `linear-gradient(135deg, rgba(217, 123, 86, 0.12) 0%, rgba(117, 168, 154, 0.08) 100%)` | Subtle regional hero wash |
| `--shadow-card` | `0 1px 2px rgba(26, 25, 23, 0.05), 0 8px 24px rgba(26, 25, 23, 0.04)` | `0 2px 6px rgba(0, 0, 0, 0.35), 0 12px 28px rgba(0, 0, 0, 0.25)` | Restrained architectural elevation |

### 2.2 Domain-Specific Semantic Tokens

| Segment / Cue | Fill | Ink | Border | Non-Color Shape/Prefix |
| :--- | :--- | :--- | :--- | :--- |
| **Home** Badge | `--accent-primary-soft` | `--accent-primary` | `--accent-primary` (30% alpha) | `◆ Home` |
| **Light Office** Badge | `--accent-secondary-soft` | `--accent-secondary` | `--accent-secondary` (30% alpha) | `■ Light Office` |
| **Home & Light Office** Corridor Badge | `--bg-surface-alt` | `--text-primary` | `--border-strong` | `◆■ Home & Light Office` |
| **Ready / Copied** Cue | `--status-ok-soft` | `--status-ok` | `--status-ok` | `✓ Ready` / `✓ Copied` |
| **URI Limit Warning** Cue | `--status-warn-soft` | `--status-warn` | `--status-warn` | `⚠ Trimmed for email link` |
| **Validation Error** Cue | `--status-danger-soft` | `--status-danger` | `--status-danger` | `⚠ Required` |

### 2.3 Typography System

- **Display Font (`--font-display`):** `'Instrument Serif', Georgia, 'Times New Roman', serif`
- **UI & Body Sans (`--font-sans`):** `'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`
- **Technical / Spec Mono (`--font-mono`):** `'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace`
- **Tabular Rule:** `.tabular { font-variant-numeric: lining-nums tabular-nums; }` applied to character counters, step numbers, metrics, and matrix cells.

| Scale Token | Font Family | Size (Mobile / Desktop) | Weight | Tracking / Leading | Example |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `Type / Hero` | `--font-display` | `2.25rem` / `3.5rem` | `400` | `-0.02em` / `1.06` | *Quiet, Reliable Spaces Across Scottsdale & Glendale* |
| `Type / H2` | `--font-display` | `1.75rem` / `2.35rem` | `400` | `-0.015em` / `1.12` | *Scottsdale & East Valley* |
| `Type / Card Title` | `--font-sans` | `1.0625rem` / `1.125rem` | `600` | `-0.01em` / `1.3` | *Whole-Home Wi-Fi & Desert-Wall Networking* |
| `Type / Body` | `--font-sans` | `0.95rem` / `1rem` | `400` | `0` / `1.55` | *Hardwired Cat6A backhauls and ceiling APs.* |
| `Type / Eyebrow` | `--font-mono` | `0.72rem` | `500` | `0.10em` uppercase / `1.2` | `REGION · SCOTTSDALE & EAST VALLEY` |
| `Type / Spec` | `--font-mono` | `0.8125rem` | `500` | `0` / `1.4` | `info@acousticenvironments.com · 412 / 1,500` |

### 2.4 Spacing, Radii & Elevation

- **Base Grid:** `4px` (`4`, `8`, `12`, `16`, `24`, `32`, `48`, `64`).
- **Radii:** `--radius-sm: 4px` (spec tags, inputs), `--radius-md: 10px` (service & neighborhood cards), `--radius-lg: 14px` (hero/composer containers), `--radius-pill: 999px` (jump-pills, status badges, segmented chips).

---

## 3. Core UI Primitives (`DS1`) & Composite Components (`DS2`)

### 3.1 Atomic Primitives (`DS1`)
1. **`EyebrowLabel`**: Monospace uppercase label (`--text-muted` or `--accent-primary`) marking section/corridor identity (`SCOTTSDALE · #region-scottsdale`).
2. **`DisplayHeadline`**: `--font-display` headline with crisp `1.06–1.12` line-height and italicized copper emphasis word.
3. **`HairlineDivider`**: `1px solid var(--border-hairline)` structural rule separating architectural bands.
4. **`CorridorBadge`**: Pill displaying `◆■ Home & Light Office` or regional dispatch label (`--bg-surface-alt`, `--border-strong`).
5. **`SpaceSegmentPill`**: Non-color-only segment tag distinguishing `◆ Home` (`--accent-primary`) vs. `■ Light Office` (`--accent-secondary`).
6. **`StatusCueBadge`**: WCAG 1.4.1 pill (`✓`, `⚠`) for `READY`, `COPIED_TO_CLIPBOARD`, `VALIDATION_ERROR`, and `1,500`-char URI truncation notices.
7. **`SpecMetricTile`**: Monospace tabular stat block (`01 / 02 / 03` process steps or `12 Services · 2 Corridors`).
8. **`EmailAddressChip`**: Monospace pill displaying `info@acousticenvironments.com` with direct `mailto:` or copy action (`min-height: 44px`).

### 3.2 Interactive Controls & Composite Components (`DS2`)
- **Button Hierarchy:**
  - `.btn-primary` (Sonoran Copper fill, white ink, `min-height: 44px`) — *Open Pre-Filled Email*, *Start Scope Brief*
  - `.btn-secondary` (`--bg-surface` fill, `--border-strong` border, `--text-primary` ink, `min-height: 44px`) — *Copy Ready-to-Send Email*
  - `.btn-action` (Desert Sage or subtle copper outline link-button, `min-height: 44px`) — *Pre-fill Inquiry →*
  - `.btn-sm` (`min-height: 36px` only for secondary inline studio/utility pills; all main-page touch actions stay `>= 44px`)
  - `[disabled]` (`opacity: 0.48`, `cursor: not-allowed`)
- **Selection Chips & Segmented Controls:** `role="radiogroup"` for Space (`Home` / `Light Office`) and Corridor (`Scottsdale & East Valley` / `Glendale & West Valley` / `Other Phoenix Metro`), plus multi-select service checkboxes styled as `44px+` touch chips.
- **`ServiceCard`**: Eyebrow + `SpaceSegmentPill` + title + 1-sentence factual scope + spec tag (`Cat6A`, `Zoom/Teams`, etc.) + *"Pre-fill Inquiry →"* button.
- **`NeighborhoodCard`**: Regional card (`#region-scottsdale` / `#region-glendale` sub-items) with neighborhood title, local communities list, `CorridorBadge` (`◆■ Home & Light Office`), and *"Inquire in <Neighborhood> →"* action.
- **`DifferentiatorMatrix`**: Accessible scrollable table (`tabindex="0" role="region"`) comparing *Luxury Estate Showrooms*, *Industrial Cablers*, and *Acoustic Environments*.
- **`ScopeComposerPanel`**: Live split panel (Left: Space, Corridor, Neighborhood, Services, Note; Right: Real-time `info@acousticenvironments.com` Subject/Body preview, `tabular` char counter, validation cues, `mailto:` + Copy buttons).
- **`FaqDisclosureList`**: Multi-open `<details>` / `<summary>` (`min-height: 48px`) with animated `+ / −` indicator.
- **Native Overlays:** `<dialog closedby="any">` for Manual Copy Fallback (with Safari backdrop rect click fallback) and live `<div class="toast" role="status" aria-live="polite">`.

---

## 4. View-by-View UI/UX Blueprints

- **Global App Shell:**
  - Single-row sticky `.app-header` (`height <= 56px` on mobile, zero text wrap or clipping at `360px–402px`): geometric SVG brand mark + concise brand wordmark on left, compact `Email` pill CTA (`info@acousticenvironments.com`) on right.
  - Directly beneath: horizontally scrollable `role="tablist"` (`Overview`, `Home`, `Light Office`, `Service Areas`, `Inquire`) with `3px solid var(--accent-primary)` bottom underline on `aria-selected="true"`.

- **`P1 · Overview` (`index.html`):**
  - Hero band (`--hero-gradient`) with DisplayHeadline, Scottsdale ↔ Glendale positioning subtitle, and dual CTAs (*Explore Service Areas* + *Email `info@acousticenvironments.com`*).
  - 4 Core Pillar tiles (*Structured Cabling & Wi-Fi*, *Home Audio & Acoustics*, *Light Office & Conference AV*, *Cameras, Access & Shading*).
  - Two-card **Home** (`P2`) vs. **Light Office** (`P3`) switcher cards.
  - 3-step Process strip (`01 Site Walk` → `02 Clean Install` → `03 Labeled Handoff`).
  - `DifferentiatorMatrix` comparing Acoustic Environments vs. local tiers.

- **`P2 · Home Services` (`home.html`):**
  - Header + Desert Stucco & Heat Readiness callout (1–2 crisp factual lines).
  - 6-card grid of **Home** `ServiceCard` items, each pre-filling `P5` with `space = 'home'` and the chosen service.

- **`P3 · Light Office` (`light-office.html`):**
  - Header + Single-Partner Suite Readiness callout (clean racks, speech privacy, zero enterprise minimums).
  - 6-card grid of **Light Office** `ServiceCard` items, each pre-filling `P5` with `space = 'light-office'` and the chosen service.

- **`P4 · Service Areas` (`service-areas.html`):**
  - Regional Jump-Pills (`#region-scottsdale`, `#region-glendale`, `FAQ`).
  - **`#region-scottsdale` Section:** 6 `NeighborhoodCard` items (North Scottsdale/DC Ranch, Central/Kierland, Old Town, Paradise Valley, Arcadia, North Phoenix/Desert Ridge).
  - **`#region-glendale` Section:** 5 `NeighborhoodCard` items (Glendale/Arrowhead/Westgate, Peoria, Surprise, Sun City/Vistancia, North/West Phoenix/Deer Valley).
  - **Service Areas FAQ:** 5 multi-open `<details>` disclosures.

- **`P5 · Inquiry & Scope Composer` (`#inquire`):**
  - Live `ScopeComposerPanel` with instant `mailto:info@acousticenvironments.com` URL generation, `<= 1500`-char URI safety guard, validation banner, Copy to Clipboard button, and `<dialog closedby="any">` manual copy fallback.

- **`DS1 · Primitives`, `DS2 · Components`, `DS3 · Glossary` (Storyboard Only):**
  - Dedicated design-system inspection tabs rendered inside the simulated stage so tokens, primitives, interactive controls, and canonical glossary terms can be verified in Light/Dark and Mobile/Desktop modes.

---

## 5. Implementation Notes

1. **FOUC-Free Theme Initialization:** Inline `<head>` script reads `localStorage` (`ae_theme`, defaulting to `'light'`) and sets `document.documentElement.dataset.theme` and `<meta name="color-scheme" content="light dark">` before paint.
2. **Native `<dialog closedby="any">` + Safari Fallback:** Listen to `click` on `<dialog>` and close if `e.clientX/Y` falls outside `dialog.getBoundingClientRect()`.
3. **Accessible Scroll Regions:** Wrap `DifferentiatorMatrix` in `<div class="table-scroll" tabindex="0" role="region" aria-labelledby="diff-heading">`.
4. **Target Production Directory Tree (Next Phase):**
   ```text
   /
   ├── index.html          (P1)
   ├── home.html           (P2)
   ├── light-office.html   (P3)
   ├── service-areas.html  (P4 + #region-scottsdale + #region-glendale)
   └── assets/
       ├── styles.css      (Design tokens + DS1/DS2 styles)
       └── app.js          (Pure domain engine + Scope Composer + FAQ/anchor logic)
   ```
