# Task Plan — Cycle 03: Portfolio Full Redesign (`Track A + Subphase 1B Full Redesign`)

## Active Branch: `redesign/cycle-03` (`main` and `dev` untouched)
## Active Status: **Cycle 03 Complete (Live in Production on `https://zesrab.pages.dev`)**

### Context Sync & Cycle 03 Rollover (Completed)
- [x] Read `scope` protocol (`SKILL.md`, `skills-and-safety.md`, `config-templates.md`, `stack-matrix.md`, `spec-and-convergence.md`, `review-and-quality.md`)
- [x] Sync `AGENTS.md`, `findings.md`, `architecture/schemas.md`, `PRODUCT.md`, `DESIGN.md`, `public/cv/Zesrab-Tanjeel-Khan_CV.pdf`, and `0009-github-projects-reference/github-projects-reference.md` (`30` owned repos + `2` team repos)
- [x] Commit Dec 2026 S.C.O.P.E. config upgrade cleanly on `dev` (`f4a2210`) and create isolated branch `redesign/cycle-03`
- [x] Archive Cycle 02 checklist & timeline to `architecture/archive/cycle-02.md` and roll over `AGENTS.md` + `progress.md`

### Subphase 1A: Functional, Stack & Data Specification (Locked — `d3f0e84`)
- [x] Audit all `30` owned `@zeedan27` repositories + `2` hackathon/team repositories (`koto-baki`, `CrewClock`) and real hackathon writeups
- [x] Inventory existing real UI screenshots, `shotgraft` mockups, and live Vercel deployments for Phase 2/3 preview capture
- [x] Update 12-Layer Decision Table, measurable "Unit Tests for English" criteria (including Simple English Bookshelf Narrative Rule), and T1 Threat Sketch in `findings.md` (zero `[NEEDS CLARIFICATION]` blockers)
- [x] Lock Cycle 03 data contracts & `WHEN -> THEN` invariants in `architecture/schemas.md`
- [x] Push `origin/redesign/cycle-03` (`d3f0e84`)

### Subphase 1B: Design & UI Specification (Completed — `impeccable` `seed:739556f286bf8e9c`)
- [x] Read `impeccable` `SKILL.md`, `new-work.md`, and `new-work-world.md` in full via `read_file`
- [x] Run `impeccable concept-seed --scope direction --mode experience` (`seed:739556f286bf8e9c`)
- [x] Present live visual decision board (`serve-question`) with 5 self-contained `code-led` HTML first-viewport sketches (fallback after `image-generator` HTTP 503 capacity error)
- [x] Audit real portrait pixels (`public/images/front.jpg` & `back.jpg`: `#070c0d` shadow edge + vermilion ember streaks + cyan-teal rim light) confirming full-bleed Spotlight Canvas integration
- [x] User selected **`Tactile Bookbinder's Press`** (`optionId: "assigned"`, `buildPath: "code"`, chosen sketch `.impeccable/mocks/decision/assigned.html`)
- [x] Record telemetry ping, persist `## Direction contract` in `impeccable` surface brief (`index.html`), and write Cycle 03 `PRODUCT.md` + seed `DESIGN.md`

### 🛑 Gate 1 Checklist (Macro Blueprint — Hard Stop Before Phase 2 & `src/` / `tools/` Edits)
- [x] **Subphase 1A locked:** Discovery, Simple English bookshelf rule, Tier (`T1`), 12-Layer Decision Table, Threat Sketch (`findings.md`), and contracts (`architecture/schemas.md`) confirmed
- [x] **Subphase 1B locked:** `impeccable` `SKILL.md` read in full, Visual Vibe Gate passed with user-selected live HTML preview (`Tactile Bookbinder's Press`), Direction Contract persisted, and `PRODUCT.md` + seed `DESIGN.md` locked
- [x] **User Gate 1 Approval:** Approved via `/scope Phase 2 Plan Expansion` — unlocking Phase 2 (`Connections & Real Preview Asset Capture`)

---

### Phase 2: Connections & Real Preview Asset Capture (Completed — Phase 2 Checkpoint)

#### 2.1 Tooling, Hooks, Rule Frontmatter & MCP Posture
- [x] Verify active skill set (`8` total: `scope`, `verification-before-completion`, `systematic-debugging`, `test-driven-development`, `requesting-code-review`, `impeccable`, `web-design-guidelines`, `wrangler` — within `<= 10` core / `~14` total cap) and confirm zero runtime npm dependencies (`vite` dev-only)
- [x] Validate `.agents/hooks.json` (`config-protection` + `typecheck-at-stop`) syntax and dry-run stdin handshake via `node` on Windows without modifying protected configs
- [x] Update `.agents/rules/ui-components.md` from stale Cycle 02 tokens to Cycle 03 `Tactile Bookbinder's Press` standards (`DESIGN.md`: `Bricolage Grotesque` + `Schibsted Grotesk` + `JetBrains Mono`, alternating press/paper surfaces, 10 `[data-book-tone]` book tokens, `>= 44x44px` tap targets, `:focus-visible`, `escapeHtml()`, zero em-dashes `\u2014`, valid `trigger: glob` frontmatter)
- [x] Confirm static MCP posture (`references/skills-and-safety.md` §6): no workspace `.agents/mcp_config.json` with keys or unpinned `npx`/`uvx`/Docker commands; remote HTTP `context7` stays global-only; GitHub/Cloudflare remain scoped `gh` CLI + Git-only Cloudflare Pages deploys (Deploy Rule)
- [x] Verify `.impeccable/` hygiene: stage persisted Subphase 1B Direction Contract (`.impeccable/surfaces/index-html.md`) while keeping ephemeral `.impeccable/mocks/`, `.impeccable/questions/`, and `.impeccable/review/` gitignored

#### 2.2 Secret Hygiene & Side-Effect Isolation
- [x] Confirm zero `.env` files exist or are tracked, `.env.example` contains zero secrets, and `.gitignore` excludes `.env*` (`!.env.example`), `.tmp/`, `.taste-skill/`, `*.har`, `cookies.json`, and `.worktrees/`
- [x] Run local `gitleaks detect` across repository history as a clean Phase 2 baseline (`19 commits scanned`, `no leaks found`)
- [x] Confirm side-effect isolation on `redesign/cycle-03`: zero crons, zero outbound email/SMS, zero write-enabled webhooks, and `main` (`zesrab.pages.dev`) + `dev` (`dev.zesrab.pages.dev`) completely untouched

#### 2.3 Right-Sized Service, Git & Cloudflare Pages Preview Handshakes
- [x] Document `N/A (Deferred in 12-Layer Decision Table)` for Database (Layer 3), Auth (Layer 4), Server Compute (Layer 6), Payments, and Native IPC (zero unneeded stubs)
- [x] Verify Git remote (`origin` = `zeedan27/portfolio`), branch tracking (`redesign/cycle-03`), `.github/workflows/check.yml` (40-char SHA-pinned `actions/checkout` + `gitleaks-action`, `permissions: contents: read`), and `gh` CI run visibility
- [x] Verify Cloudflare Pages branch preview (`https://redesign-cycle-03.zesrab.pages.dev`) via isolated `/browser` (HTTP 200, zero console errors) and confirm `public/_headers` security headers (`X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy`)
- [x] Verify existing core static assets (`public/images/front.jpg`, `public/images/back.jpg`, `public/images/share.jpg`, `public/cv/Zesrab-Tanjeel-Khan_CV.pdf`) and reachability of linked public targets (`github.com/zeedan27/n8n-automations` `200`, `bedlam-blond.vercel.app` `200`, `skillverify-iota.vercel.app` `200`, `daak-v2.vercel.app` `200`; flagged `zeedan27/perf-llm-label-audit` as `PRIVATE` -> unauthenticated `404`, handle with private-repo badge in Phase 3)

