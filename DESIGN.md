---
name: "Tactile Bookbinder's Press"
description: "Alternating deep press rooms and warm archival drafting paper built around a full-bleed optical portrait hero, clothbound 2-page scenario spreads, studio exhibition plates, live skill instruments, and an interactive n8n schematic canvas."
colors:
  vermilion-ember: "#c84b31"
  vermilion-cta: "#b84028"
  vermilion-hover: "#9f3520"
  cyan-telemetry: "#38b6c9"
  cobalt-drafting: "#1d4ed8"
  cobalt-deep: "#163ca8"
  void-ground: "#080d0e"
  press-ground: "#111714"
  press-surface: "#18211d"
  ink-light: "#f7f4ec"
  muted-light: "#98a69e"
  paper-ground: "#f3efe6"
  paper-surface: "#faf7f0"
  ink-dark: "#141916"
  muted-dark: "#4b5550"
  book-ivory: "#f7f4ec"
  book-ink: "#171d1a"
  book-forest: "#1f5c4d"
  book-cobalt: "#1d4ed8"
  book-oxblood: "#7f2b22"
  book-ochre: "#8a611f"
  book-slate: "#2a3b4c"
  book-indigo: "#312e81"
  book-plum: "#582f5c"
  book-teal: "#165e63"
  book-sage: "#3f5e45"
  book-obsidian: "#1e2329"
typography:
  display:
    fontFamily: "Bricolage Grotesque, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(2.65rem, 5.2vw, 4.5rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Bricolage Grotesque, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.75rem, 3vw, 2.5rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Bricolage Grotesque, system-ui, -apple-system, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 700
    lineHeight: 1.18
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.62
    letterSpacing: "0em"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: "0.02em"
rounded:
  sm: "3px"
  md: "6px"
  card: "10px"
  plate: "12px"
  pill: "999px"
spacing:
  nav-height: "68px"
  nav-height-mobile: "56px"
  gutter-desktop: "72px"
  gutter-tablet: "40px"
  gutter-mobile: "20px"
  container-max: "1280px"
  section-block: "clamp(64px, 8vw, 108px)"
  section-block-mobile: "34px"
components:
  button-primary:
    backgroundColor: "{colors.vermilion-cta}"
    textColor: "{colors.ink-light}"
    rounded: "{rounded.sm}"
    padding: "11px 22px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.vermilion-hover}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink-light}"
    rounded: "{rounded.sm}"
    padding: "11px 22px"
    height: "44px"
  chip-filter:
    backgroundColor: "{colors.press-surface}"
    textColor: "{colors.ink-light}"
    rounded: "{rounded.pill}"
    padding: "8px 14px"
    height: "44px"
  chip-filter-active:
    backgroundColor: "{colors.vermilion-cta}"
    textColor: "{colors.ink-light}"
  input-search:
    backgroundColor: "#0e1411"
    textColor: "{colors.ink-light}"
    rounded: "{rounded.md}"
    padding: "8px 14px"
    height: "44px"
  nav-bar:
    backgroundColor: "rgba(8, 13, 14, 0.84)"
    textColor: "{colors.ink-light}"
    height: "{spacing.nav-height}"
  book-cover:
    backgroundColor: "{colors.book-obsidian}"
    textColor: "{colors.ink-light}"
    rounded: "3px 6px 2px 2px"
    padding: "16px 16px 15px 22px"
    height: "214px"
  project-plate:
    backgroundColor: "{colors.paper-surface}"
    textColor: "{colors.ink-dark}"
    rounded: "{rounded.plate}"
    padding: "20px 22px 22px"
  workflow-node:
    backgroundColor: "{colors.paper-surface}"
    textColor: "{colors.ink-dark}"
    rounded: "8px"
    padding: "10px 11px"
    width: "176px"
    height: "76px"
---

# Design System: Tactile Bookbinder's Press

## Overview

**Creative North Star: "The Independent Monograph Press"**

