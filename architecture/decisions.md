# Architecture Decision Records (ADR Log)

## ADR-001: Host on Cloudflare Pages (Tier T1 Static/Edge)
- **Context:** The portfolio uses a dual full-screen `100dvh` Spotlight Hero (`public/images/front.jpg` + `public/images/back.jpg` totaling ~1.17 MB) plus PDF CV and project showcases (`public/cv/`).
- **Decision:** Deploy via GitHub integration to **Cloudflare Pages** with `public/_headers`.
- **Consequences:** Unlimited static bandwidth and requests at \$0, 500 builds/month, automatic HTTPS, instant rollbacks, and zero non-commercial or AI-training terms restrictions (compared to Vercel Hobby ToS §2/§4, Firebase 360 MB/day cap, Render 5 GB/month cap, and Netlify 300-credit cap).

## ADR-002: Modular Vite + Vanilla ES6 + CSS3 (Zero Runtime Frameworks)
- **Context:** The user requested a modular architecture capable of building cleanly while keeping runtime lightweight and fast.
- **Decision:** Use **Vite** (dev/build only) with modular ES6 components (`heroSpotlight.js`, `caseStudyBookshelf.js`, `sections.js`) and design-token CSS (`src/styles/main.css`), with zero runtime UI framework dependencies.
- **Consequences:** Sub-20 KB JS bundle size, instant execution for the `requestAnimationFrame` spotlight mask, and clean separation of data (`src/data/`), styles (`src/styles/`), and interactive engines (`src/components/`).

## ADR-003: Four-Stage Engineering Case-Study Bookshelf
- **Context:** Recruiters value seeing how an engineer observes gaps, researches constraints, ships software, and resolves real bugs in their own work—especially across both polished and rough hackathon/GitHub builds.
- **Decision:** Structure the Interactive Case-Study Bookshelf around 5 real repositories (`Papyr`, `S.C.O.P.E. & Baton-Pass`, `SkillVerify`, `Daak`, `ShishuCare / NurtureAI`) using four sequential pages: `01 // OBSERVATION → 02 // RESEARCH & GAP → 03 // THE BUILD → 04 // FRICTION & FIX`.
- **Consequences:** Turns every project (including hackathon friction) into verifiable proof of engineering judgment.

## ADR-004: Pre-Validated Static Project Data Over Live Browser GitHub API Calls
- **Context:** Unauthenticated browser requests to `api.github.com` are strictly rate-limited (`60 requests/hour/IP`) and would fail for recruiters browsing behind shared corporate NATs.
- **Decision:** Store verified repository metadata in `src/data/portfolioData.js` (refreshable locally via `tools/` when desired) rather than hitting the GitHub REST API on every page load.
- **Consequences:** Zero runtime API failures, 0ms data hydration, and zero risk of leaking a `GITHUB_TOKEN` client-side.

## ADR-005: `design-taste-frontend` (`taste-skill` v2.5.1) Integration
- **Context:** Per S.C.O.P.E. `skills-and-safety.md`, `design-taste-frontend` provides anti-slop art direction, copy linting (`copy-lint.mjs`), browser layout/perf verification (`perf.mjs`), equal-edge alignment, and interactive quality checks.
- **Decision:** Vetted and installed `https://github.com/Leonxlnx/taste-skill` at commit `f6b76575f949707b4e3c37cd86cb44b0b98643e8` (MIT License) globally as `design-taste-frontend`; merged its dealt `software` pairing (`Onest + JetBrains Mono`) and neutral ground alternation (`--g-main` / `--g-alt`) with the portrait-matched cyan/amber accents in `DESIGN.md`.
- **Consequences:** Enforces `0 FAIL, 0 WARN` copy discipline, unified left/right container edges across all sections, `>= 44px` interactive tap targets, and browser-checked FCP/LCP/CLS budgets.

## ADR-006: S.C.O.P.E. Dec 2026 Configuration Upgrade
- **Context:** The global `scope` skill updated (`2026-12-09` / `2026-12-10`) with canonical `check` / `check:fast` entrypoints, `config-protection` + `typecheck-at-stop` Antigravity hooks, SHA-pinned CI + `gitleaks` workflow, `## Backlog (Future Cycles)` in `findings.md`, and hardened `AGENTS.template.md` guardrails.
- **Decision:** Upgrade `AGENTS.md` (under 150 lines, no YAML frontmatter), add right-sized `check:fast` (`npm test`) and `check` (`npm run check:fast && npm run build`) scripts in `package.json` without adding new dependencies, install `.agents/hooks.json` from `references/config-templates.md` §2, add `.github/workflows/check.yml` with 40-char pinned SHAs and `permissions: contents: read`, append `*.har` and `cookies.json` to `.gitignore`, and add `## Backlog (Future Cycles)` to `findings.md`.
- **Consequences:** Automated local hook and CI enforcement align with the updated `scope` protocol while preserving zero runtime dependencies (`vite` only) and existing test assertions unchanged.

## ADR-007: Cycle 03 Full Visual Redesign via `impeccable` (`Tactile Bookbinder's Press`)
- **Context:** Cycle 02 shipped on `main` using `design-taste-frontend` (`taste-skill`). For Cycle 03, the user requested a full visual redesign isolated on branch `redesign/cycle-03` with a tactile 10-book scenario bookshelf opening into realistic 2-page spreads, 6 real flagship UI exhibition plates, 4 interactive engineering-skill proofs, and an authentic interactive n8n workflow canvas.
- **Decision:** Switch the Primary Visual-World Owner from `design-taste-frontend` (`taste-skill`) to **`impeccable`** (`seed:739556f286bf8e9c`, chosen sketch `.impeccable/mocks/decision/assigned.html`, direction **`Tactile Bookbinder's Press`**). Adopt alternating deep press-room bands (`--ground-void: #080d0e`, `--ground-press: #111714`) and warm archival drafting paper (`--ground-paper: #f3efe6`, `--book-ivory: #f7f4ec`), vermilion ember primary actions (`#c84b31`), cyan-teal telemetry (`#38b6c9`), 10 woven-cloth `[data-book-tone]` cover tokens (`forest`, `cobalt`, `oxblood`, `ochre`, `slate`, `indigo`, `plum`, `teal`, `sage`, `obsidian`), and `Bricolage Grotesque` + `Schibsted Grotesk` + `JetBrains Mono`. Keep the full-bleed dual-portrait Spotlight Canvas embedded edge-to-edge into `#080d0e`, enforce plain-English bookshelf narratives, zero em-dashes, and zero runtime npm dependencies.
- **Consequences:** Replaces legacy `taste-skill` CSS/JS demo kits (retired in Slice 6) with focused modular CSS/ES6 owned cleanly in `src/`, isolated on `redesign/cycle-03` until Phase 5 Gate 2 passes. Also enforces live GitHub visibility accuracy (`perf-llm-label-audit` and `nudge-win` rendered as private with `repoUrl: null`; `skillverify` uses canonical `zeedan27/skillverify`; `archiveRepos` contains public verified repos only).
