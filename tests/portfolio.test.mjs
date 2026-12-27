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
import { escapeHtml, safeHref, safeHttpsHref, safeAssetPath, safeCvHref, padTwo } from "../src/utils/html.js";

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
    "public/robots.txt",
    "public/sitemap.xml",
    "public/favicon.svg",
    "public/icons-credits.json",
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
  assert.equal(safeHref("/\u00a0/evil.example/phish"), null);
  assert.equal(safeHref("https:\\\\evil.example"), null);
  assert.equal(safeHref("https:/\\evil.example"), null);
  assert.equal(safeHref("https:evil.example"), null);
  assert.equal(safeHref("https://user:pass@example.com/"), null);
  assert.equal(safeHref("/ok\nheader"), null);

  assert.equal(safeHttpsHref("https://github.com/zeedan27"), "https://github.com/zeedan27");
  assert.equal(safeHttpsHref("http://github.com/zeedan27"), null);
  assert.equal(safeHttpsHref("mailto:ztkhan000@gmail.com"), null);
  assert.equal(safeHttpsHref("tel:+8801738262554"), null);
  assert.equal(safeHttpsHref("/cv/Zesrab-Tanjeel-Khan_CV.pdf"), null);
  assert.equal(safeHttpsHref("#stories"), null);

  assert.equal(safeAssetPath("/images/projects/bedlam.webp"), "/images/projects/bedlam.webp");
  assert.equal(safeAssetPath("/icons/n8n.svg"), "/icons/n8n.svg");
  assert.equal(safeAssetPath("#top"), null);
  assert.equal(safeAssetPath("mailto:probe@example.com"), null);
  assert.equal(safeAssetPath("https://evil.example/a.svg"), null);
  assert.equal(safeAssetPath("/images/../secret.png"), null);
  assert.equal(safeAssetPath("/images/%2e%2e/secret"), null);
  assert.equal(safeAssetPath("/images/%2E%2E/secret"), null);
  assert.equal(safeAssetPath("/images/..;/secret"), null);
  assert.equal(safeAssetPath("/%2f/evil.com"), null);
  assert.equal(safeAssetPath("/%5c/evil.com"), null);
  assert.equal(safeAssetPath("/images//evil.com"), null);
  assert.equal(safeAssetPath("/"), null);
  assert.equal(safeAssetPath("/ "), null);
  assert.equal(safeAssetPath("/images/a.png?v=1"), null);
  assert.equal(safeAssetPath("/images/a.png#x"), null);
  assert.equal(safeAssetPath("/images/a b.png"), null);

  assert.equal(safeCvHref("/cv/Zesrab-Tanjeel-Khan_CV.pdf"), "/cv/Zesrab-Tanjeel-Khan_CV.pdf");
  assert.equal(safeCvHref("/cv/%2e%2e/secret.pdf"), null);
  assert.equal(safeCvHref("https://zesrab.pages.dev/cv/resume.pdf"), "https://zesrab.pages.dev/cv/resume.pdf");
  assert.equal(safeCvHref("http://zesrab.pages.dev/cv/resume.pdf"), null);
  assert.equal(safeCvHref("mailto:ztkhan000@gmail.com"), null);
  assert.equal(safeCvHref("#top"), null);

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
      assert.ok(node.icon.startsWith("/icons/"), `Expected /icons/ path, got ${node.icon}`);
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
  assert.ok(
    skillsData[4].items.includes("Playwright/CDP"),
    "skillsData[4] Tooling & Verification must include Playwright/CDP per schemas.md §7"
  );
  const indexHtmlStack = fs.readFileSync(path.join(rootDir, "index.html"), "utf8");
  const stackSectionMatch = indexHtmlStack.match(/<section[^>]*id="stack"[\s\S]*?<\/section>/);
  assert.ok(stackSectionMatch, "index.html missing #stack section");
  assert.ok(
    stackSectionMatch[0].includes("Playwright/CDP"),
    "index.html #stack static fallback must include Playwright/CDP"
  );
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
    ["src/components/heroSpotlight.js", fs.readFileSync(path.join(rootDir, "src/components/heroSpotlight.js"), "utf8")],
    ["src/components/stackAndContact.js", fs.readFileSync(path.join(rootDir, "src/components/stackAndContact.js"), "utf8")],
    ["architecture/maintenance.md", fs.readFileSync(path.join(rootDir, "architecture/maintenance.md"), "utf8")],
    ["PRODUCT.md", fs.readFileSync(path.join(rootDir, "PRODUCT.md"), "utf8")]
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
  assert.ok(html.includes('content="https://zesrab.pages.dev/images/share.jpg"'));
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

