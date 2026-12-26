import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  navLinks,
  heroData,
  aboutData,
  scenarioBooks,
  flagshipProjectsData,
  engineeringCraftData,
  workflowsSection,
  skillsData,
  archiveRepos,
  contactData
} from "../src/data/portfolioData.js";
import { escapeHtml, safeHref, padTwo } from "../src/utils/html.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

const PRIVATE_OR_REDIRECTING_SLUGS = [
  "perf-llm-label-audit",
  "clientgraft",
  "android-pilot-mcp",
  "nudge-win",
  "skillverify-platform"
];

const EXCLUDED_ARCHIVE_REPOS = [
  "perf-llm-label-audit",
  "clientgraft",
  "android-pilot-mcp",
  "nudge-win",
  "SkillVerify-Deprecated",
  "Daak",
  "Lakkhya",
  "Aftersound",
  "neetcode-submissions",
  "llm-prompt-injection-eval",
  "zeedan27",
  "skillverify-platform"
];

test("S.C.O.P.E. governance and Cycle 03 law documentation exist and stay aligned", () => {
  const requiredDocs = [
    "AGENTS.md",
    "PRODUCT.md",
    "DESIGN.md",
    "task_plan.md",
    "findings.md",
    "progress.md",
    ".gitignore",
    ".env.example",
    "architecture/schemas.md",
    "architecture/decisions.md",
    "architecture/maintenance.md",
    "architecture/frontend-motion.md"
  ];

  for (const relPath of requiredDocs) {
    const absPath = path.join(rootDir, relPath);
    assert.ok(fs.existsSync(absPath), `Missing S.C.O.P.E. file: ${relPath}`);
    assert.ok(fs.statSync(absPath).size > 0, `Empty S.C.O.P.E. file: ${relPath}`);
  }

  const agentsText = fs.readFileSync(path.join(rootDir, "AGENTS.md"), "utf8");
  assert.ok(!agentsText.startsWith("---"), "AGENTS.md must not start with YAML frontmatter");
  assert.ok(agentsText.split(/\r?\n/).length <= 150, "AGENTS.md must stay under 150 lines");

  const decisionsText = fs.readFileSync(path.join(rootDir, "architecture/decisions.md"), "utf8");
  assert.ok(decisionsText.includes("ADR-007"), "architecture/decisions.md must record ADR-007");

  const schemasText = fs.readFileSync(path.join(rootDir, "architecture/schemas.md"), "utf8");
  assert.ok(schemasText.includes('"ochre"'), "schemas.md BookCoverTone must use ochre");
  assert.ok(!schemasText.includes('"olive"'), "schemas.md BookCoverTone must not contain stale olive token");
});

test("Core public assets and all 6 flagship WebP preview plates exist", () => {
  const requiredPublic = [
    "public/images/front.jpg",
    "public/images/back.jpg",
    "public/images/share.jpg",
    "public/cv/Zesrab-Tanjeel-Khan_CV.pdf",
    "public/_headers",
    "public/favicon.svg",
    "public/images/projects/bedlam.webp",
    "public/images/projects/skillverify.webp",
    "public/images/projects/daak-v2.webp",
    "public/images/projects/nudge.webp",
    "public/images/projects/apigraft.webp",
    "public/images/projects/mindweave.webp"
  ];

  for (const relPath of requiredPublic) {
    const absPath = path.join(rootDir, relPath);
    assert.ok(fs.existsSync(absPath), `Missing public asset: ${relPath}`);
    assert.ok(fs.statSync(absPath).size > 50, `Unexpectedly small asset: ${relPath}`);
  }

  const removedDuplicates = [
    "front.jpg",
    "front.jpeg",
    "back.jpg",
    "public/front.jpg",
    "public/front.jpeg",
    "public/back.jpg",
    "public/share.jpg",
    "public/Zesrab-Tanjeel-Khan_CV.pdf",
    "public/cv.html",
    "public/cv/cv.html"
  ];

  for (const relPath of removedDuplicates) {
    assert.ok(!fs.existsSync(path.join(rootDir, relPath)), `Unarranged/duplicate file should not exist: ${relPath}`);
  }
});

