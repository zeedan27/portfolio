# Task Plan — Cycle 03: Portfolio Full Redesign (`Track A + Subphase 1B Full Redesign`)

## Active Branch: `redesign/cycle-03` (`main` and `dev` untouched)
## Active Status: **Phase 2 Checkpoint — Awaiting User Confirmation Before Phase 3 Plan Expansion**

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

### Phase 3: Organization — 3-Layer Build (Placeholder — Plan at Phase 3 Entry)
- [ ] Read Phase 3 skills, expand `<= 5`-file TDD Vertical Feature Slices + `Consumes / Produces` seam contracts, run Pre-Build Consistency Audit, execute in `1–2`-slice batches, run Pre-Checkpoint Convergence Audit, and stop at Phase 3 Checkpoint

### Phase 4: Polish — Real Visual Finish Gate & Accessibility (Placeholder — Plan at Phase 4 Entry)
- [ ] Read `impeccable` finish references + `web-design-guidelines`, run rendered desktop/mobile finish gate & WCAG/keyboard verification via `/browser`, finalize token-bearing `DESIGN.md` + `.impeccable/design.json`, and stop at Phase 4 Checkpoint

### Phase 5: Execution & Gate 2 on `redesign/cycle-03` (Placeholder — Plan at Phase 5 Entry)
- [ ] Run full Gate 2 verification (`npm run check`, `npm audit`, `gitleaks`, adversarial `requesting-code-review`, live branch preview smoke + negative-path checks on `redesign-cycle-03.zesrab.pages.dev`), record `Local Checks` vs. `Target Acceptance`, and stop before any `main` merge
