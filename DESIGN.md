# DESIGN.md — Seed Design System (`Tactile Bookbinder's Press` · Cycle 03)

> **Status:** Subphase 1B seed tokens locked (`seed:739556f286bf8e9c`, `code-led`, chosen sketch `.impeccable/mocks/decision/assigned.html`). Final token-bearing `DESIGN.md` and `.impeccable/design.json` are generated from the built code by `impeccable-documenter` at Phase 4 finish.

## 1. Color Roles & Surface Tokens
- **Hero Void (`#top`):** `--ground-void: #080d0e` (matches `public/images/front.jpg` and `back.jpg` left/bottom shadows seamlessly for edge-to-edge Spotlight Reveal).
- **Press-Room Dark Band (`#stories`, `#craft`, `#contact`):**
  - `--ground-press: #111714`
  - `--surface-press: #18211d`
  - `--ink-light: #f7f4ec`
  - `--muted-light: #98a69e`
  - `--hair-light: rgba(247, 244, 236, 0.14)`
- **Archival Drafting Paper Band (`#about`, `#projects`, `#workflows`, `#stack`):**
  - `--ground-paper: #f3efe6`
  - `--surface-paper: #faf7f0`
  - `--ink-dark: #141916`
  - `--muted-dark: #4b5550`
  - `--hair-dark: rgba(20, 25, 22, 0.14)`
- **Open 2-Page Book Ivory Spread (`#stories` dialog):**
  - `--book-ivory: #f7f4ec`
  - `--book-gutter: rgba(17, 23, 20, 0.16)`
  - `--book-ink: #171d1a`
- **Core Accents:**
  - `--accent-vermilion: #c84b31` (hover `#d9532f`, ink `#f7f4ec` — echoes portrait ember streaks)
  - `--accent-cyan: #38b6c9` (HUD & live optical telemetry signal)
  - `--accent-cobalt: #1d4ed8` (drafting links & n8n wire focus)
- **10 Woven-Cloth Book Cover Tokens (`[data-book-tone="..."]`):**
  - `forest`: `#1f5c4d`
  - `cobalt`: `#1d4ed8`
  - `oxblood`: `#7f2b22`
  - `ochre`: `#8a611f`
  - `slate`: `#2a3b4c`
  - `indigo`: `#312e81`
  - `plum`: `#582f5c`
  - `teal`: `#165e63`
  - `sage`: `#3f5e45`
  - `obsidian`: `#1e2329`

## 2. Typography
- **Display & Headings:** `Bricolage Grotesque` (`600`/`700`, tight display tracking `-0.035em`, sentence case).
- **Body & Open-Book Reading Prose:** `Schibsted Grotesk` (`400`/`500`/`600`, comfortable `1.62` line-height for plain-English reading inside the 2-page book spread).
- **Telemetry, Provenance Slips, Code & Page Numbers:** `JetBrains Mono` (`400`/`500`, `tabular-nums`).

## 3. Layout Rhythm, Interaction & Accessibility
- **Container & Gutters:** Shared `.wrap` (`min(100% - 2 * var(--gut), 1280px)`, `--gut: 72px` desktop, `40px` tablet, `20px` mobile).
- **Band Alternation:** Strict alternation between full-bleed void/press dark bands and warm archival paper bands (zero monotonous dark-on-dark wall).
- **Signature Motion:**
  - Full-bleed feathered Spotlight Canvas lerp (`60fps`, pointer-tracked).
  - Physical 3D `rotateY` 2-page book flip (`<= 480ms`, collapses to `<= 120ms` opacity crossfade under `prefers-reduced-motion: reduce`).
  - Subtle animated execution pulse on the n8n node canvas.
- **Accessibility Floor:** `>= 44x44px` tap targets on interactive controls, high-contrast `:focus-visible` ring (`2px solid`), WCAG 2.1 AA contrast (`>= 4.5:1` body text, `>= 3.0:1` UI boundaries), and keyboard navigation (`ArrowLeft`, `ArrowRight`, `Escape`, focus trap inside open book).