#### 2.4 Real Flagship Project Preview Capture & Staging (`public/images/projects/` — 6 Studio Plates)
Capture/stage 6 verified `1200x750` (`16:10`) WebP preview assets (`< 300 KB` each, `> 50` bytes, zero personal credentials or local filesystem paths), visually inspected via `read_file`:
- [x] `public/images/projects/bedlam.webp` (`1200x750`, `25.3 KB`) — Live isolated `/browser` capture of `https://bedlam-blond.vercel.app` (clean public interface)
- [x] `public/images/projects/skillverify.webp` (`1200x750`, `48.7 KB`) — Curated & optimized from verified local `D:\Projects\skillverify\docs\assets\showcase-light.png`
- [x] `public/images/projects/daak-v2.webp` (`1200x750`, `64.0 KB`) — Live isolated `/browser` capture of `https://daak-v2.vercel.app/` (civic SOS / dispatch view)
- [x] `public/images/projects/nudge.webp` (`1200x750`, `38.2 KB`) — Sanitized Dynamic Island + mixed-DPI dual-monitor studio plate (`Private Repo · 91 Commits · v0.2` badge, waveform overlap fixed & re-verified visually)
- [x] `public/images/projects/apigraft.webp` (`1200x750`, `39.1 KB`) — Curated & optimized from verified local `D:\Projects\apigraft\docs\architecture.png`
- [x] `public/images/projects/mindweave.webp` (`1200x750`, `64.1 KB`) — Local `MindWeave` offline UI capture at `http://localhost:3110` (0 console errors; dev server cleanly stopped afterward)

