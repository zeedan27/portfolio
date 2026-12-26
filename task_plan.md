# Task Plan — Cycle 03: Portfolio Full Redesign (`Track A + Subphase 1B Full Redesign`)

## Active Branch: `redesign/cycle-03` (`main` and `dev` untouched)
## Active Status: **Subphase 1A Checkpoint — Ready for User Confirmation Before Subphase 1B**

### Context Sync & Cycle 03 Rollover (Completed)
- [x] Read `scope` protocol (`SKILL.md`, `skills-and-safety.md`, `config-templates.md`, `stack-matrix.md`, `spec-and-convergence.md`, `review-and-quality.md`)
- [x] Sync `AGENTS.md`, `findings.md`, `architecture/schemas.md`, `PRODUCT.md`, `DESIGN.md`, `public/cv/Zesrab-Tanjeel-Khan_CV.pdf`, and `0009-github-projects-reference/github-projects-reference.md` (`30` owned repos + `2` team repos)
- [x] Commit Dec 2026 S.C.O.P.E. config upgrade cleanly on `dev` (`f4a2210`) and create isolated branch `redesign/cycle-03`
- [x] Archive Cycle 02 checklist & timeline to `architecture/archive/cycle-02.md` and roll over `AGENTS.md` + `progress.md`

### Subphase 1A: Functional, Stack & Data Specification (Completed — Pause at 1A Checkpoint)
- [x] Audit all `30` owned `@zeedan27` repositories + `2` hackathon/team repositories (`koto-baki`, `CrewClock`) and real hackathon writeups (`Mudi Dokan Khata` Gemma Hackathon '26, `ConversationalDB` BUET CSE FEST 2026, `NurtureAI` Health-Tech Hackathon)
- [x] Inventory existing real UI screenshots, `shotgraft` mockups (`skillverify`, `apigraft`), and live Vercel deployments (`bedlam-blond.vercel.app`, `skillverify-iota.vercel.app`, `daak-v2.vercel.app`) for Phase 2/3 preview capture
- [x] Update 12-Layer Decision Table, measurable "Unit Tests for English" criteria (2-page spread vs. 1-page mobile flip, focus trap, 5 UI states, reduced-motion & image-error fallbacks), and T1 Threat Sketch in `findings.md` (zero `[NEEDS CLARIFICATION]` blockers)
- [x] Lock Cycle 03 data contracts & `WHEN -> THEN` invariants in `architecture/schemas.md`:
  - **Spotlight Hero (`#top`) & Academic/FYDP Profile (`#about`):** Updated for `perf-llm-label-audit` (9 NLP benchmarks, frozen 5-LLM ensemble on Kaggle `2xT4`)
  - **Tactile Scenario Bookshelf & 2-Page Open Book (`#stories`):** 10 hardcover scenario-titled volumes across 2 shelf rows (`5 x 2`) opening into a 2-page spread over blurred shelf backdrop with 3D `rotateY` page-turn physics
  - **Flagship Systems Showcase (`#projects`):** 6 flagship builds (`Bedlam`, `SkillVerify`, `Daak v2`, `Nudge`, `ApiGraft & Graft Suite`, `MindWeave`) backed by real UI screenshots / `shotgraft` studio mockups
  - **How I Engineer (`#craft`):** 4 interactive UI micro-demos visually proving *Critical Thinking & Code Review*, *Systematic Debugging & Reproducible Gates*, *Systems Decomposition & Contracts*, and *Execution Discipline & Ship Gates*
  - **Interactive n8n Workflow Canvas (`#workflows`):** Authentic node-graph canvas (typed nodes, bezier wires, animated execution pulses, node inspector) derived from sanitized `zeedan27/n8n-automations` workflows
  - **Expanded Capabilities & Curated Public Archive (`#stack`) + Closing (`#contact`)**
- [x] Verify `npm run check` (`8/8` passing + `vite build` green) and push `origin/redesign/cycle-03`
- [ ] **⏸️ Subphase 1A Checkpoint — User Confirmation:** Confirm Cycle 03 functional scope & `architecture/schemas.md` before starting Subphase 1B

---

### Subphase 1B: Design & UI Specification (High-Level Placeholder — Starts After 1A Confirmation)
- [ ] Read `impeccable` `SKILL.md` and `new-work-world.md` references in full via `read_file`
- [ ] Run Primary Visual-World Owner derivation & present **actual live HTML visual preview** (palette, typography, tactile hardcover shelf + open 2-page book spread, flagship frame, and craft widget) for user Visual Vibe Gate approval
- [ ] Lock Cycle 03 `PRODUCT.md`, `DESIGN.md` (or direction contract + seed `DESIGN.md`), and screen-by-screen UI plan in `task_plan.md`

### 🛑 Gate 1 Checklist (Macro Blueprint — Hard Stop Before `src/` or `tools/` Edits)
- [ ] **Subphase 1A locked:** Discovery, Tier (`T1`), 12-Layer Decision Table, Threat Sketch (`findings.md`), and contracts (`architecture/schemas.md`) confirmed
- [ ] **Subphase 1B locked:** `impeccable` `SKILL.md` read in full, Visual Vibe Gate passed with user-approved visual preview, and `PRODUCT.md` + `DESIGN.md` + screen plan locked
- [ ] **User Gate 1 Approval**

---

### Phase 2: Connections & Real Preview Asset Capture (Placeholder — Plan at Phase 2 Entry)
- [ ] Expand Phase 2 plan after Gate 1: capture/stage real UI screenshots & `shotgraft` previews into `public/images/projects/`, verify `redesign/cycle-03` Cloudflare Pages preview handshake, and stop at Phase 2 Checkpoint

### Phase 3: Organization — 3-Layer Build (Placeholder — Plan at Phase 3 Entry)
- [ ] Read Phase 3 skills, expand `<= 5`-file TDD Vertical Feature Slices + `Consumes / Produces` seam contracts, run Pre-Build Consistency Audit, execute in `1–2`-slice batches, run Pre-Checkpoint Convergence Audit, and stop at Phase 3 Checkpoint

### Phase 4: Polish — Real Visual Finish Gate & Accessibility (Placeholder — Plan at Phase 4 Entry)
- [ ] Read `impeccable` finish references + `web-design-guidelines`, run rendered desktop/mobile finish gate & WCAG/keyboard verification via `/browser`, finalize `DESIGN.md`, and stop at Phase 4 Checkpoint

### Phase 5: Execution & Gate 2 on `redesign/cycle-03` (Placeholder — Plan at Phase 5 Entry)
- [ ] Run full Gate 2 verification (`npm run check`, `npm audit`, `gitleaks`, adversarial `requesting-code-review`, live branch preview smoke + negative-path checks on `redesign-cycle-03.zesrab.pages.dev`), record `Local Checks` vs. `Target Acceptance`, and stop before any `main` merge