Tactile Bookbinder's Press replaces generic dark-neon developer templates with the physical poise of an independent technical bookbinder and drafting studio. The page alternates deliberately between deep teal-charcoal void (`#080d0e`) and hunter-slate press rooms (`#111714` / `#18211d`), balanced against warm archival drafting paper (`#f3efe6` / `#faf7f0`) and bright ivory two-page spreads (`#f7f4ec`). High-craft photography, woven-cloth book covers, crisp hairline rules, studio exhibition plates, and dotted schematic canvases act as one cohesive physical system.

The tone is quiet, grounded, and technically literate. Every interactive mechanism earns its place as a tangible material metaphor: a feathered radial spotlight sweeping across real portrait photography (`front.jpg` to `back.jpg`), hardcover cloth volumes lifting off timber ledges to flip double-sided 3D leaves, luminous studio plates framing live skill-proof software chrome, and a dotted archival drafting surface wiring sanitized n8n node blueprints. No fake terminal-green clichés, glowing neon SaaS borders, or decorative em-dashes intrude on the page.

This document carbonizes the live Cycle 03 build (`seed:739556f286bf8e9c`, `code-led`). Where implementation departed from the early Subphase 1B seed for accessibility, the built stylesheet governs: the decorative vermilion accent (`#c84b31`) stays reserved for small marks and hairline accents, while interactive primary buttons shifted to deeper WCAG AA vermilion (`#b84028`, hover `#9f3520`) rather than the seed's lighter `#d9532f` hover stop.

**Key Characteristics:**
- Strict dark/paper band alternation preventing dark-on-dark monotony (`void` hero -> `paper` about -> `press` bookshelf -> `paper` projects -> `press` craft -> `paper` workflows & stack -> `press` contact).
- Vermilion ember reserved strictly for primary CTAs, brand mark dots, active filter pills, and trigger accents, paired with cool cyan-teal telemetry on dark bands and drafting cobalt on paper bands.
- Three distinct typographic voices: `Bricolage Grotesque` for monumental display and section titles, `Schibsted Grotesk` for comfortable plain-English reading prose, and `JetBrains Mono` with `tabular-nums` for provenance slips, telemetry, page numbers, and schematic labels.
- Physical motion language grounded in bookbinding and optical lenses: 60fps feathered spotlight lerp, `rotateY` 3D book-cover opening and double-sided page flips (`<= 480ms`), and gentle schematic wire pulses, all honoring `prefers-reduced-motion: reduce` with intentional `110ms` opacity crossfades and halted ambient loops.
- Accessible engineering floor built into every token: `>= 44x44px` hit areas, `touch-action: manipulation`, crisp `2px` `:focus-visible` outlines tuned per band polarity, and runtime fallback cards when imagery fails to load.

## Colors

A disciplined split between nocturnal hunter-slate press rooms and warm archival cotton paper, punctuated by vermilion ember, cyan-teal telemetry, drafting cobalt, and ten woven-cloth bookbinder dyes.

### Primary
- **Vermilion Ember** (`#c84b31`): Decorative brand accent echoing the hero portrait's orange light streaks. Used on the `ZK` press-mark dot, the endpaper binding rule inside open books, caret color, and subtle trigger node tinting.
- **Vermilion CTA** (`#b84028`): Interactive primary button fill (`Download CV`, active bookshelf filter chips, open-book `Close` button, and text selection). Darkened from `#c84b31` to guarantee WCAG AA contrast (`>= 4.5:1`) with ivory ink (`#f7f4ec`).
- **Vermilion Hover** (`#9f3520`): Pressed and hovered state for primary vermilion buttons and inline live-app link text on warm paper surfaces. Replaced the Subphase 1B seed hover (`#d9532f`) to keep hover contrast firmly above AA.

### Secondary
- **Cyan Telemetry** (`#38b6c9`): Secondary optical and live-state signal used strictly on dark grounds (`hero` credentials line, spotlight cue dot, focus ring on dark bands, CLI progress bars, verified diff additions, and active craft gate checks).
- **Cobalt Drafting** (`#1d4ed8`): Drafting ink accent used strictly on light paper bands (`workflows` active tab border, animated n8n wire pulse, selected node ring, paper focus ring, and archive link text).
- **Cobalt Deep** (`#163ca8`): Hover state for drafting links, active tab sublabels, edge-label text, and highlighted FYDP `p_stance` dataset chips on paper bands.

