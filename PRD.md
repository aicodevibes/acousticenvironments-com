# Product Requirements Document: Acoustic Environments (`acousticenvironments.com`)

**Product:** Acoustic Environments Static Website (`acousticenvironments.com`)  
**Stakeholder:** Acoustic Environments (Scottsdale & Glendale, Arizona)  
**Cadence / Context:** Public zero-build project-scoping website (`info@acousticenvironments.com`)  
**Document Purpose:** Living specification of domain rules, user stories, UI views, imagery, and V2 ideas before building the 4-page static site.

---

## 1. Overview & Problem Statement

Primary-source local competitive research ([az-local-competitors.md](file:///c:/Dev/acousticenvironments-com/docs/research/az-local-competitors.md)) identifies a clear gap in the Phoenix metro low-voltage and AV market:
- **Scottsdale and Paradise Valley luxury integrators** focus on showroom sales and \$30k to \$150k+ proprietary whole-estate builds, pricing out practical **Home** upgrades and small commercial suites.
- **Metro Phoenix commercial cablers** target large industrial buildouts and ignore residential interiors, **Room Acoustics**, and architectural finish work.
- **West Valley generalists** rarely cover both **Scottsdale & East Valley** and **Glendale & West Valley** with consistent architectural precision for **Home** and **Office** spaces.

**Outcome:** Acoustic Environments presents a dark-mode static website modeled on `pse-av.com/service-areas`. **Home** owners and **Office** managers confirm coverage in their **Neighborhood**, review **Open Ecosystem** services, and send a **Scope Brief** to `info@acousticenvironments.com`.

---

## 2. Roles, Access & Device Matrix

All V1 views are public and unauthenticated (no user accounts, no tracking cookies, no backend storage).

| Role | Authentication | Primary Device (Discovery) | Primary Device (Action) | Capabilities |
| :--- | :--- | :--- | :--- | :--- |
| **Homeowner** | Public (none) | Mobile (`360px–402px`) | Mobile (`mailto:` / Copy) | Browse **Home** services (`P2`), check **Service Corridors** (`P4`), pre-fill and send a **Scope Brief** (`P5`). |
| **Office Manager** | Public (none) | Desktop (`1024px+`) | Desktop webmail / Copy | Evaluate **Office** AV, **Rack Remediation**, and **Speech-Privacy Masking** (`P3`), read FAQs (`P4`), copy or send a **Scope Brief** (`P5`). |
| **Local Evaluator** | Public (none) | Mobile & Desktop | Either | Compare Acoustic Environments against estate dealers and industrial cablers (`P1`), verify local coverage and **Labeled Handoff** standards. |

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
   └──(Click "Copy Email & Brief")─────┬──(Clipboard API succeeds)──▶ [COPIED_TO_CLIPBOARD]
                                       └──(Clipboard blocked/unavail)▶ [MANUAL_COPY_FALLBACK]
```

| State | Trigger | Validation / Rule | Primary UI Feedback |
| :--- | :--- | :--- | :--- |
| `UNINITIALIZED` | Initial load on blank state | `space = null`, `corridor = null`, `services = []`, `note = ""` | Prompt to pick **Home** or **Office** and a **Service Corridor**. |
| `PREFILLED / DRAFTING` | Click *"Scope this"* or *"Inquire"* on a service/neighborhood card, or edit any field | Populates `space`, `corridor`, optional `neighborhood`, and up to 3 `services` | Live email preview updates immediately; toast confirms pre-fill when triggered from another view. |
| `VALIDATION_ERROR` | Activate **Open Pre-Filled Email** or **Copy** while `space` or `corridor` is unset | Missing `space` and/or `corridor` flagged | Inline non-color-only error banner (`Select a space type and Service Corridor before sending.`) plus border highlight on the missing group. |
| `READY` | Both `space` and `corridor` are selected | `services.length === 0` defaults to `"General Low-Voltage Consultation"`; subject and body build deterministically | Preview shows `info@acousticenvironments.com`, subject, formatted body, and `N / 1,500` URI char counter. |
| `MAILTO_LAUNCHED` | Activate **Open Pre-Filled Email** in `READY` state | Opens `mailto:info@acousticenvironments.com?subject=...&body=...` with body capped at `<= 1500` chars | Status badge (`Email client opened`) and reminder to use **Copy Email & Brief** if no default mail client is configured. |
| `COPIED_TO_CLIPBOARD` | Activate **Copy Email & Brief** in `READY` state and `navigator.clipboard.writeText` resolves | Copies recipient, subject, and full untruncated body | Status badge and toast (`Copied to clipboard`). |
| `MANUAL_COPY_FALLBACK` | Clipboard API throws or is unavailable (`file://` or restricted iframe) | Opens native `<dialog closedby="any">` containing pre-selected `<textarea>` | Manual `Ctrl/Cmd+C` copy dialog. |

### 3.2 Core Entity Schemas

- **`ServiceCorridor`**:
  - `scottsdale`: **Scottsdale & East Valley** (anchor `#region-scottsdale`, badge `Home & Office`) covering *North Scottsdale (DC Ranch, Silverleaf, Grayhawk, Troon)*, *Central Scottsdale & Kierland*, *Old Town Scottsdale*, *Paradise Valley*, *Arcadia*, and *North Phoenix / Desert Ridge*.
  - `glendale`: **Glendale & West Valley** (anchor `#region-glendale`, badge `Home & Office`) covering *Glendale (Arrowhead Ranch, Westgate, Historic Downtown Glendale)*, *Peoria*, *Surprise*, *Sun City / West Valley*, and *North / West Phoenix (Deer Valley, Norterra)*.
  - `other`: **Other Phoenix Metro** (covers Central Phoenix, Tempe, Cave Creek, Chandler, and Gilbert upon inquiry).

- **`ServiceCapability`** (6 **Home** + 6 **Office**):
  - **Home (`home`)**:
    1. *Structured Cabling & Clean Media Panels* (`Cat6A / fiber`)
    2. *Whole-Home Wi-Fi & Desert-Wall Networking* (`Hardwired APs for stucco and block`)
    3. *Home Audio, Media Rooms & Outdoor Patio Sound* (`Architectural and weather-rated`)
    4. *Room Acoustics & Sound Control* (`Echo and reflection treatment`)
    5. *Motorized Shading & Smart Lighting Control* (`Sun and heat mitigation`)
    6. *IP Security Cameras & Door Intercoms* (`Local PoE surveillance`)
  - **Office (`office`)**:
    1. *Conference Room & Huddle AV* (`Zoom / Microsoft Teams`)
    2. *Office Structured Cabling & Workstation Drops* (`Cat6A and labeled jacks`)
    3. *Network Rack & Patch Panel Remediation* (`Cleanups, cooling, and labeling`)
    4. *Acoustic Panels & Speech-Privacy Masking* (`Conference clarity and client privacy`)
    5. *Commercial Wi-Fi & Guest Network Segmentation* (`Staff vs. guest VLANs`)
    6. *Access Control, Entry Intercoms & Security Cameras* (`Clean suite entry`)

- **`ScopeBrief`**:
  - `space`: `'home' | 'office' | null`
  - `corridor`: `'scottsdale' | 'glendale' | 'other' | null`
  - `neighborhood`: `string | null`
  - `services`: `string[]`
  - `note`: `string`

### 3.3 Visual Media Assets (Nano Banana)

| Asset Path | View / Scenario Mapping | Architectural Subject |
| :--- | :--- | :--- |
| `assets/images/hero-desert-architecture.jpg` | `P1` Hero Banner | Dusk Scottsdale courtyard, dark stucco, warm recessed lighting, flush ceiling speakers |
| `assets/images/type-home.jpg` | `P1` Home Card, `P2` Banner, `P5` Home Fallback | Twilight desert living/media room, fluted walnut acoustic slats, motorized shades |
| `assets/images/type-office.jpg` | `P1` Office Card, `P3` Banner, `P5` Office Fallback | Dark acoustic-panel conference room, clean walnut table, soundbar & wall display |
| `assets/images/scenario-scottsdale-home.jpg` | `P4` `#region-scottsdale`, `P5` Scottsdale Scenario | North Scottsdale travertine patio at dusk, soffit-mounted outdoor speakers |
| `assets/images/scenario-glendale-office.jpg` | `P4` `#region-glendale`, `P5` Glendale Scenario | Glendale suite corridor at dusk, linear acoustic ceiling baffles, glass front |
| `assets/images/craft-rack-cabling.jpg` | `P1` Craft Feature, `P5` Edge/General, `DS2` Card | Matte-black **Network Rack** with dressed black/copper Cat6A runs and labels |

### 3.4 Deterministic Rules, Formatting & Edge Cases

1. **Email Recipient:** Always `info@acousticenvironments.com`.
2. **Subject Formula:** `[Acoustic Environments] ${spaceLabel} Inquiry — ${corridorLabel}`.
3. **Default Service Fallback:** When `services.length === 0`, output `Service Focus: General Low-Voltage Consultation`.
4. **URI Length Safety Guard (`MAX_MAILTO_BODY_CHARS = 1500`):** If the URI body exceeds `1500` characters, trim `note` and append `\n... [truncated for email link — use Copy Email & Brief for full note]`, while displaying a non-color-only warning badge. Clipboard copy always includes the full untruncated note.
5. **Pre-fill Navigation Rule:** Clicking *"Scope this"* on any **Home** or **Office** service item sets `space`, appends the service without duplicating, and opens `P5`. Clicking *"Inquire"* on a `P4` neighborhood sets `corridor` + `neighborhood` and opens `P5`.
6. **Deep-Link Anchors (`#region-scottsdale`, `#region-glendale`):** Activating a regional jump-pill scrolls the matching corridor header cleanly below the sticky `.app-header` and updates the active corridor filter.
7. **Multi-Open FAQ Disclosures:** FAQ items use native `<details>` elements so visitors can open multiple answers simultaneously.

### 3.5 Privacy, Theme & Compliance Notes

- **Dark-Mode Only:** V1 uses a single dark-mode obsidian theme (`<meta name="color-scheme" content="dark">`, no light-mode toggle) tailored for architectural photography and high legibility.
- **Zero Backend / Zero Tracking PII:** All **Scope Brief** composition runs locally in-browser.
- **Email-Only Contact in V1:** Display `info@acousticenvironments.com` exclusively. Do not fabricate a phone number, street address, or Arizona Registrar of Contractors (AZ ROC) license number.

---

## 4. User Stories & Acceptance Criteria

### Homeowner (`H`)
- **H-1 (Explore Home Services):** As a Scottsdale or Glendale homeowner, I want to see the 6 core **Home** services (**Structured Cabling**, **Desert-Wall Networking**, Home Audio & Patio, **Room Acoustics**, Shading/Lighting, Cameras/Intercoms), so that I know Acoustic Environments handles practical upgrades without a \$50k+ estate package.
  - *Acceptance:* `P2` displays all 6 **Home** services with concise specs and one-tap *"Scope this"* actions (`44px+` touch target).
- **H-2 (Verify Neighborhood Coverage):** As a local homeowner, I want to browse regional **Service Corridor** cards (`#region-scottsdale` and `#region-glendale`) listing specific **Neighborhoods** tagged `Home & Office`, so that I confirm service in my area.
  - *Acceptance:* `P4` provides jump-pills for `#region-scottsdale` and `#region-glendale`, 11 named **Neighborhood** areas, and per-neighborhood inquiry actions.
- **H-3 (Send a Home Consultation Email):** As a homeowner ready to start, I want to launch a pre-filled inquiry to `info@acousticenvironments.com` or copy the summary in one tap, so that contacting you takes under 30 seconds on mobile or desktop.
  - *Acceptance:* `P5` validates required `space` and `corridor`, builds a valid `mailto:info@acousticenvironments.com` link (`<= 1500` body chars), and provides clipboard copy plus a fallback `<dialog>`.

### Office Manager (`B`)
- **B-1 (Evaluate Office AV & Infrastructure):** As an office manager or practice owner, I want a dedicated **Office** view covering Zoom/Teams conference rooms, Cat6A drops, **Rack Remediation**, **Speech-Privacy Masking**, segmented Wi-Fi, and access/cameras, so that I hire one clean low-voltage partner instead of juggling industrial cablers.
  - *Acceptance:* `P3` presents all 6 **Office** services with clear workspace deliverables and direct **Scope Brief** pre-fill.
- **B-2 (Understand Process & Credibility):** As a residential or commercial decision-maker, I want clear **Site Walk** to **Labeled Handoff** steps and honest FAQs, so that I trust your execution before emailing.
  - *Acceptance:* `P1` presents the 3-step process alongside rack photography; `P4` renders a multi-open `<details>` FAQ covering Valley dispatch, stucco/CMU walls, and dual **Home** / **Office** coverage.

### Local Evaluator (`V`)
- **V-1 (Compare Against Local Options):** As a visitor comparing Scottsdale and Glendale AV/cabling providers, I want plain positioning on how Acoustic Environments differs, so that I choose to email `info@acousticenvironments.com` over a luxury showroom or industrial cabler.
  - *Acceptance:* `P1` includes a 3-column comparison table (*Luxury Estate Showrooms* vs. *Industrial Cablers* vs. *Acoustic Environments*).

---

## 5. View Inventory & Information Architecture

| View ID | Production Route | Role | State Scope | Primary Focus | Anti-Verbosity Rule |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **P1** | `index.html` | All | Entry / Overview | Photographic hero, Home/Office photo split, 4-discipline hairline grid, 3-step rack craft feature, comparison table | One crisp sentence per cell; short scannable comparison cells (`<= 6` words). |
| **P2** | `home.html` | Homeowner | Residential Catalog | Architectural banner, desert-construction note, 6-cell hairline grid for **Home** services | Number `01`–`06`, title, 1 factual sentence, spec line, `Scope this` action. |
| **P3** | `office.html` | Office Manager | Commercial Catalog | Architectural banner, single-partner suite note, 6-cell hairline grid for **Office** services | Zero enterprise fluff; suite-sized deliverables only. |
| **P4** | `service-areas.html` | All | Coverage & FAQ | Jump-pills, `#region-scottsdale` (6 areas + photo), `#region-glendale` (5 areas + photo), multi-open `<details>` FAQ | Neighborhood cells list areas + `Home & Office` tag + `Inquire` action. |
| **P5** | `#inquire` | All | Interactive **Scope Brief** | Space (`Home`/`Office`) + Corridor + Services + Note → dynamic scenario image + live `mailto:` draft, validation, URI guard, Copy + `<dialog>` | Inline labels + live draft preview only. |
| **DS1** | `storyboard.html` only | Design System | Tokens & Primitives | Dark-only CSS color swatches, Grotesk/Mono typography scale, 8 atomic primitives with SVG icons | Live token values only. |
| **DS2** | `storyboard.html` only | Design System | Controls & Patterns | Button hierarchy, chips, `<details>`, `<dialog>`, Toast, hairline service cell, editorial photo card | Isolated interactive specimens only. |
| **DS3** | `storyboard.html` only | Domain | `GLOSSARY.md` Sync | Searchable, category-filtered cards for all 15 domain terms + `_Avoid_` chips | Synced 1:1 with `GLOSSARY.md`. |

---

## 6. Future Parking Lot / Idea Log

Deferred to V2+:
1. Optional serverless form relay alongside `mailto:`.
2. Verified **AZ ROC CR-67 / R-67 / C-67** license badge and direct phone number once supplied.
3. Project photo portfolio gallery and before/after **Network Rack** showcase.
4. Interactive Cat6A drop and acoustic panel estimator.
5. Client portal for post-install **Labeled Handoff** port maps.

**Locked V1 Production Stack:** Vanilla **HTML5**, **CSS3** (`assets/styles.css`), and **ES6+ JavaScript** (`assets/app.js`), zero build tooling, stored in `aicodevibes/acousticenvironments-com` on GitHub.
