# Findings, Portfolio Audit, 12-Layer Matrix & Threat Sketch (Cycle 03 — Full Redesign)

## 1. Selected Tier, Surface, Redesign Scope & Skill Pack
- **Project Tier:** **T1 Production (Right-Sized Static / Edge Portfolio + Companion `n8n-automations` Repo)**
- **Target Runtime & Strategy:** **`web` (SSG Static HTML + Modular Vanilla ES6 + CSS3 via Vite)** — zero runtime npm dependencies, instant first-paint SEO/OG metadata, and zero sandbox-unreachable OS/hardware boundaries.
- **Branch Isolation Rule:** All Cycle 03 redesign work lives on dedicated GitHub branch **`redesign/cycle-03`** (Cloudflare Pages branch preview `https://redesign-cycle-03.zesrab.pages.dev`). Both `main` (`https://zesrab.pages.dev`) and `dev` remain untouched until the user explicitly decides to merge after Gate 2.
- **Cycle 03 Track & Primary Visual-World Owner:** **Track A (Delta S.C.O.P.E.) + Explicit Subphase 1B Full Visual Redesign** owned by **`impeccable`** (Table 2c Primary Visual-World Owner; `new-work-world.md` 7-world derivation + live HTML visual preview before Gate 1; paired with `web-design-guidelines` in Phase 4). Preserves the signature dual-portrait **Spotlight Hero** (`/images/front.jpg` + `/images/back.jpg`) while re-imagining palette, typography, editorial craft, tactile bookshelf + 2-page open book physics, real project showcases, interactive engineering-skill proofs, and an authentic n8n node canvas.
- **Active Skills (`8` total — within `<= 10` core / `~14` total cap):**
  - *Core (`5`):* `scope`, `verification-before-completion`, `systematic-debugging`, `test-driven-development`, `requesting-code-review`
  - *UI (`2`):* `impeccable` (Primary Visual-World Owner for Cycle 03 redesign & Phase 4 finish gate), `web-design-guidelines` (WCAG 2.1 AA, keyboard & focus audit)
  - *Platform (`1`):* `wrangler` (Cloudflare Pages preview/header reference; Git-only deploys per Deploy Rule)

---

