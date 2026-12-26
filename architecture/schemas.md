# Data Schemas & Deterministic Contracts (`src/data/portfolioData.js` — Cycle 03 Locked)

Single authoritative schema contract for Cycle 03 (`redesign/cycle-03`). Every UI module consumes validated structures from `src/data/portfolioData.js` with zero placeholder copy, zero em-dashes (`\u2014`), zero leaked local filesystem paths (`C:\`, `D:\`), and zero hardcoded raw hex colors inside data objects (visual colors map strictly through semantic `DESIGN.md` CSS tokens locked in Subphase 1B).

---

## 1. Navigation & Spotlight Hero (`navLinks`, `heroData`)
Preserves the signature dual-portrait **Spotlight Hero** (`/images/front.jpg` + `/images/back.jpg`) while updating navigation anchors for the redesigned portfolio flow:

```ts
interface NavLink {
  label: string; // e.g., "About", "Stories", "Projects", "Craft", "Workflows"
  href: `#${string}`;
}

interface HeroConfig {
  logoName: string;
  notice: string; // e.g., "UIU CSE (Data Science Major) · 3.95 CGPA · CSE UGA"
  headline: string;
  description: string;
  primaryCta: { label: "Download CV"; href: "/cv/Zesrab-Tanjeel-Khan_CV.pdf"; external: true };
  secondaryCta: { label: string; href: "#stories" };
  frontImage: "/images/front.jpg";
  backImage: "/images/back.jpg";
  stats: Array<{ label: string; value: string }>; // Exactly 3 concise telemetry facts
}
```

---

## 2. Academic, Teaching & Research Profile (`aboutData`)
```ts
interface AboutData {
  heading: string;
  summary: string;
  education: {
    institution: "United International University (UIU)";
    degree: "B.Sc. in Computer Science and Engineering";
    major: "Major in Data Science";
    period: string; // "Oct 2022 - Present (Expected Feb 2027)"
    cgpa: "3.95 / 4.00";
    prior: string;  // "HSC (Saint Joseph) & SSC (JESC): GPA 5.00 / 5.00"
  };
  workExperience: {
    role: "Undergraduate Assistant (UGA)";
    organization: "Dept. of CSE, United International University";
    period: "Sep 2024 - Present";
    courses: string[];    // 6 core CSE lab courses
    highlights: string[]; // >= 2 scannable teaching & mentorship bullets
  };
  research: {
    title: "Are NLP Gold Standards Truly Golden?";
    status: string;       // "In progress (FYDP)"
    repoUrl: string | null; // null when private (Private FYDP Repo badge)
    supervisor: "Asst. Prof. Md. Tarek Hasan, UIU";
    pipeline: string;     // "PERF (Frozen 5-LLM Zero-Shot Ensemble on Kaggle 2xT4)"
    datasets: string[];   // 9 audited NLP benchmarks (sst5, goemotions, hatexplain, liar2, reuters21578, clinc150, isarcasm, mnli, p_stance)
    models: string[];     // 5 ensemble models (Qwen3-8B, granite-4.2-8b, Ministral-3-8B, Olmo-3-7B, Llama-3.1-8B)
    summary: string;
    certification: string; // "IBM Data Science Foundations (May 2024)"
  };
}
```

---

## 3. Tactile Scenario Bookshelf & 2-Page Open Book (`scenarioBooks`)
Models the **10 front-facing hardcover books** across 2 shelf ledges (`shelfRow: 1 | 2`) and the **realistic 2-page paper spread reader** with 3D page-turn transitions:

```ts
type BookCategory =
  | "Hackathon"
  | "Contest Prelim"
  | "v1 -> v2 Rebuild"
  | "Systems Build"
  | "Agent Infra"
  | "AI Learning"
  | "FYDP Research";

type BookCoverTone =
  | "forest"
  | "indigo"
  | "teal"
  | "plum"
  | "slate"
  | "ochre"
  | "oxblood"
  | "cobalt"
  | "sage"
  | "obsidian"; // Mapped strictly via CSS `[data-book-tone="<tone>"]` tokens in DESIGN.md

type BookEmblemKind =
  | "voice-ledger"
  | "query-grid"
  | "clinical-pulse"
  | "alarm-wave"
  | "multi-monitor"
  | "credential-seal"
  | "spatial-radar"
  | "graft-dag"
  | "cinema-frames"
  | "ensemble-consensus";

interface BookPage {
  pageNumber: number; // 1-indexed sequential integer (1..N, where N is even: 6 or 8)
  chapterLabel: string; // Running header / section tag (e.g., "CHAPTER I · THE BAZAAR REALITY")
  heading: string;
  body: string;         // Grounded storytelling paragraph(s) without em-dashes
  callout?: {
    label: string;      // e.g., "TURNING POINT", "TRADE-OFF", "ARCHITECTURE BET", "KEY FINDING"
    items: string[];    // 2–4 crisp structured proof lines or steps
  };
  footnote: string;     // Concrete decision, schema rule, or real outcome anchor at bottom of page
}

interface ScenarioBook {
  id: string;
  volumeCode: string;      // "VOL. 01" .. "VOL. 10"
  shelfRow: 1 | 2;         // 5 books on shelfRow 1, 5 books on shelfRow 2
  category: BookCategory;
  coverTone: BookCoverTone;
  emblem: BookEmblemKind;
  scenarioTitle: string;   // Front-cover human story title (e.g., "One Spoken Sentence Over a Paper Khata")
  projectImprint: string;  // Bottom-of-cover imprint (e.g., "Koto-Baki · Gemma Hackathon '26")
  year: string;
  attribution: string;     // Explicit solo vs. collaborative role (e.g., "Team build · Gemma Hackathon '26", "Solo build", "Team of 3 · Led Backend, Auth & CV")
  visibility: "public" | "private" | "team-public";
  repoUrl: string | null;  // Null when visibility === "private" (never dead 404 link)
  liveUrl?: string;
  stack: string[];
  pages: BookPage[];       // Must contain an EVEN count (6 or 8 pages = 3 or 4 desktop 2-page spreads)
}
```

---

## 4. Flagship Systems Showcase (`flagshipProjectsData` — Real UI Previews)
Decouples shipped projects from generic code/terminal widgets. Every card pairs verified project facts with a **real screenshot or deterministic studio mockup** in `public/images/projects/`:

```ts
interface FlagshipProject {
  id: string;
  name: string;            // e.g., "Bedlam", "SkillVerify", "Daak v2", "Nudge", "ApiGraft Suite", "MindWeave"
  tagline: string;         // Concise sentence-case value proposition
  description: string;
  previewImage: `/images/projects/${string}`; // Verified local WebP/PNG asset path
  previewAlt: string;      // Descriptive alt text of the actual interface shown
  previewCaption: string;  // Short frame caption (e.g., "3-zone police command desk & 1 km PostGIS corroboration")
  visibility: "public" | "private";
  roleBadge: string;       // e.g., "Solo · Web + Android Beta", "Team of 3 · Led Backend & Auth", "Private · 91 Commits · Win v0.2"
  repoUrl: string | null;  // Null for private repos
  liveUrl?: string;        // Verified live URL where deployed (bedlam, skillverify, daak-v2)
  companionLink?: { label: string; url: string }; // Optional sibling link (e.g., Papyr or ShotGraft)
  stack: string[];
}
```

---

## 5. Repurposed Interactive Skill Visualizations — "How I Engineer" (`engineeringCraftData`)
Expresses the core engineering competencies people normally only claim as CV text, using **4 interactive live UI micro-demos**:

```ts
type CraftFragmentKind = "diff-review" | "terminal-run" | "state-board" | "ship-gates";

interface CraftSkillCard {
  id: string;
  skillLabel: string;       // e.g., "Critical Thinking & Code Review"
  cvBuzzwordReplaced: string; // e.g., "Replaces saying 'detail-oriented problem solver' on a CV"
  headline: string;         // Action-first engineering principle
  description: string;
  fragmentKind: CraftFragmentKind;
  loop: boolean;            // At most 1 card runs an auto-loop (with accessible pause toggle)
  interactiveSpec: Record<string, unknown>; // Deterministic state payload driving the interactive demo
}
```

---

## 6. Authentic Interactive n8n Workflow Canvas (`workflowsSection`)
Drives an interactive node-graph canvas (typed n8n nodes, bezier edges, animated execution pulses, click-to-inspect node detail) from sanitized `zeedan27/n8n-automations` workflows, with optional static screenshot override:

```ts
type WorkflowNodeKind = "trigger" | "ai" | "tool" | "memory" | "data" | "action";

interface WorkflowCanvasNode {
  id: string;
  label: string;        // e.g., "Schedule Trigger", "OpenAI Summarizer", "Supabase pgvector"
  sub: string;          // Short node subtitle (e.g., "Daily 08:00", "gpt-4o-mini", "Upsert chunks")
  kind: WorkflowNodeKind;
  icon: `/assets/icons/${string}.svg`;
  col: number;          // Deterministic grid column (0..4) for responsive SVG/DOM layout
  row: number;          // Deterministic lane row (-1, 0, 1)
  inspectorNote: string; // Shown in node detail bar when user clicks/focuses the node
}

interface WorkflowCanvasEdge {
  from: string;         // Source node id
  to: string;           // Target node id
  branchLabel?: string; // Optional port label (e.g., "Approved", "Tool", "Memory")
}

interface WorkflowBlueprint {
  id: string;
  name: string;
  category: string;
  tag: string;
  summary: string;
  workflowPath: string; // Relative path inside https://github.com/zeedan27/n8n-automations
  previewImage?: `/images/workflows/${string}`; // Optional real n8n screenshot override
  nodes: WorkflowCanvasNode[]; // >= 5 authentic nodes matching the sanitized JSON graph
  edges: WorkflowCanvasEdge[];
}

interface WorkflowsSection {
  repoUrl: "https://github.com/zeedan27/n8n-automations";
  items: WorkflowBlueprint[]; // 4 curated workflows
}
```

---

## 7. Capabilities, Curated Public Archive & Contact (`skillsData`, `archiveRepos`, `contactData`)
- **`skillsData` (`CapabilityCategory[]`):** 5 structured rows covering *Languages*, *Systems, Desktop & Mobile* (`Rust`, `Tauri v2`, `Kotlin`, `Expo`, `WXT MV3`), *Full-Stack & Databases* (`Next.js 16`, `NestJS 10`, `FastAPI`, `PostgreSQL/PostGIS/pgvector`, `MongoDB`), *AI, RAG & LLM Evaluation* (`PERF 5-LLM Ensemble`, `FAISS + BM25`, `Manim`, `MCP SDK`), and *Tooling & Verification* (`Git`, `Docker`, `n8n`, `Cloudflare`, `Playwright/CDP`, `Gitleaks`).
- **`archiveRepos` (`ArchiveRepo[]`):** Curated high-signal public `@zeedan27` repositories not already primary cards in `#projects` (e.g., `papyr`, `shotgraft`, `ml-essentials-pdf-rag`, `reverse-learn`, `emailnator-extension`, `ShishuCare`, `scope-skill`, `baton-pass-skill`, `n8n-automations`, `rea-web-skill`), strictly omitting private (`perf-llm-label-audit`, `clientgraft`, `android-pilot-mcp`, `nudge-win`), redirecting (`skillverify-platform`), deprecated (`SkillVerify-Deprecated`, `Daak`), empty (`Lakkhya`, `Aftersound`), practice (`neetcode-submissions`), and profile-utility (`zeedan27`) repos.
- **`contactData` (`ContactData`):** Closing CTA, `email: "ztkhan000@gmail.com"`, `phone: "+880 1738-262554"`, `location: "Mohammadpur, Dhaka"`, `githubUrl`, `linkedinUrl`, and `cvPdfUrl: "/cv/Zesrab-Tanjeel-Khan_CV.pdf"`.

---

## 8. Behavioral Requirements (`WHEN -> THEN`) & Invariants
1. **Even-Spread Book Invariant:** Every `ScenarioBook.pages` array MUST have an even length (`pages.length % 2 === 0` and `pages.length >= 6`) with sequential `pageNumber` values `1..N`.
   - `WHEN` viewport width is `>= 768px` and spread index `s` (`0 <= s < N/2`) is active -> `THEN` the open book displays `pages[2*s]` on the left leaf and `pages[2*s + 1]` on the right leaf, advancing with a 3D `rotateY` page-flip transition (or instant crossfade when `prefers-reduced-motion: reduce`).
   - `WHEN` viewport width is `< 768px` -> `THEN` the open book switches cleanly to single-page mode (`1` page per turn, `1..N`) with zero horizontal overflow.
2. **Modal Focus & Keyboard Invariant:**
   - `WHEN` a user activates any `.book-card` on the shelf -> `THEN` the shelf background blurs/dims (`data-book-open="true"`), keyboard focus moves inside the open-book dialog, `ArrowRight`/`ArrowLeft` turn pages within bounds, and pressing `Escape` or clicking the backdrop/close button closes the book and returns focus to the triggering `.book-card`.
3. **Private-Repository Link Safety Invariant:**
   - `WHEN` `visibility === "private"` -> `THEN` `repoUrl` MUST be `null` and the UI renders an explicit `Private repo` badge instead of a broken/404 GitHub anchor.
4. **Preview Asset Fallback Invariant:**
   - `WHEN` a `FlagshipProject.previewImage` exists in `src/data/portfolioData.js` -> `THEN` the file MUST exist on disk under `public/` (`size > 50` bytes) AND its `<img>` element MUST wire a deterministic fallback state (`data-img-fallback`) if network loading fails at runtime.
5. **Copy, Plain-English Narrative & Security Hygiene Invariant:**
   - Every `BookPage.heading`, `BookPage.body`, `callout`, and `footnote` inside `scenarioBooks` MUST be written in clear, simple English so non-specialists can immediately follow the scenario and developer thought process (no acronym-heavy jargon walls; translate technical mechanisms into plain cause-and-effect language).
   - Zero `\u2014` em-dashes, zero `"lorem ipsum"` / `TODO` placeholders, zero local host paths (`C:\`, `D:\`, `/Users/`), and `escapeHtml()` enforced on every interpolated HTML string.