### Tertiary
- **Ten Woven-Cloth Book Cover Dyes** (`[data-book-tone]`): Exclusive to the 10-volume scenario bookshelf and open-book cover flap/header wash:
  - **Forest** (`#1f5c4d`), **Cobalt** (`#1d4ed8`), **Oxblood** (`#7f2b22`), **Ochre** (`#8a611f`), **Slate** (`#2a3b4c`), **Indigo** (`#312e81`), **Plum** (`#582f5c`), **Teal** (`#165e63`), **Sage** (`#3f5e45`), and **Obsidian** (`#1e2329`). Each cloth cover layers woven linear-gradient warp/weft grain, a dark spine crease, and cream right-edge page striations over its base dye.

### Neutral
- **Void Ground** (`#080d0e`): Seamless hero backdrop, fixed navigation glass tint (`rgba(8, 13, 14, 0.84)`), mobile drawer ground, and `<meta name="theme-color">`, color-matched to the left/bottom shadows of `front.jpg` and `back.jpg`.
- **Press Ground** (`#111714`): Alternating dark section ground for `#stories`, `#craft`, and `#contact`, plus the scrollbar track.
- **Press Surface** (`#18211d`): Elevated dark panel surface inside press bands (filter chips, craft cards, contact metadata card, and fallback list items).
- **Ink Light** (`#f7f4ec`): Primary light typography and brand-mark foreground across void, press, and cloth-cover surfaces.
- **Muted Light** (`#98a69e`): Secondary descriptive prose, navigation defaults, hero stat labels, and book dialog metadata on dark surfaces.
- **Paper Ground** (`#f3efe6`): Alternating warm archival drafting surface for `#about`, `#projects`, `#workflows`, and `#stack`.
- **Paper Surface** (`#faf7f0`): Elevated sheet surface on paper bands (research dossier card, exhibition project plates, workflow panel, n8n node cards, and archive cards).
- **Ink Dark** (`#141916`): Primary dark typography across all warm archival paper surfaces.
- **Muted Dark** (`#4b5550`): Secondary prose, plate captions, stack descriptions, and timestamps on paper bands.
- **Book Ivory** (`#f7f4ec`): Open two-page monograph spread background paired with **Book Ink** (`#171d1a`) and neutral binding gutter shading (`rgba(17, 23, 20, 0.16)`).
- **Hairline Dividers:** Soft low-contrast rules separate bands and sheets without heavy boxes (`rgba(247, 244, 236, 0.14)` on dark bands, `rgba(20, 25, 22, 0.14)` on paper bands).

### Named Rules
**The Polarity-Split Accent Rule.** Cyan telemetry (`#38b6c9`) belongs on dark press/void surfaces; drafting cobalt (`#1d4ed8`) belongs on warm paper surfaces. Never cross-pollinate them onto the wrong ground polarity.

**The WCAG Vermilion Split Rule.** Reserve bright Vermilion Ember (`#c84b31`) for non-text marks, dots, and hairline accents. Every button or interactive fill carrying `#f7f4ec` text must use Vermilion CTA (`#b84028`) at rest and Vermilion Hover (`#9f3520`) on hover.

**The Rare Cloth Dye Rule.** The ten woven-cloth dyes (`forest`, `cobalt`, `oxblood`, `ochre`, `slate`, `indigo`, `plum`, `teal`, `sage`, `obsidian`) belong strictly to scenario book covers, the matching open-book header wash, and subtle semantic craft avatars/n8n icon squares. Never paint full-page section bands or generic promo cards in cloth dyes.

## Typography

**Display Font:** `Bricolage Grotesque` (weights `600`, `700`; fallback `system-ui, -apple-system, sans-serif`)
**Body Font:** `Schibsted Grotesk` (weights `400`, `500`, `600`; fallback `system-ui, -apple-system, sans-serif`)
**Label/Mono Font:** `JetBrains Mono` (weights `400`, `500`; fallback `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`)