## 2. 12-Layer Infrastructure Decision Table (Cycle 03 Audited)
| # | Layer | Status | Selected Tech | Rationale | Revisit Trigger |
|---|---|---|---|---|---|
| **1** | **Frontend** | **Required** | Modular Vanilla ES6 + CSS3 (Vite) | 60fps canvas spotlight, CSS 3D `rotateY` 2-page book reader, interactive skill micro-demos, and SVG/DOM n8n node canvas at zero framework cost. | If authenticated multi-route client portals are added. |
| **2** | **APIs & Backend** | **Lite** | Validated static ES modules (`src/data/portfolioData.js`) | 0ms hydration, deterministic tests, and zero GitHub REST unauthenticated rate-limit (`60 req/hr/IP`) failures. | If live contact form or webhook endpoints are added (Cloudflare Pages Functions). |
| **3** | **Database & Storage** | **Deferred** | Git-versioned JS/JSON + `public/images/` & `public/cv/` | Read-only portfolio + Git-versioned n8n catalog require zero runtime database. *(Cycle 03 check: not triggered.)* | If dynamic CMS posts or user-submitted data are introduced (Cloudflare D1). |
| **4** | **Auth & Permissions** | **Deferred** | Public Read-Only (private repo internals omitted) | Recruiter-facing portfolio; private repos (`nudge-win`, `design-vault`) expose only public architecture summaries and zero private code/secrets. | If NDA-gated case studies require visitor login (Cloudflare Access). |
| **5** | **Hosting & Deployment** | **Required** | Cloudflare Pages (`zesrab`) | Unlimited static bandwidth, free SSL, and isolated branch preview URL (`redesign-cycle-03.zesrab.pages.dev`) without touching production `main`. | If stateful long-lived containers are required. |
| **6** | **Cloud & Compute** | **Deferred** | Static Edge Only | All book physics, skill micro-demos, and workflow graphs execute client-side. *(Cycle 03 check: not triggered.)* | If server-side compute or `/api/*` routes are added (Cloudflare Workers). |
| **7** | **CI/CD & Version Control** | **Required** | Git Branch (`redesign/cycle-03`) + `.github/workflows/check.yml` (`npm run check` & `gitleaks`) | Protects `main` and `dev`; enforces canonical `check` and full-history secret scan. | Add Playwright CI job if multi-browser visual diff snapshots are required on PRs. |
| **8** | **Security & RLS** | **Lite** | `.gitignore` + `public/_headers` + `escapeHtml()` + n8n scrubber | Strict `nosniff`, `SAMEORIGIN`, `Referrer-Policy`, `rel="noopener noreferrer"`, and zero `.env` or credential leaks. | Enable DB RLS if Layer 3 is promoted. |
| **9** | **Rate Limiting** | **Lite** | Cloudflare Anycast Edge DDoS Mitigation | Built-in volumetric edge protection for static assets. | Add Turnstile + Worker rate limits if public POST routes go live. |
| **10** | **Caching & CDN** | **Required** | Cloudflare CDN + `public/_headers` + `<link rel="preload">` | `immutable` cache on hashed Vite bundles; `must-revalidate` on `/images/*` & `/cv/*`; preloaded hero portraits. | If dynamic SSR cache tags are introduced. |
| **11** | **Load Balancing & Scaling** | **Deferred** | Cloudflare Anycast Edge | Global static edge scales automatically at \$0 cost with hard zero overage risk. *(Cycle 03 check: not triggered.)* | If origin compute servers are added. |
| **12** | **Error Tracking & Logs** | **Lite** | Contract & DOM suite (`tests/portfolio.test.mjs`) + runtime image/render fallbacks + `progress.md` | Catches broken assets/schemas pre-build and degrades broken preview images to styled metadata cards without blank boxes. | Add Cloudflare Web Analytics upon custom domain cutover. |

---

## 3. Cycle 03 Functional Discovery & `2026-12-26` Portfolio Audit

### 3.1 Verified Profile, Teaching & Expanded FYDP Research (`2026-12-26` Snapshot)
- **Academic & Teaching:** B.Sc. in Computer Science and Engineering (**Major in Data Science**), United International University (`CGPA 3.95 / 4.00`, Oct 2022 – Present, expected Feb 2027; HSC & SSC `GPA 5.00 / 5.00`); **Undergraduate Assistant (UGA)** (`Sep 2024 – Present`) across 6 core CSE lab courses (`SPL`, `OOP`, `DSA I`, `DSA II`, `DBMS`, `Software Engineering`) + 1-on-1 `C/C++`, `Java`, and `SQL` consultations.
- **Expanded Research (`zeedan27/perf-llm-label-audit`, 49 commits, collaborative FYDP under Asst. Prof. Md. Tarek Hasan):** *"Are NLP Gold Standards Truly Golden?"* scaled from 3 initial datasets to **9 NLP benchmark datasets** (`sst5`, `goemotions`, `hatexplain`, `liar2`, `reuters21578`, `clinc150`, `isarcasm`, `mnli`, `p_stance`) audited on Kaggle `2xT4` GPUs by a frozen **5-LLM zero-shot ensemble** (`Qwen3-8B`, `granite-4.2-8b`, `Ministral-3-8B-Instruct`, `Olmo-3-7B-Instruct`, `Llama-3.1-8B-Instruct`), with committed threshold tables for `liar2`, `p_stance` (all 15 chunks executed by `zeedan27`, documenting systematic `AGAINST`-bias), `reuters21578`, and `sst5`.
- **Portfolio Growth (`30` Owned Repos + `2` Collaborative Team Repos):** Major Nov–Dec 2026 additions include `nudge-win` (Rust + Tauri v2 Windows AI companion, 91 commits, private), `bedlam` (Next.js + Expo + Kotlin `AlarmManager` + Supabase social alarm clock, live Web + Android `v0.1.0-beta.1`), `apigraft` / `shotgraft` / `clientgraft` (the Graft deterministic SDK/MCP/CDP/mockup suite), `android-pilot-mcp` (19-tool Windows ADB MCP server), `ml-essentials-pdf-rag` (FAISS+BM25 Split Study Desk), `emailnator-extension` (Chromium/Firefox MV3), and `reverse-learn` (citation-verified CS study & `git worktree` Break & Fix lab skill).