test("src/utils/html.js escapes XSS payloads, validates URLs, and pads digits", () => {
  assert.equal(
    escapeHtml('<script>alert("x" & \'y\')</script>'),
    "&lt;script&gt;alert(&quot;x&quot; &amp; &#39;y&#39;)&lt;/script&gt;"
  );
  assert.equal(escapeHtml(null), "");
  assert.equal(escapeHtml(undefined), "");

  assert.equal(safeHref("https://github.com/zeedan27"), "https://github.com/zeedan27");
  assert.equal(safeHref("/cv/Zesrab-Tanjeel-Khan_CV.pdf"), "/cv/Zesrab-Tanjeel-Khan_CV.pdf");
  assert.equal(safeHref("#stories"), "#stories");
  assert.equal(safeHref("mailto:ztkhan000@gmail.com"), "mailto:ztkhan000@gmail.com");

  assert.equal(safeHref("javascript:alert(1)"), null);
  assert.equal(safeHref("  JAVASCRIPT:alert(1)"), null);
  assert.equal(safeHref("data:text/html,<script>x</script>"), null);
  assert.equal(safeHref("//evil.example/phish"), null);
  assert.equal(safeHref("/\\evil.example/phish"), null);
  assert.equal(safeHref("/ok\nheader"), null);

  assert.equal(padTwo(1), "01");
  assert.equal(padTwo(9), "09");
  assert.equal(padTwo(10), "10");
});

test("heroData and navLinks match Cycle 03 identity and Spotlight Reveal", () => {
  assert.deepEqual(
    navLinks.map((n) => n.label),
    ["About", "Stories", "Projects", "Craft", "Workflows"]
  );
  assert.deepEqual(
    navLinks.map((n) => n.href),
    ["#about", "#stories", "#projects", "#craft", "#workflows"]
  );

  assert.equal(heroData.frontImage, "/images/front.jpg");
  assert.equal(heroData.backImage, "/images/back.jpg");
  assert.equal(heroData.primaryCta.label, "Download CV");
  assert.equal(heroData.primaryCta.href, "/cv/Zesrab-Tanjeel-Khan_CV.pdf");
  assert.equal(heroData.secondaryCta.href, "#stories");
  assert.equal(heroData.stats.length, 3);
  assert.ok(heroData.notice.includes("CSE") && heroData.notice.includes("Data Science"));
  assert.ok(!heroData.notice.includes("B.Sc. in Data Science"));
});

test("aboutData matches verified UIU education, 6-course UGA, and 9-dataset private PERF FYDP", () => {
  assert.equal(aboutData.education.degree, "B.Sc. in Computer Science and Engineering");
  assert.equal(aboutData.education.major, "Major in Data Science");
  assert.equal(aboutData.education.cgpa, "3.95 / 4.00");
  assert.equal(aboutData.workExperience.courses.length, 6);
  assert.ok(aboutData.workExperience.highlights.length >= 2);
  assert.equal(aboutData.research.title, "Are NLP Gold Standards Truly Golden?");
  assert.equal(aboutData.research.repoUrl, null);
  assert.deepEqual(aboutData.research.datasets, [
    "sst5",
    "goemotions",
    "hatexplain",
    "liar2",
    "reuters21578",
    "clinc150",
    "isarcasm",
    "mnli",
    "p_stance"
  ]);
  assert.equal(aboutData.research.models.length, 5);
  assert.ok(aboutData.research.certification.includes("IBM"));
});

test("scenarioBooks defines 10 clothbound volumes with even plain-English spreads and safe links", () => {
  assert.equal(scenarioBooks.length, 10);
  assert.equal(scenarioBooks.filter((b) => b.shelfRow === 1).length, 5);
  assert.equal(scenarioBooks.filter((b) => b.shelfRow === 2).length, 5);

  const allowedTones = ["forest", "cobalt", "oxblood", "ochre", "slate", "indigo", "plum", "teal", "sage", "obsidian"];
  const tones = new Set(scenarioBooks.map((b) => b.coverTone));
  assert.equal(tones.size, 10, "All 10 coverTone values must be unique");
  for (const tone of allowedTones) {
    assert.ok(tones.has(tone), `Missing coverTone: ${tone}`);
  }

  const hackathons = scenarioBooks.filter((b) => b.category === "Hackathon" || b.category === "Contest Prelim");
  const rebuilds = scenarioBooks.filter((b) => b.category === "v1 -> v2 Rebuild");
  const systemsAi = scenarioBooks.filter(
    (b) => b.category === "Systems Build" || b.category === "Agent Infra" || b.category === "AI Learning"
  );
  const research = scenarioBooks.filter((b) => b.category === "FYDP Research");

  assert.equal(hackathons.length, 3);
  assert.equal(rebuilds.length, 3);
  assert.equal(systemsAi.length, 3);
  assert.equal(research.length, 1);

  for (const book of scenarioBooks) {
    assert.ok(book.pages.length >= 6 && book.pages.length % 2 === 0, `${book.id} must have even pages >= 6`);
    book.pages.forEach((page, idx) => {
      assert.equal(page.pageNumber, idx + 1, `${book.id} page numbers must be sequential`);
      assert.ok(page.chapterLabel && page.heading && page.footnote, `${book.id} page ${idx + 1} missing fields`);
      assert.ok(page.body.length >= 60, `${book.id} page ${idx + 1} body too short`);
    });

    if (book.visibility === "private") {
      assert.equal(book.repoUrl, null, `Private book ${book.id} must have repoUrl: null`);
    } else {
      assert.ok(book.repoUrl && book.repoUrl.startsWith("https://github.com/"), `Public book ${book.id} needs GitHub URL`);
      for (const badSlug of PRIVATE_OR_REDIRECTING_SLUGS) {
        assert.ok(!book.repoUrl.includes(badSlug), `Book ${book.id} links to private/redirecting repo: ${badSlug}`);
      }
    }
  }
});