**Character:** Expressive, slightly quirky grotesque display headings give the press editorial authority without drifting into sterile SaaS sans-serif or nostalgic serif clichés. `Schibsted Grotesk` sustains calm, legible plain-English prose across two-page book spreads, while `JetBrains Mono` with `tabular-nums` locks telemetry counters, provenance slips, diff line numbers, and node metadata into crisp drafting alignment.

### Hierarchy
- **Display** (`700`, `clamp(2.65rem, 5.2vw, 4.5rem)`, `line-height: 0.98`, `tracking: -0.035em`): Hero `h1` only, rendered in sentence case with balanced wrapping (`text-wrap: balance`).
- **Headline** (`700`, `clamp(1.75rem, 3vw, 2.5rem)`, `line-height: 1.12`, `tracking: -0.03em`): Section headings (`#about`, `#stories`, `#projects`, `#craft`, `#workflows`, `#stack`). Contact closing headline steps up slightly to `clamp(1.9rem, 3.4vw, 2.8rem)`.
- **Title** (`700`, `1.2rem` to `1.48rem`, `line-height: 1.18` to `1.24`, `tracking: -0.02em`): Project exhibition plate titles, research sheet heading, book-spread chapter headings (`clamp(1.15rem, 1.8vw, 1.4rem)`), and craft card headlines.
- **Body** (`400`, `1rem`, `line-height: 1.62`): Primary reading prose; capped at `54ch` to `72ch` across leads, summaries, and inspector notes. Open-book prose sets at `0.96rem` / `1.62` for sustained reading comfort.
- **Label** (`500`, `0.68rem` to `0.8125rem`, `letter-spacing: 0.02em` to `0.06em`, `tabular-nums`): Provenance slips, academic credential line directly beneath the hero `h1`, definition-list keys (`dt`, uppercase `0.7rem`), status badges, and stack/node sublabels.

### Named Rules
**The Three-Voice Division Rule.** `Bricolage Grotesque` owns headings, interactive buttons, nav branding, and book titles. `Schibsted Grotesk` owns paragraphs and lists. `JetBrains Mono` owns indices, dates, metrics, badges, code, and schematic labels; always pair it with `tabular-nums`.

**The Below-Headline Credential Rule.** Never place invented eyebrow or kicker pills above headings. Academic credentials and section context sit directly beneath their `h1` or `h2` so the headline always leads visually.

## Layout

The site runs as a single vertical scroll of alternating full-bleed bands anchored around a centered content wrapper (`.wrap`: `width: min(100% - 2 * var(--gut), 1280px)`). Horizontal gutters step smoothly across three widths: `72px` desktop, `40px` at `<= 1024px`, and `20px` at `<= 640px`. Vertical section rhythm scales fluidly via `clamp(64px, 8vw, 108px)` on desktop and compresses intentionally to `34px` on mobile (`<= 640px`) so the full document remains crisp and scannable on phones without crowding interactive targets.

Fixed navigation anchors the top at `68px` (`56px` on `<= 640px`) with `scroll-margin-top: calc(var(--nav-h) + 20px)` on every anchored section and footer so hash navigation never hides a heading under the bar.

Grid structures adapt cleanly to viewport constraints:
- **Hero:** Full-bleed `min-height: 100svh` (`86svh` mobile) with bottom-aligned asymmetric grid (`1.35fr / 0.85fr` desktop -> single stack at `<= 1024px`), keeping the portrait unobstructed on the right while copy and 3 telemetry stats sit comfortably over dark scrim stops.
- **About & Research:** 2-column split (`1.05fr / 1fr`) collapsing to 1 column at `<= 960px`.
- **Scenario Bookshelf:** Two physical timber-ledged tiers of `5` front-facing books (`repeat(5, minmax(0, 1fr))`), collapsing cleanly into a 2-column grid at `<= 899px` with one shared bottom ledge.
- **Flagship Projects & Engineering Craft:** Balanced 2-column grids (`repeat(2, minmax(0, 1fr))`), collapsing to 1 column at `<= 960px`.
- **Workflows:** 4-tab selector grid (`4 -> 2` at `<= 960px` -> `1` at `<= 560px`) above a horizontally scrollable dotted-drafting stage (`overflow-x: auto`, right fade affordance on `<= 767px`) and `min-height: 112px` inspector drawer below.
- **Stack & Contact:** 3-column capability matrix (`0.85fr / 1.8fr / 0.95fr` -> 1 column at `<= 900px`), 2-column archive grid, and `1.2fr / 0.8fr` contact shell (`1` column at `<= 820px`).