### 3.2 Structural Redesign of the Four Core Showcase Surfaces

#### A. Tactile Scenario Bookshelf & 2-Page Open Book (`#stories`)
Replaces Cycle 02's flat vertical tab list with a **2-tier bookcase (`5 x 2` on desktop)** holding **10 front-facing hardcover volumes** titled by the **real engineering scenario**, complete with woven cover texture, left spine crease, cream page-stack edge, category label, geometric SVG cover emblem, and project imprint. Selecting a book blurs/dims the shelf backdrop and opens a **realistic 2-page paper spread** (single-page flip on `< 768px` viewports) with central binding shadow, page numbers, keyboard/button page turns, and 3D `rotateY` page-flip motion:

| Vol | Scenario Title (Book Cover) | Category Badge | Project(s) & Attribution | Source / Live Anchor |
|---:|---|---|---|---|
| **01** | *One Spoken Sentence Over a Paper Khata* | `HACKATHON` | **Koto-Baki** (Gemma @ Bangladesh Hybrid Hackathon '26 · Team repo `fatin-israq/koto-baki`) | Gemma 4 Unified native-audio Bangla speech -> `"Ja Shunlam"` confidence card -> GSAP *tali khata* ledger |
| **02** | *Zero-Tolerance SQL Under an Automated Judge* | `CONTEST PRELIM` | **ConversationalDB** (BUET CSE FEST Hackathon 2026 AI/API Prelim · Solo `zeedan27/bcf-2026-hackathon-preliminary`) | Natural-language HR/Sales/Payroll + external API queries -> deterministic PostgreSQL under strict Python judge |
| **03** | *When Rural Pediatric Triage Cannot Hallucinate* | `HACKATHON` | **NurtureAI / ShishuCare** (Health-Tech Hackathon · `zeedan27/ShishuCare`) | Deterministic WHO IMCI Level 1–4 clinical rules ahead of bilingual Bangla/English Groq Llama-3.3 + EPI & MUAC |
| **04** | *Why Nobody Wakes Up to a Polite Alarm* | `V1 -> V2 PRODUCT` | **CrewClock -> Bedlam** (Solo `zeedan27/bedlam`, evolved from team prototype `CrewClock`) | Audio-blind friend voice drops, `Block > Allow` RLS, Traitor Snooze, proof missions & Kotlin `AlarmManager` (`bedlam-blond.vercel.app`) |
| **05** | *Seeing Every Monitor Without Mirroring Yourself* | `SYSTEMS BUILD` | **Nudge for Windows** (Solo `zeedan27/nudge-win` · Private, 91 commits, `v0.2.0`) | Rust + Tauri v2 Dynamic Island across mixed-DPI displays, Win32 UIA+OCR, `WDA_EXCLUDEFROMCAPTURE` & Job-Object `faster-whisper` |
| **06** | *Replacing Binary Exam Rejections With Second Chances* | `V1 -> V2 REBUILD` | **SkillVerify** (`zeedan27/skillverify-platform` · CSE 4181 Team of 3; led Backend, Auth/RBAC & CV Engine) | PHP v1 -> NestJS 10 + React 18 monorepo, proctored quizzes, remedial grooming track, Puppeteer CV & `/verify/:slug` (`skillverify-iota.vercel.app`) |
| **07** | *Separating Real Street Emergencies From Panic Noise* | `V1 -> V2 CIVIC` | **Daak v2** (Solo `zeedan27/daak-app`, evolved from Firestore `Daak` v1) | 5s citizen SOS + 3-zone police dispatch desk, FastAPI 5-factor false-report triage & 1 km PostGIS corroboration (`daak-v2.vercel.app`) |
| **08** | *Teaching Agents to Heal Broken Web Integrations* | `AGENT INFRA` | **The Graft Suite** (Solo `apigraft`, `clientgraft`, `shotgraft`) | `GraftSpec` v1.0.0 self-healing SDK/MCP compiler (`G01`–`G16` grader), CDP client seam prober & offline OKLCH mockup engine |
| **09** | *Turning Dense Two-Column Papers Into Visual Intuition* | `AI LEARNING` | **Papyr, MindWeave & ML Essentials RAG** (Solo repos) | `PyMuPDF` band-barriers + AST-sandboxed 4-act Manim cinema (`papyr`), cited ELK.js graphs (`mindweave`) & FAISS+BM25 `booktabs` study desk |
| **10** | *Are "Gold-Standard" NLP Benchmarks Actually Golden?* | `FYDP RESEARCH` | **PERF 5-LLM Audit & S.C.O.P.E. / Reverse-Learn** (Collaborative FYDP `perf-llm-label-audit` + Solo agent skills) | Auditing 9 NLP datasets on Kaggle `2xT4` with a 5-LLM ensemble (`p_stance` `AGAINST`-bias finding) + gated AI engineering/study skills |

#### B. Flagship Systems Showcase (`#projects` — Real Previews & Screenshots)
Separates **actual shipped systems** from abstract skill animations. Features **6 flagship systems** paired with real UI screenshots / deterministic studio previews under `public/images/projects/`:
1. **`Bedlam`** — Live web studio (`https://bedlam-blond.vercel.app`) + Android `v0.1.0-beta.1` release (`zeedan27/bedlam`). *Preview source:* live `/browser` capture in Phase 2/3.
2. **`SkillVerify Platform`** — Live app (`https://skillverify-iota.vercel.app/`) (`zeedan27/skillverify-platform`, led Backend/Auth/CV). *Preview source:* existing local `shotgraft` showcase/raw screenshots in `D:\Projects\skillverify\docs\assets\`.
3. **`Daak v2`** — Live civic dispatch desk (`https://daak-v2.vercel.app/`) (`zeedan27/daak-app`). *Preview source:* live `/browser` capture in Phase 2/3.
4. **`Nudge for Windows`** — Rust + Tauri v2 screen-aware Dynamic Island companion (`Private Repo · 91 commits · Windows v0.2.0`). *Preview source:* accurate Dynamic Island / multi-monitor architecture composition rendered via `shotgraft` / clean SVG-backed UI preview with explicit `Private Repository` badge.
5. **`ApiGraft & The Graft Suite`** — Self-healing SDK & 16-rule graded MCP compiler + `shotgraft` + `clientgraft` (`zeedan27/apigraft`). *Preview source:* existing local `D:\Projects\apigraft\docs\banner.png` / `architecture.png` & `shotgraft` render.
6. **`MindWeave` (with `Papyr` companion link)** — Cited ELK.js spatial knowledge canvas (`zeedan27/mindweave`). *Preview source:* local workspace render / capture in Phase 2/3.

#### C. Repurposed Interactive Visualizations — "How I Engineer" (`#craft`)
Instead of pretending generic UI widgets are project screenshots, the 4 interactive animated micro-demos visually prove the core engineering habits listed on a CV:
1. **Critical Thinking & Edge-Case Review (`diff-review` interactive widget):** Inspecting a PR diff to catch subtle privacy/boundary bugs (e.g., enforcing audio-blind `security_invoker` projection and preserving source citations before layout mutation) before code ever merges.
2. **Systematic Debugging & Reproducible Gates (`terminal-run` interactive widget):** Reproducing failures deterministically from symptoms, executing fast-to-slow verification (`seam test -> build -> secret scan -> AST check`), and pinning root causes with regression tests.
3. **Systems Decomposition & Contract Modeling (`state-board` interactive widget):** Breaking ambiguous product ideas into explicit state machines, role permissions, and shared monorepo schemas (`@skillverify/shared`, `GraftSpec` v1.0.0, `Block > Allow` RLS).
4. **Execution Discipline & Ship Readiness (`ship-gates` interactive widget):** Interactive phase-gate tracker demonstrating specification lock, <=5-file TDD slices, WCAG/keyboard verification, and rollback-ready deployment.

#### D. Authentic Interactive n8n Workflow Canvas (`#workflows`)
Replaces abstract lane boxes with an **interactive n8n-style node-graph canvas** (dotted grid surface, typed trigger/LLM/tool/memory/database/action node cards, smooth cubic-bezier wires, animated data-packet pulses, and click-to-inspect node payload/role drawer) driven directly by the sanitized workflows in `https://github.com/zeedan27/n8n-automations` (HF Daily Papers -> Notion, Notion -> Supabase pgvector RAG, PostgreSQL NL SQL Agent, HITL Gmail Approval Agent), while supporting an optional `previewImage` field per workflow if raw editor screenshots are dropped into `public/images/workflows/` later.

### 3.3 Measurable Spec-Quality Thresholds ("Unit Tests for English")
- **Zero Open Ambiguities:** `0` `[NEEDS CLARIFICATION]` markers remain.
- **Simple English Bookshelf Narrative Rule (User Requirement):** Every page inside all 10 scenario books MUST be written in plain, everyday English so recruiters, peers, and non-specialists can immediately understand the real-world scenario, problem, and engineering thought process (avoid dense acronym chains or internal jargon; explain any necessary technical concept in one simple human phrase).
- **Open-Book & Page-Flip Behavior:**
  - Desktop/Tablet (`>= 768px`) renders an even-paged **2-page spread** (`Page 2k-1` left, `Page 2k` right); Mobile (`< 768px`) renders a **1-page sheet** (`Page m` of `N`) with identical content and zero horizontal scroll.
  - Page-turn animation uses hardware-accelerated CSS `transform: rotateY(...)` (`<= 480ms` duration); when `prefers-reduced-motion: reduce` is active, 3D rotation is disabled in favor of a `<= 120ms` opacity swap.
  - Modal accessibility: `role="dialog"`, `aria-modal="true"`, focus moves to the book reader close/pager control on open, `Tab` cycles inside the open book, `ArrowLeft` / `ArrowRight` turn pages, `Escape` or backdrop click closes the book and restores focus to the exact shelf book button that opened it.
- **5 UI States Covered:**
  1. *Initial / Loading:* Full SSR semantic fallback content in `index.html` before JS hydration; lazy preview images render crisp aspect-ratio skeleton frames (`aspect-ratio: 16 / 10`) with `0.00` layout shift (`CLS <= 0.02`).
  2. *Success / Interactive:* Full shelf filter, 2-page flip, interactive `#craft` micro-demos, and `#workflows` node inspection.
  3. *Empty (Filtered Shelf):* Selecting a shelf category filter with `0` matches displays an explicit empty-shelf message and a one-click `Show all 10 volumes` reset button.
  4. *Partial Error (Missing/Failed Preview Image):* `onerror` handler swaps any failed project/workflow image cleanly to a styled architectural spec card (`data-img-fallback="active"`)—never a broken browser image icon.
  5. *Fatal JS Disabled / Error:* Core bio, flagship links, CV download (`/cv/Zesrab-Tanjeel-Khan_CV.pdf`), and contact links remain readable and clickable from static HTML.
- **Viewport & Accessibility Bar:** `0px` horizontal overflow (`scrollWidth <= innerWidth`) across `1440x900`, `1024x768`, `820x1180`, `768x1024`, and `390x844`; WCAG 2.1 AA contrast (`>= 4.5:1` body text, `>= 3.0:1` large display & UI boundaries); `>= 44x44px` tap targets on controls outside prose; zero em-dashes (`\u2014`) in user-facing copy.

---

## 4. T1 Threat Sketch (Cycle 03)
| Asset / Boundary | Threat / Vector | Mitigation |
|---|---|---|
| **Live Production (`main`) & `dev` Staging** | Unfinished full-redesign CSS/DOM refactoring accidentally deploying to `zesrab.pages.dev` or blocking `dev` hotfixes. | Isolate all Cycle 03 commits on branch `redesign/cycle-03` (`redesign-cycle-03.zesrab.pages.dev`); never merge to `dev` or `main` without explicit post-Gate-2 user instruction. |
| **Private Repositories (`nudge-win`, `design-vault`)** | Leaking private source snippets, internal endpoints, local absolute filesystem paths (`D:\...`, `C:\Users\...`), or tokens while showcasing private builds. | Publish only high-level public architecture summaries and sanitized UI mockups; enforce `visibility: "private"` (`repoUrl: null`) so visitors never hit dead/unauthorized links and tests scan `src/` + `index.html` for leaked local paths. |
| **n8n Workflow Graph Data (`zeedan27/n8n-automations`)** | Accidental inclusion of `credentials`, `instanceId`, `webhookId`, or bearer keys when deriving `#workflows` interactive node graphs. | Derive topology strictly from already-sanitized `zeedan27/n8n-automations` workflows (`6/6 PASS`) and run `gitleaks` before every push. |
| **Client DOM Rendering (`#stories`, `#craft`, `#workflows`)** | DOM XSS via unescaped string interpolation or reverse-tabnabbing on external `target="_blank"` anchors. | Escape all dynamic fields via `escapeHtml()`, build SVG node coordinates from validated numbers only, keep `public/_headers` (`nosniff`, `SAMEORIGIN`, `Referrer-Policy`), and enforce `rel="noopener noreferrer"` on external links. |

---

## 5. Backlog (Future Cycles)
| ID | Type | Item | Priority / Revisit Trigger | Target Track |
|---|---|---|---|---|
| `B-01` | Debt | Optional ESLint/Prettier config (`devDependencies` only) | Revisit only if JS module count exceeds ~20 files | Track C |
| `B-02` | Config | Optional global `~/.gemini/antigravity-cli/settings.json` permission template (`config-templates.md` §1) and upstream `config-templates.md` §2 bracket patch | On explicit user request | Ops |
| `B-03` | Feature | Add dedicated interactive video/MP4 reel modal for `Papyr` Manim renders or `Nudge` screen tours | When short `< 5 MB` WebM clips are recorded | Track A |
| `B-04` | Ops | Mirror `.agents/hooks.json` & SHA-pinned `gitleaks` CI to companion repo `D:\Tasks\n8n-automations` | Next time new n8n blueprints are imported | Track C |
| `B-05` | Ops | Optional `.github/workflows/check.yml` hardening (`pull-requests: read` on `gitleaks` job if repo ever goes private, `actions/setup-node` pin, `persist-credentials: false`, `timeout-minutes`) | Requires explicit user approval (protected config) | Ops |
| `B-06` | Debt | Optional `#workflows` CSSOM migration to drop `style-src-attr 'unsafe-inline'` in `public/_headers`, plus minor polish (`heroSpotlight.js` reduced-motion `pointerleave` + `error` handler, `scenarioBookshelf.js` focus-scroll return-ghost guard & resize focus preservation, `engineeringCraft.js` diff header stat alignment, unused `.craft-*` selectors) | Post-Cycle-03 polish pass | Track C |