test("flagshipProjectsData defines 6 real preview plates with safe links", () => {
  assert.deepEqual(
    flagshipProjectsData.map((p) => p.id),
    ["bedlam", "skillverify", "daak-v2", "nudge-win", "apigraft", "mindweave"]
  );

  for (const proj of flagshipProjectsData) {
    assert.ok(proj.previewImage.startsWith("/images/projects/"), `${proj.id} previewImage must live under /images/projects/`);
    const absImg = path.join(rootDir, "public", proj.previewImage.slice(1));
    assert.ok(fs.existsSync(absImg), `Missing preview plate: ${proj.previewImage}`);
    assert.ok(fs.statSync(absImg).size > 50, `Preview plate too small: ${proj.previewImage}`);
    assert.ok(proj.previewAlt && proj.previewCaption && proj.roleBadge);
  }

  const nudge = flagshipProjectsData.find((p) => p.id === "nudge-win");
  assert.equal(nudge.visibility, "private");
  assert.equal(nudge.repoUrl, null);

  const skillverify = flagshipProjectsData.find((p) => p.id === "skillverify");
  assert.equal(skillverify.repoUrl, "https://github.com/zeedan27/skillverify");
});

test("engineeringCraftData defines 4 interactive skill proofs with at most 1 auto-loop", () => {
  assert.equal(engineeringCraftData.length, 4);
  assert.deepEqual(
    engineeringCraftData.map((c) => c.fragmentKind),
    ["diff-review", "terminal-run", "state-board", "ship-gates"]
  );

  const loopCount = engineeringCraftData.filter((c) => c.loop === true).length;
  assert.ok(loopCount <= 1, "At most 1 craft card may auto-loop");

  for (const card of engineeringCraftData) {
    assert.ok(card.skillLabel && card.cvBuzzwordReplaced && card.headline && card.description);
    assert.ok(card.interactiveSpec && Object.keys(card.interactiveSpec).length > 0);
  }
});

test("workflowsSection defines 4 authentic sanitized n8n blueprints with valid icons and edges", () => {
  assert.equal(workflowsSection.repoUrl, "https://github.com/zeedan27/n8n-automations");
  assert.equal(workflowsSection.items.length, 4);

  const validKinds = new Set(["trigger", "ai", "tool", "memory", "data", "action"]);
  for (const wf of workflowsSection.items) {
    assert.ok(wf.workflowPath && wf.workflowPath.endsWith(".json"));
    assert.ok(wf.nodes.length >= 5, `${wf.id} must have >= 5 nodes`);
    assert.ok(wf.edges.length >= 4, `${wf.id} must have >= 4 edges`);

    const nodeIds = new Set(wf.nodes.map((n) => n.id));
    for (const node of wf.nodes) {
      assert.ok(validKinds.has(node.kind), `Invalid node kind in ${wf.id}: ${node.kind}`);
      assert.ok(node.icon.startsWith("/assets/icons/"));
      assert.ok(fs.existsSync(path.join(rootDir, "public", node.icon.slice(1))), `Missing node icon: ${node.icon}`);
      assert.ok(node.inspectorNote && node.inspectorNote.length > 10);
    }

    for (const edge of wf.edges) {
      assert.ok(nodeIds.has(edge.from), `${wf.id} edge from missing node: ${edge.from}`);
      assert.ok(nodeIds.has(edge.to), `${wf.id} edge to missing node: ${edge.to}`);
    }
  }
});