#### 2.5 Sanitized Companion n8n Topology & Icon Verification (`#workflows` Inputs)
- [x] Read-only inspect the 4 curated sanitized workflow JSON files in `D:\Tasks\n8n-automations\workflows\`:
  - `ai-research-and-rag/hf-paper-digest-to-notion.json` (`11` nodes, `12` edges, placeholder credentials only)
  - `ai-research-and-rag/notion-supabase-vector-rag.json` (`9` nodes, `7` edges, zero credential objects)
  - `document-and-data-ops/postgres-natural-language-agent.json` (`11` nodes, `6` edges, placeholder credentials only)
  - `assistant-and-comms/hitl-gmail-triage-responder.json` (`17` nodes, `12` edges, placeholder credentials only)
- [x] Verify zero real credentials, `instanceId`, `webhookId`, or secret tokens in all 4 JSONs, record exact `>= 5`-node topologies in `progress.md` for Phase 3, and confirm `30` icon entries in `public/assets/icons/`

#### 2.6 Phase 2 Checkpoint (Commit, Log & Hard Stop)
- [x] Run `npm run check` (`npm test && npm run build`) and `gitleaks detect --source . --redact` to verify Cycle 02 baseline stays green (`src/` untouched)
- [x] Stage named Phase 2 files only (`.agents/rules/ui-components.md`, `.impeccable/surfaces/index-html.md`, `public/images/projects/*`, `task_plan.md`, `progress.md`, `AGENTS.md`), inspect `git diff --staged`, commit cleanly on `redesign/cycle-03`
- [x] Record all handshake outcomes (`PASS` / `N/A`), staged asset inventory (dimensions & byte sizes), and verified n8n node topologies in `progress.md` and **STOP** for user confirmation before reading Phase 3 skills and expanding Phase 3

### Phase 3: Organization — 3-Layer Build (`Tactile Bookbinder's Press` · 6 Vertical Slices)

#### 3.0 Phase 3 Entry Skills, Target File Map, Seam Contracts & Merge/Deploy Edges
- **Loaded Phase 3 Skills & References (verified in full via `read_file`):** `scope/SKILL.md`, `stack-matrix.md`, `spec-and-convergence.md`, `review-and-quality.md`, `caching-and-scaling.md`, `skills-and-safety.md`, `test-driven-development/SKILL.md`, `requesting-code-review/SKILL.md`, `verification-before-completion/SKILL.md`, `systematic-debugging/SKILL.md`, `impeccable/SKILL.md` *(note: load `impeccable/reference/craft-floor.md` immediately before first UI edit in Slice 1/2)*, `wrangler/SKILL.md`.
- **Runtime Toolchain Verified (Lockfile/Installed):** Node `v26.13.0` (`node:test` + `node:assert/strict`), Vite `6.4.6` (`devDependencies` only; zero runtime dependencies).
- **Single Canonical Artifacts (No Duplicate Seams):**
  - Data contract: `src/data/portfolioData.js` (matches `architecture/schemas.md`)
  - Escaping & safe URLs: `src/utils/html.js` (`escapeHtml`, `safeHref`, `padTwo`)
  - Design tokens: `src/styles/tokens.css` (matches `DESIGN.md` `seed:739556f286bf8e9c`)
  - Bookshelf pure logic: `src/components/bookshelfModel.js`
  - Shared section CSS: `src/styles/sections.css` + `src/styles/bookshelf.css`
- **Merge vs. Deploy Edges:** All Cycle 03 code is isolated on branch `redesign/cycle-03` (`main` and `dev` untouched; no runtime feature flags required). Every slice keeps `npm run check` (`npm test && npm run build`) green on its own; Cloudflare Pages branch preview (`redesign-cycle-03.zesrab.pages.dev`) updates only on explicit push, and merging to `main` remains blocked until Phase 5 Gate 2 passes.
- **Slice-Batch Cadence (`1–2` slices per session, mandatory doc flush + commit after every slice):**
  - **Batch 1:** Pre-Slice-1 Alignment Gate + **Slice 1** (Foundation: data contract, safe HTML utils, tokens, Spotlight Hero, Cycle 03 `index.html` shell)
  - **Batch 2:** **Slice 2** (Press Nav drawer, `#about` 2-col split, `#projects` 6 Studio Exhibition Plates)
  - **Batch 3:** **Slice 3** (Tactile 10-Book Scenario Bookshelf & 2-Page 3D Open-Book Spread `#stories`)
  - **Batch 4:** **Slice 4** (`#craft` 4 interactive skill proofs) + **Slice 5** (`#workflows` interactive n8n canvas)
  - **Batch 5:** **Slice 6** (`#stack`, `#contact`, hardened `public/_headers`, `robots.txt`/`sitemap.xml`, Cycle 02 file cleanup) -> **Pre-Checkpoint Convergence Audit** (fresh read-only chat)

#### Pre-Slice-1 Consistency Audit Resolution Gate (Confirm With User Before Slice 1 Code)
- [x] **Resolve `HIGH-1` (`BookCoverTone` drift):** Confirm updating `architecture/schemas.md` §3 `"olive"` -> `"ochre"` to match locked `DESIGN.md` (`#8a611f`) and approved sketch `.impeccable/mocks/decision/assigned.html`
- [x] **Resolve `HIGH-2` (Private repo 404 safety):** Confirm aligning `architecture/schemas.md` §2/§7 & `PRODUCT.md` with live `gh repo view` findings: `zeedan27/perf-llm-label-audit` (`PRIVATE` -> `aboutData.research.repoUrl: null` + `Private FYDP Repo` badge; Vol. 10 links public `zeedan27/scope-skill`), `zeedan27/skillverify` canonical URL (replaces redirecting `skillverify-platform`), and omitting private `clientgraft` & `android-pilot-mcp` from public `archiveRepos` (replaced with verified public `n8n-automations` & `rea-web-skill`)
- [x] **Resolve `HIGH-3` (`zeedan27/nudge-win` visibility intent):** Confirm whether to **(A — Recommended)** keep `nudge-win` rendered as `visibility: "private"` (`repoUrl: null`, matching `findings.md`, `PRODUCT.md`, and staged Phase 2 plate `nudge.webp`), OR **(B)** expose `https://github.com/zeedan27/nudge-win` (`PUBLIC` on GitHub) and re-render `nudge.webp` badge
- [x] **Pre-Code SOP Updates (Layer 1 before Layer 3):** Update `architecture/frontend-motion.md` (Cycle 03 Spotlight `#080d0e`, 3D `rotateY` 2-page book flip `<= 480ms` / reduced-motion `<= 120ms`, `#craft` single auto-loop, `#workflows` n8n pulse) and record `ADR-007` in `architecture/decisions.md` (`impeccable` `Tactile Bookbinder's Press` replacing `taste-skill`)

---

#### Slice 1 — Foundation: Canonical Cycle 03 Data Contract, Safe HTML Utils & Press Shell (`5` `src/` files)
- **Target Code Files (`src/` — `5/5`):** `src/utils/html.js` (new), `src/data/portfolioData.js` (rewrite), `src/styles/tokens.css` (new), `src/components/heroSpotlight.js` (update), `src/main.js` (rewrite)
- **Non-`src/` Files:** Confirmed `architecture/schemas.md` sync, `architecture/frontend-motion.md`, `architecture/decisions.md` (`ADR-007`), `index.html` (Cycle 03 semantic shell, Google Fonts `Bricolage Grotesque` / `Schibsted Grotesk` / `JetBrains Mono`, zero inline `<script>`, full State-5 no-JS fallback across all 8 sections), `public/favicon.svg` (`ZK` press mark), `tests/portfolio.test.mjs`
- **Consumes:** `architecture/schemas.md`, `DESIGN.md`, `PRODUCT.md`, `public/images/front.jpg`, `back.jpg`, `share.jpg`, `public/images/projects/*.webp`, `public/cv/Zesrab-Tanjeel-Khan_CV.pdf`, `public/assets/icons/*.svg`
- **Produces (Seam Contract):**
  - `src/utils/html.js`: `{ escapeHtml(str), safeHref(url), padTwo(num) }`
  - `src/data/portfolioData.js`: `{ navLinks, heroData, aboutData, scenarioBooks, flagshipProjectsData, engineeringCraftData, workflowsSection, skillsData, archiveRepos, contactData }`
  - `src/styles/tokens.css`: All `DESIGN.md` surface/ink/accent/book-tone tokens (`--ground-void` `#080d0e`, `--ground-press` `#111714`, `--ground-paper` `#f3efe6`, `--book-ivory` `#f7f4ec`, `--accent-vermilion` `#c84b31`, `--accent-cyan` `#38b6c9`, `--accent-cobalt` `#1d4ed8`, 10 `[data-book-tone]` tokens), typography, `.wrap` gutters (`72px`/`40px`/`20px`), `:focus-visible`, reduced-motion base
  - `index.html`: Stable mount hooks `#hero-spotlight-canvas`, `#about-mount`, `#stories-mount`, `#projects-mount`, `#craft-mount`, `#workflows-mount`, `#stack-mount`, `#contact-mount`
- **TDD & Verification Steps:**
  - [x] Read `impeccable/reference/craft-floor.md` before UI edits; apply confirmed Pre-Slice-1 `schemas.md` + SOP updates
  - [x] **RED:** Rewrite `tests/portfolio.test.mjs` with Cycle 03 literal-expected tests (governance, `html.js` XSS & `safeHref` blocking `javascript:`/`data:`, 10 `scenarioBooks` `5+5` `shelfRow` & even `pages.length >= 6` & sequential `1..N`, Simple English / zero `\u2014` / zero placeholder / zero local path `C:\`/`D:\`/`/Users/` scan, 6 `flagshipProjectsData` WebP plates `> 50B` on disk, private-repo `repoUrl === null`, 4 `engineeringCraftData` with `<= 1` `loop: true`, 4 `workflowsSection.items` with `>= 5` nodes & valid icon/edge refs, 5 `skillsData` rows, public-only `archiveRepos` excluding private/deprecated repos) and watch tests fail
  - [x] **GREEN:** Implement `src/utils/html.js`, `src/data/portfolioData.js` (plain-English 6-page stories for all 10 volumes), `src/styles/tokens.css`, `src/components/heroSpotlight.js` (`#080d0e` void blend), `index.html`, `public/favicon.svg`, and `src/main.js`
  - [x] **Verify & Review:** Run `npm run check` (`PASS`), inspect Hero + Nav in `/browser` (`1440x900` & `390x844`), enforce Guard the Bar, run fresh read-only adversarial `requesting-code-review`, flush `task_plan.md`/`progress.md`, commit named files

#### Slice 2 — Press Nav Drawer, Hero Layout, `#about` 2-Col Split & `#projects` 6 Studio Exhibition Plates (`4` `src/` files)
- **Target Code Files (`src/` — `4/5`):** `src/components/navController.js` (new), `src/components/flagshipProjects.js` (new), `src/styles/sections.css` (new), `src/main.js` (edit)
- **Non-`src/` Files:** `tests/interactive.test.mjs` (new)
- **Consumes:** `src/utils/html.js`, `src/data/portfolioData.js` (`navLinks`, `aboutData`, `flagshipProjectsData`), `src/styles/tokens.css`, `public/images/projects/*.webp`
- **Produces (Seam Contract):**
  - `src/components/navController.js`: `initNav(): () => void` (mobile menu drawer `aria-expanded`, `Escape`, link-close, focus restore)
  - `src/components/flagshipProjects.js`: `{ renderAbout(mountId, aboutData), renderFlagshipProjects(mountId, projects), formatProjectLinks(project), buildFallbackMarkup(project) }`
  - `src/styles/sections.css`: Slim `68px`/`56px` `.press-nav`, full-bleed Spotlight Hero copy/CTAs/stats, `#about` Archival Paper 2-column split + PERF 5-LLM Research Card, `#projects` 6 Studio Exhibition Plates (`aspect-ratio: 16/10`, `data-img-fallback="active"` styled architecture card)
- **TDD & Verification Steps:**
  - [x] **RED:** Write failing seam tests in `tests/interactive.test.mjs` for `formatProjectLinks` (private repo renders badge & zero dead anchor; public repo/live/companion links carry `rel="noopener noreferrer"` and pass `safeHref`), `buildFallbackMarkup` (XSS-escaped title/caption/stack + `data-img-fallback="active"`), and `aboutData` 9-dataset / 5-model private-repo badge handling
  - [x] **GREEN:** Implement `navController.js`, `flagshipProjects.js`, `sections.css`, and wire in `main.js`
  - [x] **Verify & Review:** Run `npm run check` (`PASS`), verify `/browser` at `1440x900`, `768x1024`, `390x844` (zero horizontal overflow, mobile menu keyboard close, 6 real WebP plates loading + runtime `error` fallback seam-tested), run fresh read-only adversarial `requesting-code-review`, flush & commit

#### Slice 3 — Tactile Scenario Bookshelf & 2-Page 3D Open-Book Spread (`#stories`) (`4` `src/` files)
- **Target Code Files (`src/` — `4/5`):** `src/components/bookshelfModel.js` (new), `src/components/scenarioBookshelf.js` (new), `src/styles/bookshelf.css` (new), `src/main.js` (edit)
- **Non-`src/` Files:** `tests/bookshelf.test.mjs` (new)
- **Consumes:** `src/utils/html.js`, `src/data/portfolioData.js` (`scenarioBooks`), `src/styles/tokens.css`
- **Produces (Seam Contract):**
  - `src/components/bookshelfModel.js`: `{ SHELF_FILTERS, filterBooks(books, filterId, query), getOpenBookView(book, pageIndex, isMobile), stepBookPage(book, pageIndex, delta, isMobile) }`
    - Filter partition: `all` (10), `hackathons` (`Hackathon` + `Contest Prelim` = 3), `v1-v2` (`v1 -> v2 Rebuild` = 3), `systems-ai` (`Systems Build` + `Agent Infra` + `AI Learning` = 3), `research` (`FYDP Research` = 1)
  - `src/components/scenarioBookshelf.js`: `{ renderScenarioBookshelf(mountId, books), renderBookEmblem(kind) }` (10 geometric SVG cover emblems, 2-row physical ledges, filter chips + quick catalog search + Empty-Shelf reset `Show all 10 volumes`, backdrop blur `data-book-open="true"`, `role="dialog"` `aria-modal="true"` archival ivory 2-page spread, 3D `rotateY` flip `<= 480ms` / `prefers-reduced-motion` `<= 120ms`, `< 768px` 1-page mode, focus trap, `ArrowLeft`/`ArrowRight`/`Escape`, focus restore to triggering `.book-card`)
- **TDD & Verification Steps:**
  - [x] **RED:** Write failing tests in `tests/bookshelf.test.mjs` covering disjoint filter chip counts (`3+3+3+1=10`), keyword filter, `0`-match empty state + reset, desktop 2-page pairing (`Pages 1-2`, `3-4`, `5-6`, `7-8`) & bounds clamping, mobile 1-page mode (`1..N`), and desktop <-> mobile resize page-index continuity
  - [x] **GREEN:** Implement `bookshelfModel.js`, `scenarioBookshelf.js`, `bookshelf.css`, and wire in `main.js`
  - [x] **Verify & Review:** Run `npm run check` (`PASS`), verify `/browser` click-paths at `1440x900` (open book blurs shelf, 2-page flip, `ArrowRight`/`ArrowLeft`, `Tab` focus trap, `Escape` returns focus to clicked `.book-card`, empty filter query shows reset button, zero Sequential Undo resets) and `390x844` (1-page mode, `0px` horizontal overflow), run fresh read-only adversarial `requesting-code-review` + blind pass on dialog/focus-trap seam, flush & commit

#### Slice 4 — Repurposed Interactive Skill Proofs ("How I Engineer" `#craft`) (`3` `src/` files)
- **Target Code Files (`src/` — `3/5`):** `src/components/engineeringCraft.js` (new), `src/styles/sections.css` (append `#craft`), `src/main.js` (edit)
- **Non-`src/` Files:** `tests/interactive.test.mjs` (extend)
- **Consumes:** `src/utils/html.js`, `src/data/portfolioData.js` (`engineeringCraftData`), `src/styles/tokens.css`, `src/styles/sections.css`
- **Produces (Seam Contract):**
  - `src/components/engineeringCraft.js`: `{ renderEngineeringCraft(mountId, cards), reduceCraftState(kind, state, action) }` implementing 4 live micro-demos (`diff-review`, `terminal-run`, `state-board`, `ship-gates`), at most 1 auto-looping demo paired with an accessible `Pause animation` / `Resume animation` control and `prefers-reduced-motion` stillness
- **TDD & Verification Steps:**
  - [x] **RED:** Extend `tests/interactive.test.mjs` with failing tests for `reduceCraftState` across all 4 demo kinds (diff fix toggle, terminal step/re-run progression, allowed vs blocked state transitions, ship-gate checklist readiness math) and `<= 1` auto-loop enforcement
  - [x] **GREEN:** Implement `engineeringCraft.js`, append `#craft` Press-Room styles to `sections.css`, and wire in `main.js`
  - [x] **Verify & Review:** Run `npm run check` (`PASS`), verify all 4 interactive demos + pause control in `/browser` (`1440x900`, `768x1024`, `390x844`, keyboard & mouse, zero Sequential Undo), run fresh read-only adversarial `requesting-code-review`, flush & commit
  - [x] **Slice 4b Redesign (`#craft` Floating Windows & Luminous Studio Plates):** Replaced Slice 4 card toolbars and meta subtitles with 4 bespoke Bookbinder's Press CSS mesh studio backdrops (`#efe7da`/`#d87a5e`/`#2b1d19`, `#dfeced`/`#62b6c4`/`#162d31`, `#f0e6d2`/`#c6984f`/`#2d2518`, `#e3ece5`/`#5d8f7a`/`#162922`), floating `#111614` app/editor windows, direct hover/click/keyboard interactions, single circular header pause button on Card 1, full in-place DOM patcher tests (`34/34`), adversarial review fixes, and rebuilt `/browser` screenshot verification (`1440x900`, `768x1024`, `390x844`)

#### Slice 5 — Authentic Interactive n8n Workflow Canvas (`#workflows`) (`3` `src/` files)
- **Target Code Files (`src/` — `3/5`):** `src/components/workflowCanvas.js` (new), `src/styles/sections.css` (append `#workflows` canvas plus `#stack` & `#contact` band rules), `src/main.js` (edit)
- **Non-`src/` Files:** `tests/interactive.test.mjs` (extend)
- **Consumes:** `src/utils/html.js`, `src/data/portfolioData.js` (`workflowsSection`), `public/assets/icons/*.svg`, `src/styles/tokens.css`, `src/styles/sections.css`
- **Produces (Seam Contract):**
  - `src/components/workflowCanvas.js`: `{ renderWorkflowCanvas(mountId, workflowsSection), computeWorkflowLayout(blueprint) }` rendering dotted drafting-grid canvas, typed n8n node cards (`trigger`/`ai`/`tool`/`memory`/`data`/`action`) with local SVG icons, smooth cubic-bezier SVG wires + branch labels, execution pulse with pause toggle, click/keyboard node inspector drawer, optional `previewImage` toggle, and roving-tabindex workflow selector
- **TDD & Verification Steps:**
  - [x] **RED:** Extend `tests/interactive.test.mjs` with failing tests for `computeWorkflowLayout` across all 4 workflows (`>= 5` positioned nodes, zero coordinate collisions, valid `M ... C ...` cubic-bezier paths for every edge, zero dangling edge IDs, node inspector lookup)
  - [x] **GREEN:** Implement `workflowCanvas.js`, append `#workflows` Archival Drafting canvas styles to `sections.css`, and wire in `main.js`
  - [x] **Verify & Review:** Run `npm run check` (`PASS`), verify all 4 workflow tabs, SVG wires, node click/keyboard inspection, and pulse pause in `/browser` (`1440x900`, `768x1024`, `390x844`, `0px` horizontal overflow), run fresh read-only adversarial `requesting-code-review`, flush & commit

#### Slice 6 — `#stack`, `#contact`, Edge Perimeter Hardening & Legacy Cycle 02 Cleanup (`5` `src/` files)
- **Target Code Files (`src/` — `5/5`, 2 written + 3 retired):** `src/components/stackAndContact.js` (new), `src/main.js` (final wiring + fail-loud per-section bootstrap guard), delete unused legacy `src/components/caseStudyBookshelf.js`, `src/components/sections.js`, `src/styles/page.css` (Chesterton's Fence verified: fully superseded by Slices 1–6)
- **Non-`src/` Files:** `public/_headers` (strict `Content-Security-Policy` with `script-src 'self'`, `style-src 'self' https://fonts.googleapis.com`, `style-src-elem 'self' https://fonts.googleapis.com`, `style-src-attr 'unsafe-inline'` for n8n coordinates, `frame-ancestors 'none'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `X-Frame-Options: DENY`, `Strict-Transport-Security: max-age=2592000`, `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()`), `public/robots.txt`, `public/sitemap.xml`, delete unused Cycle 02 `taste-skill` files/dirs in `public/assets/` (`backgrounds/`, `diagrams/`, `effects/`, `layout/`, `moments/`, `motion/`, `ui/`, `system.css`, `system.js`, `icons/demo/`, `icons/demo.html`, `icons/icon.css`, `icons/index.json` — preserving all `26` `public/assets/icons/*.svg` & `public/icons-credits.json`), `architecture/maintenance.md`, `tests/portfolio.test.mjs`, `tests/interactive.test.mjs`
- **Consumes:** `src/utils/html.js`, `src/data/portfolioData.js` (`skillsData`, `archiveRepos`, `contactData`), `public/assets/icons/*.svg`, `src/styles/tokens.css`, `src/styles/sections.css`
- **Produces (Seam Contract):**
  - `src/components/stackAndContact.js`: `{ renderStack(mountId, skills, repos), renderClosing(mountId, contact) }`
  - Hardened edge files (`public/_headers`, `public/robots.txt`, `public/sitemap.xml`) and clean `dist/` bundle with zero leaked Cycle 02 demo HTML pages
- **TDD & Verification Steps:**
  - [x] **RED:** Extend `tests/portfolio.test.mjs` with failing assertions for hardened `public/_headers` (CSP `script-src 'self'`, no `'unsafe-eval'`, `frame-ancestors 'none'`, HSTS, `payment=()`), `public/robots.txt` + `public/sitemap.xml` presence, zero legacy Cycle 02 `<link>`/`<script>` refs in `index.html`, and zero dead demo HTML files under `public/assets/`
  - [x] **GREEN:** Implement `stackAndContact.js`, finalize fail-loud `main.js`, retire the 3 legacy `src/` files and unused `public/assets/` `taste-skill` kits, harden `public/_headers`, add `robots.txt` + `sitemap.xml`, update `architecture/maintenance.md`
  - [x] **Verify & Review:** Run `npm run check` (`PASS`), `gitleaks detect --source . --redact` (`no leaks found`), full 5-viewport `/browser` walkthrough (`1440x900`, `1024x768`, `820x1180`, `768x1024`, `390x844`) verifying CSP permits fonts/images/scripts with `0` console errors *(note: Vite preview omits Cloudflare Pages `_headers`; live edge header enforcement verifies in Phase 5 Gate 2)*, run fresh read-only adversarial `requesting-code-review` + blind pass on `_headers` & deletions, flush & commit

#### Pre-Checkpoint Convergence Audit (Append-Only — Fresh Read-Only Session After Slice 6)
- [x] Run read-only **Convergence Audit** (`references/spec-and-convergence.md` §5) comparing live `src/`, `index.html`, `public/`, and `tests/` against `AGENTS.md`, `findings.md`, `architecture/schemas.md`, `PRODUCT.md`, `DESIGN.md`, and `task_plan.md` (`missing`, `partial`, `contradicts`, `unrequested`)
- [x] Execute appended `### Phase 3 Convergence Slices` (`C1` & `C2`) via Vertical Slice Workflow and run targeted convergence re-check to record `Converged` in `progress.md` and **STOP** at Phase 3 Checkpoint before Phase 4 Plan Expansion

### Phase 3 Convergence Slices (Appended by Read-Only Convergence Audit — 2026-12-27)

#### Convergence Slice C1 — Surface Brief Target Sync, Schema `Playwright/CDP` Parity & Fail-Loud Mount Guards (`3/5` `src/` files)
- **Gaps Resolved (ordered by severity, citing authoritative source docs):**
  1. **`C-1` (`HIGH` · `contradicts`):** `.impeccable/surfaces/index-html.md:5` `related_targets` lists 3 deleted Cycle 02 files (`src/styles/page.css`, `src/components/sections.js`, `src/components/caseStudyBookshelf.js`), contradicting live Slice 6 structure and breaking Phase 4 `impeccable` finish-reviewer/documenter targeting (`PRODUCT.md`, `DESIGN.md`, `.impeccable/surfaces/index-html.md` `FINISH` clause).
  2. **`C-2` (`MEDIUM` · `missing`):** `src/data/portfolioData.js:1686` (`skillsData[4]` *Tooling & Verification*) and `index.html:142` (`#stack` static fallback) omit `Playwright/CDP`, required by `architecture/schemas.md` §7 and `PRODUCT.md` §2 item 8.
  3. **`C-3` (`MEDIUM` · `partial`):** `src/components/engineeringCraft.js:893` (`renderEngineeringCraft`) and `src/components/workflowCanvas.js:507` (`renderWorkflowCanvas`) silently `return () => {}` on missing mount elements instead of throwing `Error`, bypassing `src/main.js` `runSafe` / `data-bootstrap-errors` and diverging from `AGENTS.md` Standing Rule 6 (*Fail Loudly*) and sibling renderers (`flagshipProjects.js`, `scenarioBookshelf.js`, `stackAndContact.js`).
  4. **`C-4` (`LOW` · `partial`):** `src/data/portfolioData.js` (`scenarioBooks` Vol. 04 `L471,480`, Vol. 06 `L686`, Vol. 07 `L794`, Vol. 08 `L895`, Vol. 09 `L1002,1007,1008,1017`) uses brief technical shorthands (`Block > Allow`, `/verify/:slug`, `SLA`, `OKLCH`, `AST`, `IndexedDB`) without a 2–4 word plain-English gloss per `findings.md` §3.3 & `architecture/schemas.md` §8 Invariant 5.
- **Target Code Files (`src/` — `3/5`):** `src/data/portfolioData.js`, `src/components/engineeringCraft.js`, `src/components/workflowCanvas.js`
- **Non-`src/` Files:** `.impeccable/surfaces/index-html.md` (update `related_targets` frontmatter only; preserve locked `## Direction contract`), `index.html` (`#stack` fallback sync), `tests/portfolio.test.mjs`, `tests/interactive.test.mjs`
- **TDD & Verification Steps:**
  - [x] **RED:** Add failing assertions in `tests/portfolio.test.mjs` (every `.impeccable/surfaces/index-html.md` `related_targets` path exists on disk; `skillsData[4].items` includes `Playwright/CDP`) and `tests/interactive.test.mjs` (`renderEngineeringCraft` and `renderWorkflowCanvas` throw on missing mount ID) and confirm failure
  - [x] **GREEN:** Update `.impeccable/surfaces/index-html.md` `related_targets` to live Cycle 03 CSS/JS paths, add `Playwright/CDP` to `skillsData[4].items` + `index.html` fallback, add plain-English glosses to the cited `scenarioBooks` phrases, and make `renderEngineeringCraft` & `renderWorkflowCanvas` throw `Error` on missing mount
  - [x] **Verify, Review & Commit:** Run `npm run check` (`PASS`) and `gitleaks detect --source . --redact`, run fresh read-only adversarial review, flush `task_plan.md` (`[x]`) + `progress.md`, commit named files, then run Targeted Convergence Re-Check before Phase 3 Checkpoint

#### Convergence Slice C2 — Physical Shelf-Lift, Hardcover Open Flap & Double-Sided 3D Page-Turn Physics (`#stories`, `2/5` `src/` files)
- **User Request:** Add realistic physical animation of pulling a book out of the shelf, swinging the cover open, turning pages naturally like a real book, and gliding the book back into its shelf slot on close.
- **Target Code Files (`src/` — `2/5`):** `src/components/scenarioBookshelf.js`, `src/styles/bookshelf.css`
- **Non-`src/` Files:** `architecture/frontend-motion.md` (§2 updated before code), `tests/bookshelf.test.mjs`
- **TDD & Verification Steps:**
  - [x] **SOP & RED:** Updated `architecture/frontend-motion.md` §2 and added 3 failing tests in `tests/bookshelf.test.mjs` covering hardcover open flap, double-sided desktop/mobile turning overlays, FLIP lift, rapid turns, reduced motion, and return-to-shelf ghost (`3/8` failing as expected)
  - [x] **GREEN:** Implemented shelf recess (`data-book-out`), uniform FLIP lift (`--book-from-*` via CSSOM), 3D clothbound cover flap + inner endpaper, spine-hinged double-sided 3D turning leaves with paper shade/cast shadow/under-masks, mobile single-page turns, scroll/resize-cancelled return ghost + `180ms` dock pulse, and `prefers-reduced-motion: reduce` `110ms` crossfade
  - [x] **Verify, Review & Commit:** Run `npm run check` (`44/44` PASS, `vite build` `500ms`), `gitleaks detect --source . --redact` (`no leaks found`), live desktop (`1440x900`) & mobile (`390x844`) browser verification, 2-round read-only adversarial review (closing mobile `prev` ghosting, reduced-motion `::after`/open fade, `translateZ` + `both` fill-mode separation, uniform FLIP scale, scroll/resize ghost cancel, un-dimmed `:focus-visible`, and `animationend` + `aria-hidden` test gaps), flush docs, and commit named files

### Phase 4: Polish — Real Visual Finish Gate, Accessibility & System Carbonization

#### 4.0 Loaded Phase 4 Skills, Context & Constraints
- **Loaded Phase 4 Skills & References (verified in full via `read_file`):** `impeccable` (`SKILL.md`, `reference/new-work.md`, `reference/polish.md`, `reference/audit.md`, `reference/document.md`, `agents/impeccable_finish_reviewer.toml`, `agents/impeccable_documenter.toml`), `web-design-guidelines/SKILL.md`, and `scope/SKILL.md` Phase 4. *(Notes: `vercel-react-best-practices` is `N/A` for this Vanilla ES6 + Vite stack; `impeccable/reference/craft-floor.md` stays deferred until immediately before any Phase 4 UI edit per `impeccable/SKILL.md` Setup §3.)*
- **`impeccable context --target index.html` Verified:** Matched `.impeccable/surfaces/index-html.md` (`13` live Cycle 03 `related_targets`, `seed:739556f286bf8e9c`, `code-led` path); `MANUAL_DETECTOR_REQUIRED` (no automatic Impeccable hook active -> run `impeccable.cmd detect --json --changed` once during Phase 4).
- **Guardrails:** Polish preserves locked `Tactile Bookbinder's Press` (`PRODUCT.md`, `architecture/schemas.md`, `architecture/frontend-motion.md`) and never smuggles in a redesign or weakens `Guard the Bar` / tests; `main` and `dev` stay untouched on branch `redesign/cycle-03`.

#### 4.1 Payload, Outward-Facing Copy & Discoverability Audit (`scope` §4.2, §4.7)
- [x] Audit outward-facing copy in `index.html` and `src/data/portfolioData.js`: confirm zero internal routes/policy predicates (`Block > Allow`, `/verify/:slug`) or schema jargon leak into public Persuade headlines or primary CTAs (remaining strictly inside technical/glossed narrative where appropriate), zero em-dashes (`\u2014`), zero placeholders, accurate solo vs. team attributions, and plain-English bookshelf fidelity
- [x] Verify public discoverability & static-site hygiene: `<title>`, `public/favicon.svg`, Open Graph + Twitter metadata (`public/images/share.jpg`), `public/robots.txt`, `public/sitemap.xml`, zero leaked secrets or env variables in `dist/` bundle; record privacy/terms/data-deletion and i18n/RTL as `N/A` (zero-account, English-only static portfolio)

#### 4.2 Rendered Multi-Viewport Captures, 5-State Walkthrough, Detector & Raster Provenance (`impeccable` §7, `polish.md`, `scope` §4.3, §4.5)
- [x] Start isolated `npm run preview` (`http://localhost:4173`) and capture fresh screenshots into `.impeccable/review/` (`desktop.png` at `1440x900`, `mobile.png` at `390x844`, plus `impeccable.cmd first-viewport` check targeting `.hero--spotlight` & `.hero .btn--primary`); inspect every captured PNG via `read_file` to validate no blank regions, wrong scroll offsets, or mid-animation frames before review
- [x] Walk all 8 sections, interactive click-paths, and all 5 UI states across `1440x900`, `1024x768`, `820x1180`, `768x1024`, and `390x844` via isolated `/browser` (zero console errors, zero failed requests, `0px` horizontal overflow, zero Sequential Undo):
  - *Initial / Loading:* SSR static HTML fallback + sized `16:10` image plates (`CLS <= 0.02`, preloaded hero portraits)
  - *Success / Interactive:* Spotlight Hero lerp, Nav drawer (`Escape` + focus restore), `#about` 2-col split, `#stories` 5 filter chips + search + 2-page hardcover FLIP lift / 3D double-sided page turn / return ghost (desktop 2-page & mobile 1-page), `#projects` 6 Studio Exhibition Plates, `#craft` 4 floating studio plates + single auto-loop pause toggle, `#workflows` 4 n8n tabs + cubic-bezier wires + node inspector + pulse pause, `#stack` + `#contact`
  - *Empty:* Shelf `"zzznomatch"` -> `Show all 10 volumes` reset
  - *Partial Error:* Broken preview image fallback (`data-img-fallback="active"` styled card, seam-verified)
  - *Fatal JS Disabled / Error:* Static HTML fallback in `index.html` preserves bio, flagship links, CV PDF download, and contact details
- [x] Run mechanical `impeccable.cmd detect --json` once (fix mechanical findings; pass remaining findings to finish reviewer) and `impeccable.cmd embed-prompt --scan public/images` to verify/embed origin provenance metadata on shipping rasters per the surface brief's `FINISH` clause

#### 4.3 Web Interface Guidelines & Technical Quality Audit (`web-design-guidelines` + `impeccable/reference/audit.md`)
- [x] Fetch fresh Web Interface Guidelines (`https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md`) and audit `index.html`, `src/styles/*.css`, and `src/components/*.js` in terse `file:line` format
- [x] Run `audit.md` 5-dimension technical scan (Accessibility, Performance, Theming, Responsive Design, Implementation Integrity -> `Audit Health Score / 20`, P0–P3 findings): verify WCAG 2.1 AA contrast (`>= 4.5:1` body, `>= 3.0:1` large display & UI boundaries), `:focus-visible` rings, keyboard navigation (`Tab`/`Shift+Tab`/`ArrowLeft`/`ArrowRight`/`Home`/`End`/`Escape`), `>= 44x44px` tap targets outside prose, semantic headings/landmarks, `#shelf-search-input` label, and `prefers-reduced-motion: reduce` fidelity

#### 4.4 Real Visual Finish Gate (`impeccable-finish-reviewer` + Remediation Batch + Verdict Pass)
- [x] Spawn fresh, strictly read-only **`impeccable-finish-reviewer`** subagent (zero inherited build transcript) with the full Input Contract: original Cycle 03 request, confirmed answers, `index.html` + `src/` artifact paths, `.impeccable/review/desktop.png` + `mobile.png`, Direction Contract from `.impeccable/surfaces/index-html.md` (`seed:739556f286bf8e9c`), `PRODUCT.md`, `detect --json` output, `.impeccable/mocks/decision/assigned.html` (labeled as code-led critique reference), `impeccable/reference/craft-floor.md` path, and explicit `code-led build (no image generation during Subphase 1B)` note
- [x] Act strictly on verbatim disposition (`recapture` | `rebuild` | `fix` | `ship`):
  - Before any UI edit, call `read_file` on `impeccable/reference/craft-floor.md` in full
  - Apply all P0/P1 `web-design-guidelines` / `audit.md` defects and `impeccable-finish-reviewer` `material_fixes` (plus targeted `bolder`/`delight` refinement if reviewer flags timid Experience passages) in one clean TDD-backed remediation batch keeping `npm run check` (`45` tests + `vite build`) green and `Guard the Bar` intact
  - Recapture exact `.impeccable/review/` screenshots and return them to the reviewer for the **Verdict Pass** (`resolved` / `partial` / `unresolved`; never soften open findings as a pass)

#### 4.5 Carbonize Design System (`impeccable-documenter` -> Token-Bearing `DESIGN.md` + `.impeccable/design.json`)
- [x] Spawn fresh **`impeccable-documenter`** (seeded world first build -> `refresh` choice per `document.md`, preserving `Tactile Bookbinder's Press` truth from live built CSS/JS, never canonizing craft-floor refusals) to write:
  - Root `DESIGN.md` with Stitch-compatible YAML frontmatter (`colors`, `typography`, `rounded`, `spacing`, `components`) + 8 canonical sections in order (`Overview`, `Colors`, `Typography`, `Layout`, `Elevation & Depth`, `Shapes`, `Components`, `Do's and Don'ts`)
  - `.impeccable/design.json` (`schemaVersion: 2` sidecar with tonal ramps, shadows, motion, breakpoints, `5–10` self-contained `ds-*` component HTML/CSS snippets, and verbatim narrative)
- [x] Verify `DESIGN.md` + `.impeccable/design.json` against live tokens and confirm zero drift with `tests/portfolio.test.mjs`

#### 4.6 Phase 4 Verification, Doc Flush & Checkpoint (Hard Stop)
- [x] Run fresh `npm run check` (`PASS`) and `gitleaks detect --source . --redact` (`no leaks found`), ensure local preview server is stopped cleanly, stage named Phase 4 files only (keeping `.impeccable/review/` gitignored), inspect `git diff --staged`, and commit cleanly on `redesign/cycle-03`
- [x] Log `impeccable-finish-reviewer` verbatim disposition/verdict, `audit.md` `/20` score, `web-design-guidelines` check, `DESIGN.md` + `.impeccable/design.json` summary, and separate `Local Checks` vs. `Target Acceptance` in `progress.md`, update `AGENTS.md`, and **STOP** for explicit user sign-off before Phase 5 Plan Expansion

### Phase 5: Execution — Production Readiness Gate (Gate 2), Branch Preview Verification & Handoff (`redesign/cycle-03`)

#### 5.0 Loaded Phase 5 Skills, Deploy Posture & Scope Constraints
- **Loaded Phase 5 Skills & References (verified in full via `read_file`):** `scope/SKILL.md` (Phase 5 & Gate 2), `references/caching-and-scaling.md`, `references/skills-and-safety.md` (Deploy Rule & MCP posture), `references/review-and-quality.md` (Guard the Bar, adversarial review + blind pass, `Local Checks` vs. `Target Acceptance`, live negative-path & Co-Pilot split), `requesting-code-review/SKILL.md`, and `wrangler/SKILL.md` (Layer 5/6 Platform Pack).
- **Deploy Rule & Cloudflare Pages Posture (`skills-and-safety.md` §1):** No `wrangler.jsonc`/`wrangler.toml` exists and none will be added; deploy **only committed code via Git** (`git push origin redesign/cycle-03` -> Cloudflare Pages automatic branch preview `https://redesign-cycle-03.zesrab.pages.dev`). Never use folder-upload CLI/MCP tools (`wrangler pages deploy`, inline MCP file uploads, etc.). Any read-only Cloudflare MCP inspection (if used) disconnects immediately after Phase 5.
- **Branch Isolation & CI Awareness:** `redesign/cycle-03` is currently `15` commits ahead of `origin/redesign/cycle-03`; `main` (`330c655` -> `https://zesrab.pages.dev`) and `dev` (`f4a2210` -> `https://dev.zesrab.pages.dev`) remain untouched until explicit user merge sign-off after Gate 2. Note that `.github/workflows/check.yml` (`Check & Secret Scan`) triggers on `pull_request` and `push: [main]` (not bare pushes to `redesign/cycle-03`) — keep `.github/workflows/check.yml` untouched (Guard the Bar) and verify green required CI on PR before any `main` merge.

#### 5.1 Local Pre-Push Quality, Security, Dependency & Hygiene Gate (Before `git push`)
- [x] Run fresh canonical `npm run check` (`npm test && npm run build`) confirming all `45/45` tests pass and `vite build` produces a clean `dist/` bundle
- [x] Run **Guard the Bar** diff audit (`git diff f4a2210..HEAD -- package.json .agents/hooks.json .github/workflows/check.yml .gitignore` empty; zero `.skip`, zero silenced checkers, zero `TODO`/`FIXME`, zero empty `catch` blocks in `src/`)
- [x] Run dependency security audit (`npm audit`); verify zero runtime npm dependencies (`vite` dev-only) and resolve or document any High/Critical dev advisory before release
- [x] Run full-history secret scan (`gitleaks detect --source . --redact`) -> `0` leaks; verify zero `.env` files exist/tracked, `.env.example` is secret-free, `.gitignore` excludes `.env*` / `.tmp/` / `.taste-skill/` / `*.har` / `cookies.json` / `.worktrees/`, and `dist/` contains zero `.js.map` source maps, zero secrets, and zero local paths (`C:\`, `D:\`, `/Users/`)
- [x] Verify **public projection hygiene** (Layer 4/8 static equivalent of field projection): `nudge-win` and `perf-llm-label-audit` enforce `repoUrl: null` with private badges; zero n8n credentials, `instanceId`, or `webhookId` appear anywhere in `src/`, `public/`, or `dist/`

#### 5.2 Final Adversarial Read-Only Code Review + Blind Pass on One-Way Doors (`requesting-code-review` + `review-and-quality.md`)
- [x] Dispatch fresh-context, strictly read-only adversarial reviewer (`requesting-code-review` + `references/review-and-quality.md` §§3–4) on the full Cycle 03 diff (`f4a2210..HEAD`) against locked contracts (`AGENTS.md`, `architecture/schemas.md`, `DESIGN.md`, `PRODUCT.md`, `public/_headers`), reporting Spec vs. Standards findings separately with `file:line`, concrete-input trace, claim falsification, Impact Radius, and Guard the Bar check
- [x] Dispatch a separate **Blind Pass** (patch only, withholding plan and author framing) focused on one-way-door security & edge surfaces (`public/_headers`, `src/utils/html.js`, `src/main.js`, `index.html`, `.github/workflows/check.yml`)
- [x] Remediate any `CRITICAL` / `HIGH` / `Important` findings via TDD (`<= 3` interdiff rounds), re-run fresh `npm run check` + `gitleaks`, and commit named files cleanly on `redesign/cycle-03` before pushing

#### 5.3 Staging Branch Preview Deployment (`redesign/cycle-03` -> Cloudflare Pages — Ask First)
- [x] Verify `git status` is clean, `.gitignore` excludes all local/secret artifacts, and obtain explicit user approval before running `git push origin redesign/cycle-03` (`e78fe36` already on origin; added & pushed static 404 fix `3185856`)
- [x] Confirm Cloudflare Pages finishes building and serving the new commit on `https://redesign-cycle-03.zesrab.pages.dev` (matching live bundle/content to `HEAD`: `/assets/index-B6guIU5X.js`, `/assets/index-D2nUlx7C.css`, `/404.css`, true HTTP `404` on unmatched paths)

#### 5.4 Live Staging Verification: HTTP Security Perimeter, Caching, Smoke Test & Negative-Path Proof (`https://redesign-cycle-03.zesrab.pages.dev`)
- [x] **HTTP Transport & Security Headers (`caching-and-scaling.md` §5):**
  - Confirm plain `http://redesign-cycle-03.zesrab.pages.dev` redirects to `https://` (`301`)
  - Inspect live `/` headers for exact `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Strict-Transport-Security: max-age=2592000`, `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()`, and `Content-Security-Policy` (`default-src 'self'`, `script-src 'self'`, `frame-ancestors 'none'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, **independent check confirming zero `'unsafe-eval'`**)
  - Confirm zero session cookies emitted (`HttpOnly`/`Secure` cookie attributes `N/A`)
- [x] **CDN Caching & Unkeyed Header Cache-Poisoning Guard (`caching-and-scaling.md` §1):**
  - Confirm `Cache-Control: public, max-age=31536000, immutable` on hashed `/assets/*` JS/CSS bundles, and `must-revalidate` on `/icons/*`, `/images/*`, and `/cv/*`
  - Probe `https://redesign-cycle-03.zesrab.pages.dev/?__cb=<hex>` with `X-Forwarded-Host: evil.example` confirming `evil.example` is never reflected in response headers or HTML body
- [x] **Edge Artifact Exposure & CORS Check (`caching-and-scaling.md` §5):**
  - Probe direct paths `/.git/HEAD`, `/.git/config`, `/.env`, `/.npmrc`, `/package-lock.json`, `/pnpm-lock.yaml`, `/docker-compose.yml`, `/assets/index-B6guIU5X.js.map` -> all return `404` (`1147` bytes styled 404, zero sensitive content)
  - Probe with `Origin: https://evil.example` -> confirm no arbitrary `Access-Control-Allow-Origin` reflection alongside `Access-Control-Allow-Credentials: true` (`acao: *`, `acac: null`)
- [x] **Live End-to-End Negative-Path Failure Proof (`review-and-quality.md` §8):**
  - Request nonexistent route `https://redesign-cycle-03.zesrab.pages.dev/api/__probe_404` -> verified fail-closed `404` (`HTTP 404` / `Page not found` styled card, zero stack traces or server paths, security headers intact, `0` console/CSP errors)
  - In live isolated `/browser` on `https://redesign-cycle-03.zesrab.pages.dev`, trigger `#stories` zero-match filter (`"zzznomatch"`) -> verified explicit empty-shelf state + working `Show all 10 volumes` reset; confirmed `data-bootstrap-errors` is absent on load across all 3 viewports
- [x] **Live `/browser` Staging Smoke Test (`Steps -> Explicit Success Criteria -> Cleanup`):**
  - *Steps:* Opened `https://redesign-cycle-03.zesrab.pages.dev` across `1440x900`, `768x1024`, and `390x844`; verified Hero Spotlight canvas + fine-pointer cue, Nav jumps + mobile drawer (`Escape` + focus restore), `#about` 2-col split + Private FYDP badge, `#stories` 5 filter chips + Vol. 01 2-page desktop & 1-page mobile 3D turn / `Escape` focus restore, `#projects` `6/6` WebP plates (`200`) + Nudge private badge, `#craft` 4 floating windows + pause/resume + ship-gate persistence, `#workflows` 4 n8n tabs + SVG wires + node inspector + pulse toggle, `#stack` (`21` SVGs + `Playwright/CDP` + `10` archive links) + `#contact`, `/api/__probe_404` styled 404 card, and direct HTTP `200` on `/404.css`, `/cv/Zesrab-Tanjeel-Khan_CV.pdf`, `/robots.txt`, `/sitemap.xml`, `/favicon.svg`, `/images/share.jpg`
  - *Explicit Success Criteria:* `0` console errors, `0` live CSP violations, `0` failed network requests (`39`/`50`/`50` total), `0px` horizontal overflow across all 3 viewports, `0` Sequential Undo resets
  - *Cleanup:* Left isolated browser clean (no persistent remote state mutated; ship-gate & pulse toggles restored)

#### 5.5 Gate 2 Sign-Off Matrix & Pre-`main` Hard Stop
- [x] Record all 17 Gate 2 items explicitly in `progress.md` (`PASS` vs. justified `N/A — Deferred in findings.md §2`: Layer 3 DB/RLS/Migrations, Layer 4 Auth/OAuth, Layer 6 Compute/Health probes, Layer 9 Lite Cloudflare DDoS, Payments/Webhooks, Crons/Outbound/AI Guardrails, Co-Pilot Live Hardware Verification), verifying Cost Caps / Commercial ToS / Durable Storage (`ADR-001`: Cloudflare Pages Free `$0`, unlimited static bandwidth, zero overage) and Rollback Readiness (`architecture/maintenance.md` §4 + intact `main` at `330c655`)
- [x] Report **`Local Checks` (`PASS | FAIL`)** separately from **`Target Acceptance` (`VERIFIED | FAILED | NOT PERFORMED | N/A`)** in `progress.md`
- [x] **HARD STOP BEFORE `main` MERGE:** Present live staging preview (`https://redesign-cycle-03.zesrab.pages.dev`) and full Gate 2 evidence; wait for explicit user approval on whether to keep on `redesign/cycle-03` or promote to production `main` (`https://zesrab.pages.dev`)

#### 5.6 Production Promotion, Maintenance Finalization & Handoff *(Completed)*
- [x] Open PR `redesign/cycle-03 -> main` ([PR #1](https://github.com/zeedan27/portfolio/pull/1)), fix `gitleaks/gitleaks-action@v2` `GITHUB_TOKEN` + `pull-requests: read` requirement (`ddd5bf4`, user-approved), confirm GitHub Actions `Check & Secret Scan` (`check` `8s`, `gitleaks` `33s`) and `Cloudflare Pages` all pass with zero skipped/cancelled checks, and merge cleanly to `main` (`5b262a9`)
- [x] Run post-deploy live verification on `https://zesrab.pages.dev/` (`27/27` HTTP probes PASS: HTTP->HTTPS `301`, exact security/CSP/cache headers, zero `'unsafe-eval'`, all `11/11` core assets `200`, fail-closed HTTP `404` on `/api/__probe_404` & `/.git/HEAD`; 2-viewport `/browser` smoke test PASS at `1440x900` & `390x844` with `0` console/CSP errors, `0` failed requests, `0px` horizontal overflow; numeric rollback baseline met, rollback target `330c655`)
- [x] Finalize `architecture/maintenance.md` (verified rollback steps, asset/CV swap, static `404.html`, edge headers), update `AGENTS.md` (`Current Cycle & Phase: Cycle 03 Complete`), flush final proof in `progress.md`, and recommend `/learn` to persist Cycle 03 learnings