### Named Rules
**The Alternating Band Rule.** Consecutive major bands never share the same dark ground across `#top` -> `#about` -> `#stories` -> `#projects` -> `#craft` -> `#workflows` -> `#contact` (only `#workflows` and `#stack` share warm archival drafting paper, separated by a crisp `1px` hairline rule).

**The Full-Bleed Hero Rule.** The Spotlight Canvas (`front.jpg` / `back.jpg`) spans edge-to-edge behind the left-column copy and right telemetry stats; never trap the hero portrait inside a bordered card or cropped box.

## Elevation & Depth

Tactile Bookbinder's Press uses a **hybrid material elevation system**: flat hairline-bounded surfaces at rest on drafting paper and press rooms, paired with realistic ambient drop shadows exclusively on objects that physically occupy 3D space (hardcover cloth books resting on timber ledges, open 3D-turning leaves, floating IDE/terminal windows over luminous studio plates, and the spotlight cue dot).

### Shadow Vocabulary
- **Book Rest Shadow** (`box-shadow: 0 14px 24px rgba(0, 0, 0, 0.42)`): Seats each woven-cloth volume above its shelf ledge.
- **Book Lift Shadow** (`box-shadow: 0 20px 30px rgba(0, 0, 0, 0.54)`): Elevates a hovered hardcover book `-4px` along the Y axis.
- **Book Well Inset** (`box-shadow: inset 0 4px 12px rgba(0, 0, 0, 0.55)`): Marks the empty recessed slot left behind when a book lifts open off the shelf.
- **Shelf Ledge Shadow** (`box-shadow: 0 8px 18px rgba(0, 0, 0, 0.52)`): Anchors the bevelled dark walnut shelf ledge (`linear-gradient(180deg, #3c3227, #231c15)`).
- **Turning Leaf & Cover Flap Shadows** (`box-shadow: 0 20px 42px rgba(0, 0, 0, 0.45)` / `0 18px 34px rgba(17, 23, 20, 0.24)`): Casts directional depth across ivory pages during `rotateY` hardcover opening and leaf flips alongside a dynamic `.book-turn-shadow` sweep.
- **Floating Craft Window Shadow** (`box-shadow: 0 24px 48px -12px rgba(7, 12, 10, 0.58), 0 8px 18px -6px rgba(7, 12, 10, 0.36), inset 0 1px 0 rgba(247, 244, 236, 0.14)`): Floats obsidian software window fragments above the four luminous `#craft` studio mist plates with a top specular edge highlight.
- **Selected Workflow Node Ring** (`box-shadow: 0 0 0 2px rgba(29, 78, 216, 0.22)`): Tactile drafting halo on the actively inspected n8n node.
- **Spotlight Cue Glow** (`box-shadow: 0 0 8px rgba(56, 182, 201, 0.55)`): Tiny `7px` cyan indicator dot hinting pointer-tracked optical reveal on desktop fine-pointer devices.

### Named Rules
**The Flat Paper, Lifted Object Rule.** Editorial sheets (`research-sheet`, `project-plate`, `archive-card`, `wf-panel`) sit flat against their band, defined solely by `1px` hairlines and subtle tonal steps (`#faf7f0` on `#f3efe6`). Drop shadows belong exclusively to physical books, turning pages, timber ledges, and floating `#craft` software windows.

**The Focus-Over-Shadow Rule.** Focus states never rely on faint drop shadows alone; every interactive element draws a solid `2px` `:focus-visible` outline (`3px` offset) in cyan (`#38b6c9`) on dark bands or cobalt (`#1d4ed8`) on paper bands.

## Shapes

