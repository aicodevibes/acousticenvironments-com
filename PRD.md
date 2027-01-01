# Product Requirements Document — Acoustic Environments (`acousticenvironments.com`)

**Product:** Acoustic Environments Static Website (`acousticenvironments.com`)  
**Stakeholder:** Acoustic Environments (Scottsdale & Glendale, Arizona)  
**Cadence / Context:** Public zero-build marketing & project-scoping website (`info@acousticenvironments.com`)  
**Document Purpose:** Living specification of domain rules, user stories, UI views, and V2 ideas captured during UX design prior to building the 4-page static HTML/CSS/JS site.

---

## 1. Overview & Problem Statement

Based on primary-source local competitive research ([az-local-competitors.md](file:///c:/Dev/acousticenvironments-com/docs/research/az-local-competitors.md)), the Phoenix metro low-voltage and AV market leaves a clear gap:
- **Scottsdale / Paradise Valley luxury integrators** center on showroom sales and \$30k–\$150k+ proprietary whole-estate builds, intimidating or pricing out practical **Home** upgrades and small commercial suites.
- **Metro Phoenix commercial cablers** operate with industrial B2B aesthetics, ignoring residential interiors, **Room Acoustics**, and aesthetic finish work.
- **West Valley generalists** rarely pair Scottsdale-grade architectural neatness across both **Scottsdale & East Valley** and **Glendale & West Valley** under a single **Home** + **Light Office** specialist brand.

**Outcome:** Acoustic Environments delivers an editorial, high-trust static website modeled on `pse-av.com/service-areas` that lets **Home** owners and **Light Office** managers verify coverage in their **Neighborhood**, understand our **Open Ecosystem** low-voltage and acoustic capabilities, and send a structured **Scope Brief** directly to `info@acousticenvironments.com` in under 30 seconds.

---

## 2. Roles, Access & Device Matrix

All views in V1 are public and unauthenticated (zero user accounts, zero cookies beyond local theme preference, zero backend storage).

| Role | Authentication | Primary Device (Discovery) | Primary Device (Action) | Capabilities |
| :--- | :--- | :--- | :--- | :--- |
| **Homeowner** | Public (none) | Mobile (`360px–402px`) | Mobile (`mailto:` / Copy) | Browse **Home** capabilities (`P2`), check **Service Corridors** (`P4`), pre-fill and send a **Scope Brief** (`P5`). |
| **Light Office Manager** | Public (none) | Desktop (`1024px+`) | Desktop webmail / Copy | Evaluate **Light Office** AV, **Rack Remediation**, and **Speech-Privacy Masking** (`P3`), inspect FAQs (`P4`), copy/send a **Scope Brief** (`P5`). |
| **Local Evaluator** | Public (none) | Mobile & Desktop | Either | Compare Acoustic Environments vs. luxury estate dealers and industrial cablers (`P1`), verify local credibility and **Labeled Handoff** process. |

---

## 3. Domain Model & Exact Business Rules

### 3.1 Scope Brief Lifecycle State Machine

```text
[UNINITIALIZED]
   │  (Select Space/Corridor OR click Service/Neighborhood CTA)
   ▼
[PREFILLED / DRAFTING] ──(Submit with missing Space or Corridor)──▶ [VALIDATION_ERROR]
   │                                                                       │
   │  (Valid Space + Corridor selected) ◀───(Select missing field)─────────┘
   ▼
[READY]
   ├──(Click "Open Pre-Filled Email")──▶ [MAILTO_LAUNCHED]
   └──(Click "Copy Summary & Email")───┬──(Clipboard API succeeds)──▶ [COPIED_TO_CLIPBOARD]
                                       └──(Clipboard blocked/unavail)▶ [MANUAL_COPY_FALLBACK]
```

| State | Trigger | Validation / Rule | Primary UI Feedback |
| :--- | :--- | :--- | :--- |
| `UNINITIALIZED` | Initial load on blank state | `space = null`, `corridor = null`, `services = []`, `note = ""` | Prompt to pick **Home** or **Light Office** and a **Service Corridor**; action buttons disabled or show validation on click. |
| `PREFILLED / DRAFTING` | User clicks *"Pre-fill Inquiry"* on a service/neighborhood card or edits any field | Pre-populates `space`, `corridor`, optional `neighborhood`, and appends up to 3 `services` | Live email preview updates immediately; toast confirms pre-fill when triggered from another view. |
| `VALIDATION_ERROR` | User activates **Open Pre-Filled Email** or **Copy** while `space` or `corridor` is unset | Missing `space` and/or `corridor` flagged | Inline non-color-only error banner (`⚠ Select a space type and service corridor before sending.`) + `aria-invalid` ring on missing group. |
| `READY` | Both `space` and `corridor` are selected | `services.length === 0` safely defaults to `"General Low-Voltage Consultation"`; subject and body computed deterministically | Live preview displays recipient (`info@acousticenvironments.com`), subject, formatted body, and `N / 1,500` URI body counter. |
| `MAILTO_LAUNCHED` | Activate **Open Pre-Filled Email** in `READY` state | Opens `mailto:info@acousticenvironments.com?subject=...&body=...` with body capped at `<= 1500` chars | Status pill (`✓ Email client opened`) + gentle reminder to use **Copy Summary** if browser lacks a default mail handler. |
| `COPIED_TO_CLIPBOARD` | Activate **Copy Ready-to-Send Email** in `READY` state and `navigator.clipboard.writeText` resolves | Copies recipient + subject + full untruncated body | Non-color-only pill + live toast (`✓ Copied to clipboard — paste into Gmail, Outlook, or Apple Mail`). |
| `MANUAL_COPY_FALLBACK` | Clipboard API throws or is unavailable (`file://` or restricted iframe) | Opens native `<dialog closedby="any">` containing pre-selected `<textarea>` | Clear instructions + 1-step `Ctrl/Cmd+C` manual copy dialog. |

### 3.2 Core Entity Schemas

- **`ServiceCorridor`**:
  - `scottsdale`: **Scottsdale & East Valley** — anchor `#region-scottsdale`, badge `Home & Light Office`, neighborhoods:
    1. *North Scottsdale (DC Ranch, Silverleaf, Grayhawk)*
    2. *Central Scottsdale & Kierland*
    3. *Old Town Scottsdale*
    4. *Paradise Valley*
    5. *Arcadia*
    6. *North Phoenix / Desert Ridge*
  - `glendale`: **Glendale & West Valley** — anchor `#region-glendale`, badge `Home & Light Office`, neighborhoods:
    1. *Glendale (Arrowhead Ranch, Westgate, Historic Downtown)*
    2. *Peoria*
    3. *Surprise*
    4. *Sun City / Vistancia*
    5. *North / West Phoenix (Deer Valley, Norterra)*
  - `other`: **Other Phoenix Metro** (covers Central Phoenix, Tempe, Cave Creek, Chandler, Gilbert upon inquiry).

- **`ServiceCapability`** (6 **Home** + 6 **Light Office**, locked):
  - **Home (`home`)**:
    1. *Structured Cabling & Clean Media Panels* (`Cat6A / fiber`)
    2. *Whole-Home Wi-Fi & Desert-Wall Networking* (`Hardwired APs for stucco & block`)
    3. *Home Audio, Media Rooms & Outdoor Patio Sound* (`Architectural & weather-rated`)
    4. *Room Acoustics & Sound Control* (`Echo & reflection treatment`)
    5. *Motorized Shading & Smart Lighting Control* (`Sun & heat mitigation`)
    6. *IP Security Cameras & Door Intercoms* (`Local PoE surveillance`)
  - **Light Office (`light-office`)**:
    1. *Conference Room & Huddle AV* (`Zoom / Microsoft Teams`)
    2. *Office Structured Cabling & Workstation Drops* (`Cat6A & labeled jacks`)
    3. *Network Rack & Patch Panel Remediation* (`Cleanups, cooling & labeling`)
    4. *Acoustic Panels & Speech-Privacy Masking* (`Conference clarity & HIPAA/client privacy`)
    5. *Commercial Wi-Fi & Guest Network Segmentation* (`Staff vs. guest VLANs`)
    6. *Access Control, Entry Intercoms & Security Cameras* (`Clean suite entry`)

- **`ScopeBrief`**:
  - `space`: `'home' | 'light-office' | null`
  - `corridor`: `'scottsdale' | 'glendale' | 'other' | null`
  - `neighborhood`: `string | null`
  - `services`: `string[]` (0 to 3 selected service titles recommended; supports toggling)
  - `note`: `string` (optional freeform project context, max UI soft guidance `1,200` chars)

### 3.3 Deterministic Rules, Formatting & Edge Cases

1. **Email Recipient:** Always `info@acousticenvironments.com`.
2. **Subject Formula:** `[Acoustic Environments] ${spaceLabel} Inquiry — ${corridorLabel}` (e.g., `[Acoustic Environments] Home Inquiry — Scottsdale & East Valley`).
3. **Default Service Fallback:** When `services.length === 0`, the formatted body outputs `Service Focus: General Low-Voltage Consultation` so visitors who skip checkboxes still generate a clean brief.
4. **URI Length Safety Guard (`MAX_MAILTO_BODY_CHARS = 1500`):** To prevent Windows/Outlook `mailto:` truncation errors, if the formatted URI body exceeds `1500` characters, the `mailto:` payload cleanly trims `note` and appends `\n... [truncated for email link — use Copy Summary for full note]`, while displaying a non-color-only warning badge (`⚠ Note trimmed for mailto link; Copy Summary includes full text`). Clipboard copy always includes the **full, untruncated** note.
5. **Pre-fill Navigation Rule:** Clicking *"Pre-fill Inquiry →"* on any **Home** or **Light Office** service card sets `space` to that card's segment, ensures `services` contains that service (toggling/adding without duplicating), and jumps to `P5` (`#inquire`). Clicking *"Inquire in <Neighborhood> →"* on `P4` sets `corridor` + `neighborhood` and jumps to `P5`.
6. **Deep-Link Anchors (`#region-scottsdale`, `#region-glendale`):** Navigating to `service-areas.html#region-scottsdale` or `#region-glendale` highlights the matching regional jump-pill and scrolls the corridor header cleanly below the sticky `.app-header`.
7. **Multi-Open FAQ Disclosures:** FAQ items use native `<details>` elements so visitors can open and compare multiple answers simultaneously (no forced single-item accordion collapse).

### 3.4 Auth, Privacy & Compliance Notes

- **Zero Backend / Zero Tracking PII:** No user accounts, no database, and no third-party form processors. All **Scope Brief** composition runs locally in-browser.
- **Email-Only Contact in V1:** Display `info@acousticenvironments.com` exclusively. Do **not** fabricate a phone number, street address, or Arizona Registrar of Contractors (AZ ROC) license number.
- **Future Compliance Slot:** Documented in `DESIGN.md` for V2 when the business attaches its verified `AZ ROC CR-67 / R-67 / C-67` number and office phone.

---

## 4. User Stories & Acceptance Criteria

### Homeowner (`H`)
- **H-1 (Explore Home Low-Voltage & AV Services):** As a Scottsdale or Glendale homeowner, I want to quickly see the 6 core **Home** services (**Structured Cabling**, **Desert-Wall Networking**, Home Audio & Patio, **Room Acoustics**, Shading/Lighting, Cameras/Intercoms), so that I know Acoustic Environments handles practical upgrades without a \$50k+ estate package.
  - *Acceptance:* `P2` renders all 6 **Home** capabilities with concise descriptions, **Open Ecosystem** tags, and one-tap *"Pre-fill Inquiry →"* triggers (`44px+` touch target).
- **H-2 (Verify My Neighborhood Is Covered):** As a local homeowner, I want to browse regional **Service Corridor** cards (`#region-scottsdale` & `#region-glendale`) listing specific **Neighborhoods** and badged `Home & Light Office`, so that I immediately trust you serve my area.
  - *Acceptance:* `P4` provides jump-pills for `#region-scottsdale` and `#region-glendale`, all 11 named **Neighborhood** areas across both corridors, and per-neighborhood inquiry triggers.
- **H-3 (Request a Home Consultation via Email):** As a homeowner ready to start, I want to launch a pre-filled inquiry to `info@acousticenvironments.com` or copy the summary in one tap, so that reaching out takes under 30 seconds on mobile or desktop.
  - *Acceptance:* `P5` validates required `space` + `corridor`, builds a valid `mailto:info@acousticenvironments.com` link (`<= 1500` body chars), and provides a working one-click copy button with fallback `<dialog>`.

### Light Office Manager (`B`)
- **B-1 (Evaluate Light-Office Low-Voltage & Conference AV):** As an office manager or practice owner, I want a dedicated **Light Office** view covering Zoom/Teams conference rooms, Cat6A drops, **Rack Remediation**, **Speech-Privacy Masking**, segmented Wi-Fi, and access/cameras, so that I can hire one clean low-voltage partner instead of juggling industrial cablers.
  - *Acceptance:* `P3` displays all 6 **Light Office** services with clear workspace deliverables (labeled patch panels, clean racks, acoustic privacy) and direct **Scope Brief** pre-fill.
- **B-2 (Understand Process, Licensing & Local Credibility):** As a business or residential decision-maker, I want clear **Site Walk** → clean install → **Labeled Handoff** steps and honest FAQs, so that I feel confident about reliability before emailing.
  - *Acceptance:* `P1` presents the 3-step process; `P4` renders a multi-open `<details>` FAQ covering Scottsdale/Glendale dispatch, stucco/CMU walls, **Home** + **Light Office** dual coverage, and out-of-corridor Valley inquiries.

### Local Evaluator (`V`)
- **V-1 (Compare Against Typical Integrators):** As a visitor comparing Scottsdale/Glendale AV and cabling providers, I want clear positioning on why Acoustic Environments is different, so that I choose to email `info@acousticenvironments.com` over a luxury estate showroom or industrial cabler.
  - *Acceptance:* `P1` includes a clean 3-column comparison matrix (*Luxury Estate Showrooms* vs. *Industrial Cablers* vs. *Acoustic Environments*) highlighting **Home & Light Office** sizing, **Open Ecosystem**, and combined **Room Acoustics** + **Structured Cabling** craft.

---

## 5. View Inventory & Information Architecture

| View ID | Production Route | Role | State Scope | Primary Focus | Anti-Verbosity Rule |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **P1** | `index.html` | All | Entry / Overview | Hero pitch, 4 core pillars, **Home vs. Light Office** split, 3-step process, differentiator matrix, CTA to `info@acousticenvironments.com` | 1 crisp value line per pillar; matrix uses short scannable cell phrases (`<= 6` words). |
| **P2** | `home.html` | Homeowner | Residential Catalog | 6 **Home** capabilities + desert stucco/heat readiness callout + pre-fill triggers | Each card capped at eyebrow tag, title, 1-sentence outcome, and action button. |
| **P3** | `light-office.html` | Light Office Manager | Commercial Catalog | 6 **Light Office** capabilities + **Rack Remediation** / **Labeled Handoff** standards + pre-fill triggers | Zero enterprise jargon; clear suite-sized outcomes only. |
| **P4** | `service-areas.html` | All | Regional Coverage & FAQ | Jump-pills, `#region-scottsdale` (6 areas), `#region-glendale` (5 areas), multi-open `<details>` FAQ | Neighborhood cards list street/community names + 1 badge (`Home & Light Office`) + 1 action link. |
| **P5** | `#inquire` (shared section/anchor across pages) | All | Interactive **Scope Brief** | Space + Corridor + Service chips + Note → live `mailto:` draft, validation, URI guard, Copy + fallback `<dialog>` | Inline labels + live draft preview; zero decorative paragraphs. |
| **DS1** | `storyboard.html` only | Design System | Tokens & Primitives | Dual-mode CSS color swatches, typography scale (`tabular-nums`), 8 atomic primitives | Live token readout only. |
| **DS2** | `storyboard.html` only | Design System | Controls & Patterns | Button hierarchy, chip toggles, `<details>`, `<dialog>`, Toast, composite cards | Isolated interactive specimens only. |
| **DS3** | `storyboard.html` only | Domain | `GLOSSARY.md` Sync | Searchable, category-filtered cards for all 15 domain terms + `_Avoid_` chips | Mirrors `GLOSSARY.md` 1:1. |

---

## 6. Future Parking Lot / Idea Log

Explicitly **deferred to V2+** so V1 ships fast, crisp, and zero-build:
1. Optional serverless form relay (Formspree / Cloudflare Workers) alongside `mailto:` if lead analytics are desired later.
2. Verified **AZ ROC CR-67 / R-67 / C-67** license badge & direct dispatch phone number once finalized by the business.
3. Project photo portfolio / before-and-after **Network Rack** remediation gallery.
4. Interactive Cat6A drop / acoustic panel estimator calculator.
5. Client portal for downloading post-install **Labeled Handoff** port maps and test reports.

**Locked V1 Production Stack:** Pure vanilla **HTML5**, **CSS3** (`assets/styles.css`), and **ES6+ JavaScript** (`assets/app.js`), zero build steps, stored in `aicodevibes/acousticenvironments-com` on GitHub.
