# Task Plan — Cycle 03: Portfolio Full Redesign (`Track A + Subphase 1B Full Redesign`)

## Active Branch: `redesign/cycle-03` (`main` and `dev` untouched)
## Active Status: **Gate 1 Approval (Macro Blueprint) — Hard Stop Before Phase 2 & `src/` Edits**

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
- [ ] **User Gate 1 Approval:** Approve Macro Blueprint to unlock Phase 2 (`Connections & Real Preview Asset Capture`)

---

### Phase 2: Connections & Real Preview Asset Capture (Placeholder — Plan at Phase 2 Entry)
- [ ] Expand Phase 2 plan after Gate 1: capture/stage real UI screenshots & `shotgraft` previews into `public/images/projects/`, verify `redesign/cycle-03` Cloudflare Pages preview handshake, and stop at Phase 2 Checkpoint

### Phase 3: Organization — 3-Layer Build (Placeholder — Plan at Phase 3 Entry)
- [ ] Read Phase 3 skills, expand `<= 5`-file TDD Vertical Feature Slices + `Consumes / Produces` seam contracts, run Pre-Build Consistency Audit, execute in `1–2`-slice batches, run Pre-Checkpoint Convergence Audit, and stop at Phase 3 Checkpoint

### Phase 4: Polish — Real Visual Finish Gate & Accessibility (Placeholder — Plan at Phase 4 Entry)
- [ ] Read `impeccable` finish references + `web-design-guidelines`, run rendered desktop/mobile finish gate & WCAG/keyboard verification via `/browser`, finalize token-bearing `DESIGN.md` + `.impeccable/design.json`, and stop at Phase 4 Checkpoint

### Phase 5: Execution & Gate 2 on `redesign/cycle-03` (Placeholder — Plan at Phase 5 Entry)
- [ ] Run full Gate 2 verification (`npm run check`, `npm audit`, `gitleaks`, adversarial `requesting-code-review`, live branch preview smoke + negative-path checks on `redesign-cycle-03.zesrab.pages.dev`), record `Local Checks` vs. `Target Acceptance`, and stop before any `main` merge