The geometry balances razor-sharp press-room typography with gentle, physical paper radii:
- **Small Sharp Controls (`3px`):** Primary/secondary buttons, `ZK` press mark, skip link, and lang-badge icons read crisp and machined like letterpress furniture.
- **Medium Sheet Controls (`4px` to `6px`):** Inline chips (`4px`), search inputs (`6px`), dialog action buttons (`6px`), icon squares (`6px`), and open-book ivory spreads (`6px`, switching inner/outer corners to mirror physical binding).
- **Cards, Plates & Containers (`8px` to `14px`):** Workflow tabs and nodes (`8px`), contact metadata card (`10px`), studio exhibition plates and research dossier (`12px`), and luminous craft cards (`14px`).
- **Full Capsules (`999px`):** Category filter chips, status/role pills, scrollbars, indicator dots, and initials avatars.
- **Asymmetric Book Cover Silhouette (`3px 6px 2px 2px`):** Hardcover volumes pair a tighter left spine corner with a slightly rounded fore-edge, layered right-edge cream page striations (`5px` repeating vertical lines), and an inset woven-cloth spine crease highlighting the physical hinge.

## Components

Physical, restrained, and unmistakably tactile: every control guarantees at least a `44x44px` hit target (visually or via invisible pseudo-element hit expansion), crisp borders, and clear keyboard/reduced-motion states.

### Buttons
- **Shape:** Tight letterpress corners (`3px` radius, `min-height: 44px`).
- **Primary:** Vermilion CTA fill (`#b84028`) with ivory ink (`#f7f4ec`), `Bricolage Grotesque` `600` (`0.9375rem`), `11px 22px` padding (`9px 16px` / `0.875rem` compact nav variant).
- **Hover / Focus / Active:** Darkens smoothly to Vermilion Hover (`#9f3520`) in `180ms cubic-bezier(0.22, 1, 0.36, 1)`; translates `1px` down on `:active`; draws `2px solid #38b6c9` `:focus-visible` ring on dark grounds.
- **Secondary / Ghost:** Transparent fill, `#f7f4ec` ink, hairline `rgba(247, 244, 236, 0.34)` border; hovers to `rgba(247, 244, 236, 0.08)` background and `0.58` border opacity.

### Chips
- **Style:** Full capsule (`999px` radius) shelf filter pills (`8px 14px`, `min-height: 44px`, `#18211d` surface, `rgba(247, 244, 236, 0.36)` border) and compact flat `4px` mono chips for courses, research datasets, and tech stacks.
- **State:** Selected shelf filter flips cleanly to `#b84028` fill/border with `#f7f4ec` ink (`aria-pressed="true"`). Highlighted FYDP `p_stance` dataset chip uses cobalt tint (`rgba(29, 78, 216, 0.08)`) with `#163ca8` ink.

### Cards / Containers
- **Corner Style:** `12px` radius on archival exhibition plates (`project-plate`) and dossier sheets (`research-sheet`); `14px` on `#craft` cards; `8px` on `#stack` archive cards.
- **Background:** `#faf7f0` over `#f3efe6` on paper bands; `#18211d` over `#111714` on press bands.
- **Shadow Strategy:** Flat at rest with `1px` hairline borders; exhibition plates lift `-2px` on hover with sharpened border opacity (`0.34`).
- **Internal Padding:** `20px 22px 22px` on project plates, `clamp(22px, 3vw, 32px)` on the research dossier, and `16px 18px` on archive cards.

### Inputs / Fields
- **Style:** Recessed dark field (`#0e1411` background, `6px` radius, `min-height: 44px`, `8px 14px` padding) with `1px solid rgba(247, 244, 236, 0.36)` stroke and `#98a69e` placeholder.
- **Focus:** `2px solid #38b6c9` outline (`3px` offset). Includes paired conditional `Clear` button (`hidden` when query is empty) and `aria-live="polite"` result count readout.

### Navigation
- **Style:** Fixed `68px` (`56px` mobile) frosted dark press bar (`rgba(8, 13, 14, 0.84)`, `backdrop-filter: blur(12px)`, `1px` bottom hairline).
- **Branding & States:** Square `26px` `#f7f4ec` `ZK` monogram mark carrying a `4px` vermilion top-right registration dot; five muted links (`#98a69e` -> `#f7f4ec` on hover); `GitHub` link + compact vermilion `Download CV` button. Below `768px`, desktop links collapse into a `44x44px` bordered hamburger button toggling a solid `#080d0e` slide-down drawer (`Escape` closes and restores focus).