test("skillsData, archiveRepos, contactData, and hygiene scan pass Cycle 03 standards", () => {
  assert.equal(skillsData.length, 5);
  for (const row of skillsData) {
    for (const item of row.icons) {
      assert.ok(fs.existsSync(path.join(rootDir, "public", item.icon.slice(1))), `Missing skill icon: ${item.icon}`);
    }
  }

  assert.deepEqual(
    archiveRepos.map((r) => r.name),
    [
      "papyr",
      "shotgraft",
      "ml-essentials-pdf-rag",
      "reverse-learn",
      "emailnator-extension",
      "ShishuCare",
      "scope-skill",
      "baton-pass-skill",
      "n8n-automations",
      "rea-web-skill"
    ]
  );

  for (const excluded of EXCLUDED_ARCHIVE_REPOS) {
    assert.ok(!archiveRepos.some((r) => r.name === excluded), `Excluded repo leaked into archiveRepos: ${excluded}`);
  }

  assert.equal(contactData.email, "ztkhan000@gmail.com");
  assert.equal(contactData.cvPdfUrl, "/cv/Zesrab-Tanjeel-Khan_CV.pdf");

  const serializedData = JSON.stringify({
    navLinks,
    heroData,
    aboutData,
    scenarioBooks,
    flagshipProjectsData,
    engineeringCraftData,
    workflowsSection,
    skillsData,
    archiveRepos,
    contactData
  });

  const filesToScan = [
    ["serializedData", serializedData],
    ["index.html", fs.readFileSync(path.join(rootDir, "index.html"), "utf8")],
    ["src/utils/html.js", fs.readFileSync(path.join(rootDir, "src/utils/html.js"), "utf8")],
    ["src/styles/tokens.css", fs.readFileSync(path.join(rootDir, "src/styles/tokens.css"), "utf8")],
    ["src/main.js", fs.readFileSync(path.join(rootDir, "src/main.js"), "utf8")],
    ["src/components/heroSpotlight.js", fs.readFileSync(path.join(rootDir, "src/components/heroSpotlight.js"), "utf8")]
  ];

  for (const [label, content] of filesToScan) {
    assert.ok(!content.includes("\u2014"), `${label} must contain zero em-dashes`);
    assert.ok(!content.toLowerCase().includes("lorem ipsum"), `${label} must contain zero lorem ipsum`);
    assert.ok(!/\bTODO\b/.test(content), `${label} must contain zero TODO placeholders`);
    assert.ok(!/[A-Za-z]:\\/.test(content), `${label} must not leak Windows absolute paths`);
    assert.ok(!/\/Users\//.test(content), `${label} must not leak macOS absolute paths`);
  }
});

test("Cycle 03 HTML shell, tokens.css, and Spotlight canvas blend seamlessly", () => {
  const html = fs.readFileSync(path.join(rootDir, "index.html"), "utf8");
  const tokensCss = fs.readFileSync(path.join(rootDir, "src/styles/tokens.css"), "utf8");
  const spotSrc = fs.readFileSync(path.join(rootDir, "src/components/heroSpotlight.js"), "utf8");

  assert.ok(html.includes("Bricolage+Grotesque") || html.includes("Bricolage Grotesque"));
  assert.ok(html.includes("Schibsted+Grotesk") || html.includes("Schibsted Grotesk"));
  assert.ok(html.includes("JetBrains+Mono") || html.includes("JetBrains Mono"));
  assert.ok(html.includes('href="/images/front.jpg"'));
  assert.ok(html.includes('href="/images/back.jpg"'));
  assert.ok(html.includes('content="/images/share.jpg"'));
  assert.ok(!/<script(?![^>]*src=)/i.test(html), "index.html must contain zero inline <script> blocks");
  assert.ok(!html.includes("/assets/system.css"), "index.html must drop legacy /assets/system.css");
  assert.ok(!html.includes("/assets/system.js"), "index.html must drop legacy /assets/system.js");
  assert.ok(html.includes('<script type="module" src="/src/main.js"></script>'));

  const requiredMounts = [
    "hero-spotlight-canvas",
    "about-mount",
    "stories-mount",
    "projects-mount",
    "craft-mount",
    "workflows-mount",
    "stack-mount",
    "contact-mount"
  ];
  for (const id of requiredMounts) {
    assert.ok(html.includes(`id="${id}"`), `index.html missing mount #${id}`);
  }
  assert.ok(html.includes("/cv/Zesrab-Tanjeel-Khan_CV.pdf"));
  assert.ok(html.includes("https://github.com/zeedan27"));
  assert.ok(html.includes("ztkhan000@gmail.com"));

  const requiredTokens = [
    "--ground-void: #080d0e",
    "--ground-press: #111714",
    "--ground-paper: #f3efe6",
    "--book-ivory: #f7f4ec",
    "--accent-vermilion: #c84b31",
    ":focus-visible",
    "prefers-reduced-motion"
  ];
  for (const tok of requiredTokens) {
    assert.ok(tokensCss.includes(tok), `tokens.css missing: ${tok}`);
  }
  for (const tone of ["forest", "cobalt", "oxblood", "ochre", "slate", "indigo", "plum", "teal", "sage", "obsidian"]) {
    assert.ok(tokensCss.includes(`[data-book-tone="${tone}"]`), `tokens.css missing tone: ${tone}`);
  }

  assert.ok(spotSrc.includes("#080d0e"), "heroSpotlight.js must fill void background with #080d0e");
  assert.ok(!spotSrc.includes("#0a0d14"), "heroSpotlight.js must drop stale #0a0d14 fill");
});