test("Hardened edge headers, SEO files, final main wiring, and legacy Cycle 02 cleanup", () => {
  const headers = fs.readFileSync(path.join(rootDir, "public/_headers"), "utf8");
  const cspMatch = headers.match(/^\s*Content-Security-Policy:\s*(.+)$/m);
  assert.ok(cspMatch, "public/_headers must declare Content-Security-Policy");

  const directives = new Map();
  for (const part of cspMatch[1].split(";")) {
    const tokens = part.trim().split(/\s+/).filter(Boolean);
    if (tokens.length === 0) continue;
    const name = tokens[0].toLowerCase();
    assert.ok(!directives.has(name), `Duplicate CSP directive: ${name}`);
    directives.set(name, tokens.slice(1));
  }

  const expectedCsp = {
    "default-src": ["'self'"],
    "script-src": ["'self'"],
    "style-src": ["'self'", "https://fonts.googleapis.com"],
    "style-src-elem": ["'self'", "https://fonts.googleapis.com"],
    "style-src-attr": ["'unsafe-inline'"],
    "font-src": ["'self'", "https://fonts.gstatic.com"],
    "img-src": ["'self'"],
    "connect-src": ["'self'"],
    "object-src": ["'none'"],
    "base-uri": ["'self'"],
    "form-action": ["'self'"],
    "frame-ancestors": ["'none'"]
  };
  for (const [name, expectedTokens] of Object.entries(expectedCsp)) {
    assert.deepEqual(directives.get(name), expectedTokens, `CSP directive mismatch for ${name}`);
  }
  assert.equal(directives.size, Object.keys(expectedCsp).length, "Unexpected extra CSP directive");
  assert.ok(!cspMatch[1].includes("'unsafe-eval'"), "CSP must never permit 'unsafe-eval'");
  assert.ok(!directives.get("script-src").includes("'unsafe-inline'"));
  assert.ok(!directives.get("style-src").includes("'unsafe-inline'"));
  assert.ok(!directives.get("style-src-elem").includes("'unsafe-inline'"));

  assert.match(headers, /^\s*Strict-Transport-Security:\s*max-age=2592000\s*$/m);
  assert.match(headers, /^\s*X-Frame-Options:\s*DENY\s*$/m);
  assert.match(headers, /^\s*X-Content-Type-Options:\s*nosniff\s*$/m);
  assert.match(
    headers,
    /^\/icons\/\*\r?\n\s+Cache-Control:\s*public,\s*max-age=86400,\s*must-revalidate\s*$/m,
    "public/_headers must cache unhashed /icons/* with must-revalidate"
  );

  const permMatch = headers.match(/^\s*Permissions-Policy:\s*(.+)$/m);
  assert.ok(permMatch, "public/_headers must declare Permissions-Policy");
  const permDirectives = new Map();
  for (const entry of permMatch[1].split(",")) {
    const trimmed = entry.trim();
    if (!trimmed) continue;
    const eq = trimmed.indexOf("=");
    assert.ok(eq > 0, `Malformed Permissions-Policy entry: ${trimmed}`);
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim();
    assert.ok(!permDirectives.has(key), `Duplicate Permissions-Policy key: ${key}`);
    permDirectives.set(key, val);
  }
  for (const feature of ["camera", "microphone", "geolocation", "payment"]) {
    assert.equal(permDirectives.get(feature), "()", `Permissions-Policy must deny ${feature}`);
  }

  const robots = fs.readFileSync(path.join(rootDir, "public/robots.txt"), "utf8");
  assert.ok(robots.includes("Allow: /"), "robots.txt must allow crawling");
  assert.ok(robots.includes("Sitemap: https://zesrab.pages.dev/sitemap.xml"), "robots.txt must reference sitemap.xml");

  const sitemap = fs.readFileSync(path.join(rootDir, "public/sitemap.xml"), "utf8");
  assert.ok(sitemap.includes("<loc>https://zesrab.pages.dev/</loc>"), "sitemap.xml must include root URL");
  assert.ok(
    sitemap.includes("<loc>https://zesrab.pages.dev/cv/Zesrab-Tanjeel-Khan_CV.pdf</loc>"),
    "sitemap.xml must include CV PDF URL"
  );

  const notFoundHtmlPath = path.join(rootDir, "public/404.html");
  const notFoundCssPath = path.join(rootDir, "public/404.css");
  assert.ok(fs.existsSync(notFoundHtmlPath), "public/404.html must exist for fail-closed Cloudflare Pages 404s");
  assert.ok(fs.existsSync(notFoundCssPath), "public/404.css must exist for CSP-clean 404 styling");
  const notFoundHtml = fs.readFileSync(notFoundHtmlPath, "utf8");
  const notFoundCss = fs.readFileSync(notFoundCssPath, "utf8");
  assert.ok(notFoundHtml.includes('href="/404.css"'), "404.html must link /404.css");
  assert.ok(notFoundHtml.includes('href="/"'), "404.html must link back to /");
  assert.ok(notFoundHtml.includes("404"), "404.html must display 404");
  assert.ok(!/<style/i.test(notFoundHtml), "404.html must contain zero inline <style> tags");
  assert.ok(!/<script/i.test(notFoundHtml), "404.html must contain zero <script> tags");
  assert.ok(!/\bstyle\s*=/i.test(notFoundHtml), "404.html must contain zero inline style attributes");
  assert.ok(!notFoundHtml.includes("\u2014"), "404.html must contain zero em-dashes");
  assert.ok(!/[A-Za-z]:\\/.test(notFoundHtml), "404.html must not leak Windows absolute paths");
  assert.ok(!/\/Users\//.test(notFoundHtml), "404.html must not leak macOS absolute paths");
  assert.ok(!notFoundCss.includes("\u2014"), "404.css must contain zero em-dashes");

  const indexHtml = fs.readFileSync(path.join(rootDir, "index.html"), "utf8");
  for (const legacyRef of ["system.css", "system.js", "page.css", "icon.css", "/assets/effects/", "/assets/diagrams/"]) {
    assert.ok(!indexHtml.includes(legacyRef), `index.html must not reference legacy Cycle 02 asset: ${legacyRef}`);
  }

  const mainSrc = fs.readFileSync(path.join(rootDir, "src/main.js"), "utf8");
  assert.match(mainSrc, /renderStack\(\s*"stack-mount"\s*,\s*skillsData\s*,\s*archiveRepos\s*\)/);
  assert.match(mainSrc, /renderClosing\(\s*"contact-mount"\s*,\s*contactData\s*\)/);
  assert.ok(mainSrc.includes("data-bootstrap-errors"));
  assert.ok(mainSrc.includes("import.meta.hot.dispose"));

  const retiredPaths = [
    "src/components/caseStudyBookshelf.js",
    "src/components/sections.js",
    "src/styles/page.css",
    "public/assets/backgrounds",
    "public/assets/diagrams",
    "public/assets/effects",
    "public/assets/layout",
    "public/assets/moments",
    "public/assets/motion",
    "public/assets/ui",
    "public/assets/system.css",
    "public/assets/system.js",
    "public/assets/icons/demo",
    "public/assets/icons/demo.html",
    "public/assets/icons/icon.css",
    "public/assets/icons/index.json"
  ];
  for (const relPath of retiredPaths) {
    assert.ok(!fs.existsSync(path.join(rootDir, relPath)), `Legacy Cycle 02 file/dir must be deleted: ${relPath}`);
  }

  assert.ok(!fs.existsSync(path.join(rootDir, "public/assets")), "Unhashed static files must live outside /assets/");
  const iconsDir = path.join(rootDir, "public/icons");
  const iconSvgs = fs.existsSync(iconsDir) ? fs.readdirSync(iconsDir).filter((n) => n.endsWith(".svg")) : [];
  assert.equal(iconSvgs.length, 26, "Expected 26 static SVG icons under public/icons/");
  assert.ok(fs.existsSync(path.join(rootDir, "public/icons-credits.json")), "public/icons-credits.json must remain");

  const srcData = fs.readFileSync(path.join(rootDir, "src/data/portfolioData.js"), "utf8");
  const craftSrc = fs.readFileSync(path.join(rootDir, "src/components/engineeringCraft.js"), "utf8");
  const schemasDoc = fs.readFileSync(path.join(rootDir, "architecture/schemas.md"), "utf8");
  assert.ok(!srcData.includes("/assets/icons/"), "portfolioData.js must reference /icons/ instead of /assets/icons/");
  assert.ok(!craftSrc.includes("/assets/icons/"), "engineeringCraft.js must reference /icons/ instead of /assets/icons/");
  assert.ok(!schemasDoc.includes("/assets/icons/"), "schemas.md must reference /icons/ instead of /assets/icons/");
});

test("Surface brief related_targets match live Cycle 03 files and omit deleted Cycle 02 paths", () => {
  const briefPath = path.join(rootDir, ".impeccable/surfaces/index-html.md");
  const briefText = fs.readFileSync(briefPath, "utf8");
  const match = briefText.match(/^related_targets:\s*(\[.*\])$/m);
  assert.ok(match, ".impeccable/surfaces/index-html.md must declare related_targets JSON array");

  const targets = JSON.parse(match[1]);
  assert.ok(Array.isArray(targets) && targets.length > 0, "related_targets must be non-empty");

  for (const rel of targets) {
    assert.ok(fs.existsSync(path.join(rootDir, rel)), `related_targets path missing on disk: ${rel}`);
  }

  for (const deleted of ["src/styles/page.css", "src/components/sections.js", "src/components/caseStudyBookshelf.js"]) {
    assert.ok(!targets.includes(deleted), `related_targets must not list deleted Cycle 02 path: ${deleted}`);
  }

  const requiredTargets = [
    "src/styles/tokens.css",
    "src/styles/sections.css",
    "src/styles/bookshelf.css",
    "src/main.js",
    "src/components/navController.js",
    "src/components/heroSpotlight.js",
    "src/components/flagshipProjects.js",
    "src/components/bookshelfModel.js",
    "src/components/scenarioBookshelf.js",
    "src/components/engineeringCraft.js",
    "src/components/workflowCanvas.js",
    "src/components/stackAndContact.js",
    "src/data/portfolioData.js"
  ];
  for (const required of requiredTargets) {
    assert.ok(targets.includes(required), `related_targets missing live Cycle 03 path: ${required}`);
  }
});

test("scenarioBooks include plain-English glosses for cited technical shorthands", () => {
  const byId = new Map(scenarioBooks.map((b) => [b.id, b]));
  const pageText = (book, pageNumber) => {
    const page = book?.pages.find((p) => p.pageNumber === pageNumber);
    assert.ok(page, `${book?.id} missing pageNumber ${pageNumber}`);
    return {
      body: page.body,
      callout: (page.callout?.items || []).join(" ")
    };
  };

  const cases = [
    ["bedlam", 4, "callout", /\b[a-z]+(?:-[a-z]+)*\s+\(Block > Allow\)/i, "Block > Allow"],
    ["bedlam", 5, "body", /\b[a-z]+(?:-[a-z]+)*\s+\(Block > Allow\)/i, "Block > Allow"],
    ["skillverify", 4, "callout", /\b[a-z]+(?:\s+[a-z]+)+\s+\(\/verify\/:slug\)/i, "/verify/:slug"],
    ["daak-v2", 4, "callout", /\b[a-z]+(?:-[a-z]+)*\s+\(SLA\)/i, "SLA"],
    ["graft-suite", 4, "body", /\b[a-z]+(?:\s+[a-z]+)+\s+\(OKLCH\)/i, "OKLCH"],
    ["ai-learning-lab", 4, "body", /\b[a-z]+(?:-[a-z]+)*\s+\(AST\)/i, "AST"],
    ["ai-learning-lab", 4, "callout", /\b[a-z]+(?:-[a-z]+)*\s+\(AST\)/i, "AST"],
    ["ai-learning-lab", 4, "callout", /\b[a-z]+(?:-[a-z]+)*\s+[a-z]+\s+\(IndexedDB\)/i, "IndexedDB"],
    ["ai-learning-lab", 5, "body", /\b[a-z]+\s+[a-z]+\s+\(IndexedDB\)/i, "IndexedDB"]
  ];

  for (const [bookId, pageNum, field, pattern, term] of cases) {
    const text = pageText(byId.get(bookId), pageNum)[field];
    assert.match(text, pattern, `${bookId} page ${pageNum} ${field} must pair ${term} with a plain-English gloss`);
  }
});

test("Phase 4 audit and finish-review fixes stay locked", () => {
  const tokensCss = fs.readFileSync(path.join(rootDir, "src/styles/tokens.css"), "utf8");
  const bookshelfCss = fs.readFileSync(path.join(rootDir, "src/styles/bookshelf.css"), "utf8");
  const shelfSrc = fs.readFileSync(path.join(rootDir, "src/components/scenarioBookshelf.js"), "utf8");
  const craftSrc = fs.readFileSync(path.join(rootDir, "src/components/engineeringCraft.js"), "utf8");
  const wfSrc = fs.readFileSync(path.join(rootDir, "src/components/workflowCanvas.js"), "utf8");

  assert.ok(!tokensCss.includes("0.01ms !important"), "tokens.css must not kill intentional 110ms reduced-motion crossfades");
  assert.ok(tokensCss.includes("touch-action: manipulation"), "tokens.css must set touch-action: manipulation");
  assert.ok(!bookshelfCss.includes("inset 11px 0 0"), "bookshelf.css must avoid detector side-tab inset stripes");
  assert.ok(!bookshelfCss.includes("6px 0 0 var(--book-ivory)"), "bookshelf.css must avoid hard zero-blur right offset shadow");

  assert.ok(shelfSrc.includes('name="shelf-search"'), "shelf search input must declare name");
  assert.ok(shelfSrc.includes("Search topic, tool, or story…"), "shelf search placeholder must end with ellipsis");
  assert.ok(shelfSrc.includes('.replaceAll("->", "→")'), "shelf slips must display typographic arrows");
  assert.ok(!craftSrc.includes('"•"') && !craftSrc.includes('"◦"'), "craft board must use CSS dots instead of Unicode glyphs");
  assert.ok(craftSrc.includes("craft-board__dot"), "craft board must render CSS dot span");
  assert.ok(wfSrc.includes("wf-scroll-hint"), "workflow canvas must provide mobile scroll cue");

  const ragWf = workflowsSection.items.find((wf) => wf.id === "notion-supabase-rag");
  assert.ok(
    ragWf.edges.some((e) => e.from === "rag-retrieve" && e.to === "rag-embed"),
    "notion-supabase-rag must connect rag-retrieve -> rag-embed"
  );
});