### Signature Components
- **Clothbound Scenario Book & 2-Page Spread (`#stories`):** Front-facing woven-cloth hardcover (`min-height: 214px` desktop, `152px` mobile) with spine-crease light/shadow gradients, cream right page stack, uppercase mono provenance slip, `48x26px` geometric SVG emblem, title, and imprint. Opening blurs the shelf (`blur(6px) brightness(0.45)`), lifts the cover into a `perspective: 2200px` modal dialog (`max-width: 1040px`), swings open the front cover flap, and renders two ivory pages (`#f7f4ec`) separated by an `18px` shaded gutter with double-sided `rotateY` leaf turning (`480ms` desktop, single-page `440ms` mobile, `110ms` opacity crossfade under reduced motion) and full keyboard navigation (`ArrowLeft`, `ArrowRight`, `Escape`, focus trap).
- **Luminous Studio Craft Plates (`#craft`):** Four rich radial-gradient atmospheric backdrops (warm parchment + vermilion mist, sea-glass cyan + linen, aged ochre brass + cream, botanical sage + ivory) framing floating `#111614` software window fragments (PR diff review with the system's sole auto-loop + `44x44px` pause toggle, clickable CLI test-gate terminal, split-pane state board, and interactive release checklist).
- **Interactive n8n Workflow Canvas (`#workflows`):** Four blueprint tabs driving a `20px` dotted archival grid (`#f6f2ea`) with `176x76px` kind-coded nodes (`trigger`, `ai`, `tool`, `memory`, `data`, `action`), cubic-bezier SVG wires overlaid with dashed cobalt execution pulses (`1.8s linear infinite`, pausable), and a live bottom inspector drawer.

## Do's and Don'ts

### Do:
- **Do** alternate dark press/void bands (`#080d0e` / `#111714`) cleanly with warm archival paper bands (`#f3efe6`) across full-width sections.
- **Do** enforce the **WCAG Vermilion Split Rule**: use `#b84028` (hover `#9f3520`) for all filled primary buttons and active chips carrying `#f7f4ec` text, keeping `#c84b31` for small decorative accents only.
- **Do** keep cyan (`#38b6c9`) strictly on dark bands and cobalt (`#1d4ed8` / `#163ca8`) strictly on warm paper bands.
- **Do** pair `JetBrains Mono` with `tabular-nums` for telemetry metrics, provenance slips, diff line numbers, page counters, and workflow coordinates.
- **Do** preserve `>= 44x44px` interactive hit areas (or pseudo-element expansion), `touch-action: manipulation`, and visible `2px` `:focus-visible` outlines tuned to each band's contrast polarity.
- **Do** honor `prefers-reduced-motion: reduce` at the component level so ambient loops halt while intentional `110ms` opacity crossfades confirm dialog and page-turn transitions.
- **Do** keep the woven-cloth spine crease strictly on physical hardcover book cards and return ghosts; never imitate it as a vertical accent stripe on UI callout cards.

### Don't:
- **Don't** trap the full-bleed hero portrait inside a bordered card, rounded frame, or boxed split column.
- **Don't** introduce generic dark-neon glows, glowing gradient outlines, fake terminal-green text, or arbitrary SaaS card drop shadows on flat archival paper sheets.
- **Don't** add eyebrow or kicker labels above section or hero headings; let the `Bricolage Grotesque` headline lead directly.
- **Don't** use the ten cloth-cover dyes as full-band backgrounds or mix multiple auto-looping demos on the same screen (`#craft` caps auto-looping at exactly one card with an accessible pause button).
- **Don't** ship em-dashes (`\u2014`), raw local machine paths, or private repository URLs anywhere in visible copy, schemas, or documentation.
- **Don't** restore a blanket `* { transition-duration: 0.01ms !important; }` reduced-motion kill that wipes out intentional `110ms` crossfade feedback.
