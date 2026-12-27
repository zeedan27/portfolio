import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { escapeHtml } from "../src/utils/html.js";
import { buildNavDrawerMarkup, initNav } from "../src/components/navController.js";
import {
  formatProjectLinks,
  buildFallbackMarkup,
  buildAboutMarkup,
  buildFlagshipProjectsMarkup,
  activateImageFallback,
  renderFlagshipProjects
} from "../src/components/flagshipProjects.js";
import { navLinks, aboutData, flagshipProjectsData, engineeringCraftData, workflowsSection, skillsData, archiveRepos, contactData } from "../src/data/portfolioData.js";
import {
  buildStackMarkup,
  buildClosingMarkup,
  renderStack,
  renderClosing
} from "../src/components/stackAndContact.js";
import {
  computeWorkflowLayout,
  buildWorkflowJsonUrl,
  buildWorkflowInspectorMarkup,
  buildWorkflowCanvasMarkup,
  renderWorkflowCanvas
} from "../src/components/workflowCanvas.js";
import {
  enforceSingleAutoLoop,
  createInitialCraftState,
  reduceCraftState,
  buildCraftCardMarkup,
  buildEngineeringCraftMarkup,
  renderEngineeringCraft
} from "../src/components/engineeringCraft.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

function createFakeElement(tagName, attrs = {}) {
  const listeners = new Map();
  const children = [];
  const attributes = new Map(Object.entries(attrs));
  let focused = false;

  const el = {
    tagName: tagName.toUpperCase(),
    id: attrs.id || "",
    className: attrs.class || "",
    hidden: false,
    innerHTML: "",
    children,
    parentNode: null,
    setAttribute(name, value) {
      attributes.set(name, String(value));
      if (name === "id") el.id = String(value);
      if (name === "class") el.className = String(value);
    },
    getAttribute(name) {
      return attributes.has(name) ? attributes.get(name) : null;
    },
    removeAttribute(name) {
      attributes.delete(name);
    },
    appendChild(child) {
      child.parentNode = el;
      children.push(child);
      return child;
    },
    remove() {
      if (el.parentNode) {
        const idx = el.parentNode.children.indexOf(el);
        if (idx >= 0) el.parentNode.children.splice(idx, 1);
        el.parentNode = null;
      }
    },
    addEventListener(type, fn) {
      if (!listeners.has(type)) listeners.set(type, new Set());
      listeners.get(type).add(fn);
    },
    removeEventListener(type, fn) {
      listeners.get(type)?.delete(fn);
    },
    dispatch(type, event = {}) {
      const ev = { type, target: el, preventDefault() {}, ...event };
      for (const fn of [...(listeners.get(type) || [])]) {
        fn(ev);
      }
      return ev;
    },
    listenerCount(type) {
      return listeners.get(type)?.size || 0;
    },
    focus() {
      focused = true;
    },
    get isFocused() {
      return focused;
    },
    resetFocus() {
      focused = false;
    },
    contains(node) {
      if (node === el) return true;
      return children.some((child) => child.contains?.(node));
    }
  };
  return el;
}

test("formatProjectLinks suppresses links for private repos and hardens external anchors", () => {
  const nudge = flagshipProjectsData.find((p) => p.id === "nudge-win");
  const nudgeHtml = formatProjectLinks(nudge);
  assert.ok(nudgeHtml.includes('data-repo-state="private"'));
  assert.ok(nudgeHtml.includes("Private repository"));
  assert.ok(!nudgeHtml.includes("<a "));

  const mistakenlyPublic = {
    ...nudge,
    visibility: "private",
    repoUrl: "https://github.com/zeedan27/nudge-win"
  };
  const defenseHtml = formatProjectLinks(mistakenlyPublic);
  assert.ok(defenseHtml.includes('data-repo-state="private"'));
  assert.ok(!defenseHtml.includes("github.com/zeedan27/nudge-win"));
  assert.ok(!defenseHtml.includes("<a "));

  const bedlam = flagshipProjectsData.find((p) => p.id === "bedlam");
  const bedlamHtml = formatProjectLinks(bedlam);
  assert.ok(bedlamHtml.includes('href="https://github.com/zeedan27/bedlam"'));
  assert.ok(bedlamHtml.includes('href="https://bedlam-blond.vercel.app/"'));
  const bedlamAnchors = bedlamHtml.match(/<a\b[^>]*>/g) || [];
  assert.equal(bedlamAnchors.length, 2);
  for (const tag of bedlamAnchors) {
    assert.ok(tag.includes('target="_blank"'));
    assert.ok(tag.includes('rel="noopener noreferrer"'));
  }

  const apigraft = flagshipProjectsData.find((p) => p.id === "apigraft");
  const apiHtml = formatProjectLinks(apigraft);
  assert.ok(apiHtml.includes('href="https://github.com/zeedan27/shotgraft"'));
  assert.ok(apiHtml.includes(">ShotGraft</a>"));
  assert.ok(apiHtml.includes('rel="noopener noreferrer"'));

  const adversarialXss = {
    id: "evil-xss",
    visibility: "public",
    repoUrl: "javascript:alert(1)",
    liveUrl: "data:text/html,<script>alert(1)</script>",
    companionLink: { label: "<b>Bad</b>", url: "//evil.example/phish" }
  };
  const evilXssHtml = formatProjectLinks(adversarialXss);
  assert.ok(!evilXssHtml.includes("javascript:"));
  assert.ok(!evilXssHtml.includes("data:text/html"));
  assert.ok(!evilXssHtml.includes("evil.example"));
  assert.ok(evilXssHtml.includes('data-repo-state="private"'));
  assert.ok(!evilXssHtml.includes("<a "));

  const adversarialProto = {
    id: "evil-proto",
    visibility: "public",
    repoUrl: "http://github.com/zeedan27/insecure",
    liveUrl: "mailto:victim@example.com?subject=hi",
    companionLink: { label: "<b>Bad</b>", url: "tel:+15550100" }
  };
  const evilProtoHtml = formatProjectLinks(adversarialProto);
  assert.ok(!evilProtoHtml.includes("http://github.com"));
  assert.ok(!evilProtoHtml.includes("mailto:"));
  assert.ok(!evilProtoHtml.includes("tel:"));
  assert.ok(evilProtoHtml.includes('data-repo-state="private"'));
  assert.ok(!evilProtoHtml.includes("<a "));

  const badImgProj = [
    {
      id: "bad-img",
      name: "Bad Img",
      visibility: "public",
      roleBadge: "Solo",
      tagline: "t",
      description: "d",
      previewImage: "#top",
      previewCaption: "cap",
      stack: ["JS"]
    },
    {
      id: "bad-img-2",
      name: "Bad Img 2",
      visibility: "public",
      roleBadge: "Solo",
      tagline: "t",
      description: "d",
      previewImage: "https://evil.example/pixel.png",
      previewCaption: "cap",
      stack: ["JS"]
    }
  ];
  const badImgHtml = buildFlagshipProjectsMarkup(badImgProj);
  assert.ok(!badImgHtml.includes("<img "), "Non-asset-path previewImage must fall back instead of rendering <img>");
  assert.ok(badImgHtml.includes('data-img-fallback="active"'));
});

test("buildFallbackMarkup and activateImageFallback escape XSS payloads cleanly", () => {
  const xssProject = {
    name: '<img src=x onerror=alert(1)>',
    roleBadge: 'Solo "<script>x</script>"',
    previewCaption: "Caption & 'quote'",
    stack: ["<script>bad()</script>", "Rust", "Tauri", "Win32", "ExtraIgnored"]
  };

  const html = buildFallbackMarkup(xssProject);
  assert.ok(html.includes('data-img-fallback="active"'));
  assert.ok(!html.includes("<img"));
  assert.ok(!html.includes("<script>"));
  assert.ok(!html.includes("<h4"), "Fallback plate must not introduce h4 before h3 card title");
  assert.ok(
    html.indexOf("project-fallback__title") < html.indexOf("project-fallback__role"),
    "Fallback plate must lead with the title (no kicker/eyebrow above title)"
  );
  assert.ok(html.includes("&lt;img src=x onerror=alert(1)&gt;"));
  assert.ok(html.includes("Solo &quot;&lt;script&gt;x&lt;/script&gt;&quot;"));
  assert.ok(html.includes("Caption &amp; &#39;quote&#39;"));
  assert.ok(html.includes("&lt;script&gt;bad()&lt;/script&gt;"));
  assert.ok(!html.includes("ExtraIgnored"));

  const fakeMedia = createFakeElement("div");
  activateImageFallback(fakeMedia, xssProject);
  assert.equal(fakeMedia.getAttribute("data-img-fallback"), "active");
  assert.equal(fakeMedia.innerHTML, html);
});

test("buildAboutMarkup renders verified education, 6 UGA courses, 9 datasets, 5 models, and private FYDP badge", () => {
  const html = buildAboutMarkup(aboutData);

  const expectedLiterals = [
    "United International University (UIU)",
    "B.Sc. in Computer Science and Engineering",
    "Major in Data Science",
    "3.95 / 4.00",
    "SPL",
    "OOP",
    "DSA I",
    "DSA II",
    "DBMS",
    "Software Eng.",
    "Are NLP Gold Standards Truly Golden?",
    "sst5",
    "goemotions",
    "hatexplain",
    "liar2",
    "reuters21578",
    "clinc150",
    "isarcasm",
    "mnli",
    "p_stance",
    "Qwen3-8B",
    "granite-4.2-8b",
    "Ministral-3-8B-Instruct",
    "Olmo-3-7B-Instruct",
    "Llama-3.1-8B-Instruct",
    'data-repo-state="private"',
    "Private FYDP Repo",
    "IBM Data Science Foundations"
  ];

  for (const literal of expectedLiterals) {
    assert.ok(html.includes(literal), `about markup missing literal: ${literal}`);
  }
  assert.ok(!html.includes("perf-llm-label-audit"), "Private FYDP repo slug must not render as a dead link");
  assert.ok(!html.includes("class=\"research-repo-link\""), "repoUrl null must not render repo anchor");

  const xssAbout = {
    ...aboutData,
    heading: "<script>alert(1)</script>",
    research: {
      ...aboutData.research,
      title: 'Title "<b>xss</b>"',
      repoUrl: "javascript:alert(2)"
    }
  };
  const xssHtml = buildAboutMarkup(xssAbout);
  assert.ok(!xssHtml.includes("<script>"));
  assert.ok(xssHtml.includes("&lt;script&gt;alert(1)&lt;/script&gt;"));
  assert.ok(!xssHtml.includes("javascript:"));
  assert.ok(xssHtml.includes('data-repo-state="private"'));
});

test("buildFlagshipProjectsMarkup renders 6 sized lazy WebP plates with zero inline event handlers", () => {
  const html = buildFlagshipProjectsMarkup(flagshipProjectsData);

  for (const proj of flagshipProjectsData) {
    assert.ok(html.includes(`data-project-id="${proj.id}"`), `Missing project id ${proj.id}`);
    assert.ok(html.includes(`src="${proj.previewImage}"`), `Missing image src ${proj.previewImage}`);
  }

  const imgTags = html.match(/<img\b[^>]*>/g) || [];
  assert.equal(imgTags.length, 6);
  for (const tag of imgTags) {
    assert.ok(tag.includes('width="1200"'));
    assert.ok(tag.includes('height="750"'));
    assert.ok(tag.includes('loading="lazy"'));
  }

  assert.ok(!/\sonerror\s*=/i.test(html), "Must not emit inline onerror handlers");
  assert.ok(!/\sonclick\s*=/i.test(html), "Must not emit inline onclick handlers");
});

test("buildNavDrawerMarkup and initNav manage mobile drawer state, Escape focus restore, and cleanup", () => {
  const drawerHtml = buildNavDrawerMarkup(navLinks);
  for (const link of navLinks) {
    assert.ok(drawerHtml.includes(`href="${link.href}"`));
    assert.ok(drawerHtml.includes(`>${link.label}</a>`));
  }
  assert.ok(drawerHtml.includes('href="https://github.com/zeedan27"'));
  assert.ok(drawerHtml.includes('href="/cv/Zesrab-Tanjeel-Khan_CV.pdf"'));
  assert.ok(drawerHtml.includes('rel="noopener noreferrer"'));

  const badDrawerHtml = buildNavDrawerMarkup(navLinks, {
    githubUrl: "http://github.com/zeedan27",
    cvUrl: "mailto:ztkhan000@gmail.com"
  });
  assert.ok(!badDrawerHtml.includes("http://github.com"), "nav drawer githubUrl must require https:");
  assert.ok(!badDrawerHtml.includes("mailto:"), "nav drawer cvUrl must reject mailto:");
  assert.ok(!badDrawerHtml.includes("press-nav__drawer-actions"));

  const header = createFakeElement("header", { class: "press-nav" });
  const toggle = createFakeElement("button", { class: "press-nav__toggle", "aria-expanded": "false" });
  header.appendChild(toggle);

  const rootListeners = new Map();
  const winListeners = new Map();
  const fakeRoot = {
    querySelector(sel) {
      if (sel === ".press-nav") return header;
      if (sel === ".press-nav__toggle") return toggle;
      if (sel === "#press-nav-drawer") return header.children.find((c) => c.id === "press-nav-drawer") || null;
      return null;
    },
    createElement(tag) {
      return createFakeElement(tag);
    },
    addEventListener(type, fn) {
      if (!rootListeners.has(type)) rootListeners.set(type, new Set());
      rootListeners.get(type).add(fn);
    },
    removeEventListener(type, fn) {
      rootListeners.get(type)?.delete(fn);
    },
    dispatch(type, ev = {}) {
      for (const fn of [...(rootListeners.get(type) || [])]) fn(ev);
    }
  };
  const fakeWin = {
    innerWidth: 390,
    addEventListener(type, fn) {
      if (!winListeners.has(type)) winListeners.set(type, new Set());
      winListeners.get(type).add(fn);
    },
    removeEventListener(type, fn) {
      winListeners.get(type)?.delete(fn);
    },
    dispatch(type, ev = {}) {
      for (const fn of [...(winListeners.get(type) || [])]) fn(ev);
    }
  };

  const teardown = initNav({ root: fakeRoot, win: fakeWin, links: navLinks });
  const drawer = header.children.find((c) => c.id === "press-nav-drawer");
  assert.ok(drawer, "initNav must append #press-nav-drawer inside .press-nav");
  assert.equal(toggle.getAttribute("aria-controls"), "press-nav-drawer");
  assert.equal(toggle.getAttribute("aria-expanded"), "false");
  assert.equal(drawer.hidden, true);

  // Open on click
  toggle.dispatch("click");
  assert.equal(toggle.getAttribute("aria-expanded"), "true");
  assert.equal(drawer.hidden, false);
  assert.equal(drawer.getAttribute("data-open"), "true");

  // Escape closes and restores focus to toggle
  toggle.resetFocus();
  fakeRoot.dispatch("keydown", { key: "Escape" });
  assert.equal(toggle.getAttribute("aria-expanded"), "false");
  assert.equal(drawer.hidden, true);
  assert.equal(drawer.getAttribute("data-open"), "false");
  assert.equal(toggle.isFocused, true);

  // Re-open and close when clicking a drawer anchor
  toggle.dispatch("click");
  assert.equal(drawer.hidden, false);
  const fakeAnchor = { tagName: "A" };
  drawer.dispatch("click", {
    target: {
      closest(sel) {
        return sel === "a" ? fakeAnchor : null;
      }
    }
  });
  assert.equal(toggle.getAttribute("aria-expanded"), "false");
  assert.equal(drawer.hidden, true);

  // Re-open and close on outside click
  toggle.dispatch("click");
  assert.equal(drawer.hidden, false);
  const outsideNode = createFakeElement("main");
  fakeRoot.dispatch("click", { target: outsideNode });
  assert.equal(toggle.getAttribute("aria-expanded"), "false");
  assert.equal(drawer.hidden, true);

  // Re-open and close when resizing to desktop width (>= 768)
  toggle.dispatch("click");
  assert.equal(drawer.hidden, false);
  fakeWin.innerWidth = 768;
  fakeWin.dispatch("resize");
  assert.equal(toggle.getAttribute("aria-expanded"), "false");
  assert.equal(drawer.hidden, true);

  // Calling initNav() a second time cleans up the prior instance's listeners
  fakeWin.innerWidth = 390;
  const secondTeardown = initNav({ root: fakeRoot, win: fakeWin, links: navLinks });
  assert.equal(toggle.listenerCount("click"), 1);
  assert.equal(rootListeners.get("keydown")?.size || 0, 1);
  assert.equal(rootListeners.get("click")?.size || 0, 1);
  assert.equal(winListeners.get("resize")?.size || 0, 1);

  // Second teardown removes drawer and detaches listeners
  secondTeardown();
  assert.equal(header.children.find((c) => c.id === "press-nav-drawer"), undefined);
  assert.equal(toggle.listenerCount("click"), 0);
  assert.equal(rootListeners.get("keydown")?.size || 0, 0);
  assert.equal(rootListeners.get("click")?.size || 0, 0);
  assert.equal(winListeners.get("resize")?.size || 0, 0);

  // Stale first teardown is a safe no-op
  teardown();
  assert.equal(toggle.listenerCount("click"), 0);
});

test("renderFlagshipProjects wires error fallbacks, handles special IDs, and guards null inputs", () => {
  assert.doesNotThrow(() => buildNavDrawerMarkup(null));
  assert.doesNotThrow(() => buildFlagshipProjectsMarkup(null));

  const badImgMarkup = buildFlagshipProjectsMarkup([
    {
      id: "blocked",
      name: "Blocked Plate",
      previewImage: "javascript:alert(1)",
      roleBadge: "Test",
      previewCaption: "No image",
      stack: ["JS"]
    }
  ]);
  assert.ok(!badImgMarkup.includes("<img"), "Blocked previewImage must render fallback directly without <img>");
  assert.ok(badImgMarkup.includes('data-img-fallback="active"'));

  const projects = [
    {
      id: 'weird"id]test',
      name: "Special ID Plate",
      previewImage: "/images/projects/bedlam.webp",
      roleBadge: "Solo",
      previewCaption: "Special id",
      stack: ["JS"]
    },
    {
      id: "broken-now",
      name: "Already Broken",
      previewImage: "/images/projects/daak-v2.webp",
      roleBadge: "Solo",
      previewCaption: "Broken on load",
      stack: ["JS"]
    }
  ];

  const imgWeird = createFakeElement("img");
  imgWeird.complete = false;
  imgWeird.naturalWidth = 0;
  const mediaWeird = createFakeElement("div", { "data-project-media": 'weird"id]test' });
  mediaWeird.querySelector = (sel) => (sel === ".project-plate__img" ? imgWeird : null);

  const imgBroken = createFakeElement("img");
  imgBroken.complete = true;
  imgBroken.naturalWidth = 0;
  const mediaBroken = createFakeElement("div", { "data-project-media": "broken-now" });
  mediaBroken.querySelector = (sel) => (sel === ".project-plate__img" ? imgBroken : null);

  const mount = createFakeElement("div", { id: "projects-mount" });
  mount.querySelectorAll = (sel) => (sel === "[data-project-media]" ? [mediaWeird, mediaBroken] : []);

  const fakeDoc = {
    getElementById(id) {
      return id === "projects-mount" ? mount : null;
    }
  };

  const cleanup = renderFlagshipProjects("projects-mount", projects, { doc: fakeDoc });

  // Already-broken image degrades immediately without waiting for error event
  assert.equal(mediaBroken.getAttribute("data-img-fallback"), "active");
  assert.ok(mediaBroken.innerHTML.includes("Already Broken"));

  // Error event triggers fallback even when project.id contains CSS-selector metacharacters
  assert.equal(imgWeird.listenerCount("error"), 1);
  imgWeird.dispatch("error");
  assert.equal(mediaWeird.getAttribute("data-img-fallback"), "active");
  assert.ok(mediaWeird.innerHTML.includes("Special ID Plate"));

  cleanup();
  assert.equal(imgWeird.listenerCount("error"), 0);
});

test("Slice 2 source files pass hygiene and CSP inline-handler scans", () => {
  const files = [
    "src/components/navController.js",
    "src/components/flagshipProjects.js",
    "src/components/engineeringCraft.js",
    "src/components/workflowCanvas.js",
    "src/styles/sections.css"
  ];

  for (const rel of files) {
    const content = fs.readFileSync(path.join(rootDir, rel), "utf8");
    assert.ok(!content.includes("\u2014"), `${rel} must contain zero em-dashes`);
    assert.ok(!/\bTODO\b|\bFIXME\b/.test(content), `${rel} must contain zero TODO/FIXME placeholders`);
    assert.ok(!content.toLowerCase().includes("lorem ipsum"), `${rel} must contain zero lorem ipsum`);
    assert.ok(!/[A-Za-z]:\\/.test(content), `${rel} must not leak Windows absolute paths`);
    assert.ok(!/\/Users\//.test(content), `${rel} must not leak macOS absolute paths`);
    assert.ok(!/\sonerror\s*=/i.test(content), `${rel} must not contain inline onerror= handlers`);
    assert.ok(!/\sonclick\s*=/i.test(content), `${rel} must not contain inline onclick= handlers`);
  }
});

test("enforceSingleAutoLoop permits at most one auto-looping craft card", () => {
  assert.deepEqual(enforceSingleAutoLoop(null), []);
  assert.deepEqual(enforceSingleAutoLoop("bad"), []);

  const input = [
    { id: "a", loop: false },
    { id: "b", loop: true },
    { id: "c", loop: true },
    null,
    { id: "d", loop: true }
  ];
  const normalized = enforceSingleAutoLoop(input);
  assert.equal(normalized.length, 4);
  assert.deepEqual(
    normalized.map((c) => [c.id, c.loop]),
    [
      ["a", false],
      ["b", true],
      ["c", false],
      ["d", false]
    ]
  );
});

test("reduceCraftState handles diff-review phased auto-loop, manual toggle, and pause", () => {
  const diffCard = engineeringCraftData.find((c) => c.fragmentKind === "diff-review");
  const initial = createInitialCraftState(diffCard, { reducedMotion: false });
  assert.equal(initial.phase, "idle");
  assert.equal(initial.showFix, false);
  assert.equal(initial.paused, false);
  assert.equal(initial.reducedMotion, false);

  const reduced = createInitialCraftState(diffCard, { reducedMotion: true });
  assert.equal(reduced.phase, "idle");
  assert.equal(reduced.showFix, false);
  assert.equal(reduced.paused, true);
  assert.equal(reduced.reducedMotion, true);

  // Reduced motion ignores toggle-pause reducer action
  const rmToggle = reduceCraftState("diff-review", reduced, { type: "toggle-pause" });
  assert.equal(rmToggle.paused, true);
  assert.equal(rmToggle.reducedMotion, true);

  // Auto-loop ticks cycle idle -> applying -> applied -> idle
  const applying = reduceCraftState("diff-review", initial, { type: "tick" });
  assert.equal(applying.phase, "applying");
  assert.equal(applying.showFix, false);
  assert.equal(applying.paused, false);

  const applied = reduceCraftState("diff-review", applying, { type: "tick" });
  assert.equal(applied.phase, "applied");
  assert.equal(applied.showFix, true);
  assert.equal(applied.paused, false);

  const backToIdle = reduceCraftState("diff-review", applied, { type: "tick" });
  assert.equal(backToIdle.phase, "idle");
  assert.equal(backToIdle.showFix, false);
  assert.equal(backToIdle.paused, false);

  const paused = reduceCraftState("diff-review", applied, { type: "toggle-pause" });
  assert.equal(paused.paused, true);

  const tickedWhilePaused = reduceCraftState("diff-review", paused, { type: "tick" });
  assert.equal(tickedWhilePaused.phase, "applied");
  assert.equal(tickedWhilePaused.showFix, true);
  assert.equal(tickedWhilePaused.paused, true);

  // Manual toggle flips idle <-> applied immediately AND pauses auto-loop so timer never undoes user choice
  const manualOn = reduceCraftState("diff-review", initial, { type: "toggle-fix" });
  assert.equal(manualOn.phase, "applied");
  assert.equal(manualOn.showFix, true);
  assert.equal(manualOn.paused, true);
  const afterManualTick = reduceCraftState("diff-review", manualOn, { type: "tick" });
  assert.equal(afterManualTick.phase, "applied");
  assert.equal(afterManualTick.showFix, true);

  const manualOff = reduceCraftState("diff-review", manualOn, { type: "toggle-fix" });
  assert.equal(manualOff.phase, "idle");
  assert.equal(manualOff.showFix, false);
  assert.equal(manualOff.paused, true);

  const resumed = reduceCraftState("diff-review", manualOn, { type: "toggle-pause" });
  assert.equal(resumed.paused, false);
});

test("reduceCraftState handles terminal-run replay, step clamping, reset, and run-all", () => {
  const termCard = engineeringCraftData.find((c) => c.fragmentKind === "terminal-run");
  const initial = createInitialCraftState(termCard);
  assert.equal(initial.completedCount, 4);
  assert.equal(initial.totalSteps, 4);
  assert.equal(initial.status, "passed");
  assert.equal(initial.replaying, false);
  assert.equal(initial.runId, 1);

  const replaying = reduceCraftState("terminal-run", initial, { type: "start-replay" });
  assert.equal(replaying.completedCount, 0);
  assert.equal(replaying.status, "running");
  assert.equal(replaying.replaying, true);
  assert.equal(replaying.runId, 2);

  const s1 = reduceCraftState("terminal-run", replaying, { type: "step" });
  assert.equal(s1.completedCount, 1);
  assert.equal(s1.status, "running");
  assert.equal(s1.replaying, true);

  const s2 = reduceCraftState("terminal-run", s1, { type: "step" });
  const s3 = reduceCraftState("terminal-run", s2, { type: "step" });
  const s4 = reduceCraftState("terminal-run", s3, { type: "step" });
  assert.equal(s4.completedCount, 4);
  assert.equal(s4.status, "passed");
  assert.equal(s4.replaying, false);

  const s5 = reduceCraftState("terminal-run", s4, { type: "step" });
  assert.equal(s5.completedCount, 4);
  assert.equal(s5.status, "passed");

  const reset = reduceCraftState("terminal-run", initial, { type: "reset" });
  assert.equal(reset.completedCount, 0);
  assert.equal(reset.status, "idle");
  assert.equal(reset.replaying, false);

  const rerun = reduceCraftState("terminal-run", s1, { type: "run-all" });
  assert.equal(rerun.completedCount, 4);
  assert.equal(rerun.status, "passed");
  assert.equal(rerun.replaying, false);
  assert.equal(rerun.runId, replaying.runId + 1);
});

test("reduceCraftState enforces state-board filters, stage cycling, hover preview, and blocked skips", () => {
  const boardCard = engineeringCraftData.find((c) => c.fragmentKind === "state-board");
  const initial = createInitialCraftState(boardCard);
  assert.equal(initial.activeFilter, "all");
  assert.equal(initial.blocked, false);
  assert.equal(initial.guardNotice, null);
  assert.equal(initial.userInteracted, false);

  // Filter selection
  const filtered = reduceCraftState("state-board", initial, { type: "set-filter", filter: "0" });
  assert.equal(filtered.activeFilter, "0");
  assert.equal(filtered.userInteracted, true);
  const invalidFilter = reduceCraftState("state-board", filtered, { type: "set-filter", filter: "99" });
  assert.equal(invalidFilter.activeFilter, "all");

  // Hover preview advances first Locked item only while !userInteracted
  const hovered = reduceCraftState("state-board", initial, { type: "hover-preview" });
  assert.equal(hovered.items.find((i) => i.id === "sv-1").stage, 1);
  assert.equal(hovered.userInteracted, false);
  const hoverEnded = reduceCraftState("state-board", hovered, { type: "hover-end" });
  assert.equal(hoverEnded.items.find((i) => i.id === "sv-1").stage, 0);

  // Direct advance (0->1, 1->2, 2->2)
  const advanced = reduceCraftState("state-board", initial, { type: "advance", itemId: "sv-1" });
  assert.equal(advanced.blocked, false);
  assert.equal(advanced.items.find((i) => i.id === "sv-1").stage, 1);
  assert.equal(advanced.userInteracted, true);
  assert.ok(advanced.guardNotice.includes("In Progress"));

  // Hover preview & hover-end are no-ops once user interacted
  const hoveredAfterClick = reduceCraftState("state-board", advanced, { type: "hover-preview" });
  assert.equal(hoveredAfterClick, advanced);
  const hoverEndAfterClick = reduceCraftState("state-board", advanced, { type: "hover-end" });
  assert.equal(hoverEndAfterClick, advanced);

  // Direct cycle-stage (0->1->2->0)
  const c1 = reduceCraftState("state-board", initial, { type: "cycle-stage", itemId: "sv-1" });
  assert.equal(c1.items.find((i) => i.id === "sv-1").stage, 1);
  assert.equal(c1.blocked, false);
  assert.equal(c1.userInteracted, true);
  const c2 = reduceCraftState("state-board", c1, { type: "cycle-stage", itemId: "sv-1" });
  assert.equal(c2.items.find((i) => i.id === "sv-1").stage, 2);
  const c3 = reduceCraftState("state-board", c2, { type: "cycle-stage", itemId: "sv-1" });
  assert.equal(c3.items.find((i) => i.id === "sv-1").stage, 0);

  // Blocked skip from stage 0 flashes guard notice
  const blockedSkip = reduceCraftState("state-board", advanced, { type: "attempt-skip", itemId: "bd-1" });
  assert.equal(blockedSkip.blocked, true);
  assert.equal(blockedSkip.items.find((i) => i.id === "bd-1").stage, 0);
  assert.ok(blockedSkip.guardNotice.includes("Blocked"));
  assert.ok(blockedSkip.guardNotice.includes("Block > Allow RLS"));

  const allowedSkip = reduceCraftState("state-board", blockedSkip, { type: "attempt-skip", itemId: "sv-2" });
  assert.equal(allowedSkip.blocked, false);
  assert.equal(allowedSkip.items.find((i) => i.id === "sv-2").stage, 2);

  const reset = reduceCraftState("state-board", allowedSkip, { type: "reset" });
  assert.equal(reset.blocked, false);
  assert.equal(reset.guardNotice, null);
  assert.equal(reset.activeFilter, "all");
  assert.equal(reset.items.find((i) => i.id === "sv-1").stage, 0);
  assert.equal(reset.items.find((i) => i.id === "sv-2").stage, 1);
  assert.equal(reset.items.find((i) => i.id === "sv-3").stage, 2);
  assert.equal(reset.items.find((i) => i.id === "bd-1").stage, 0);

  // Non-integer / out-of-range stage clamping & reset without initialItems
  const clamped = createInitialCraftState({
    fragmentKind: "state-board",
    interactiveSpec: {
      items: [
        { id: "f1", label: "Float", stage: 1.9, guard: "g" },
        { id: "f2", label: "Neg", stage: -5, guard: "g" },
        { id: "f3", label: "High", stage: 99, guard: "g" },
        { id: "f4", label: "Bad", stage: "NaN", guard: "g" }
      ]
    }
  });
  assert.deepEqual(
    clamped.items.map((i) => i.stage),
    [1, 0, 2, 0]
  );
  const manualReset = reduceCraftState("state-board", { items: clamped.items, blocked: true }, { type: "reset" });
  assert.equal(manualReset.items.length, 4);
  assert.equal(manualReset.blocked, false);
});

test("reduceCraftState computes ship-gates readiness and hover preview accurately", () => {
  const gateCard = engineeringCraftData.find((c) => c.fragmentKind === "ship-gates");
  const initial = createInitialCraftState(gateCard);
  assert.equal(initial.readyCount, 3);
  assert.equal(initial.totalCount, 5);
  assert.equal(initial.readyPercent, 60);
  assert.equal(initial.shippable, false);
  assert.equal(initial.userInteracted, false);

  // Hover preview marks next undone gate done without setting userInteracted
  const p1 = reduceCraftState("ship-gates", initial, { type: "preview-step" });
  assert.equal(p1.readyCount, 4);
  assert.equal(p1.readyPercent, 80);
  assert.equal(p1.userInteracted, false);
  const pEnd = reduceCraftState("ship-gates", p1, { type: "hover-end" });
  assert.equal(pEnd.readyCount, 3);
  assert.equal(pEnd.readyPercent, 60);

  const afterG4 = reduceCraftState("ship-gates", initial, { type: "toggle-gate", gateId: "g4" });
  assert.equal(afterG4.readyCount, 4);
  assert.equal(afterG4.readyPercent, 80);
  assert.equal(afterG4.shippable, false);
  assert.equal(afterG4.userInteracted, true);

  // Hover preview & hover-end are locked out after user click
  assert.equal(reduceCraftState("ship-gates", afterG4, { type: "preview-step" }), afterG4);
  assert.equal(reduceCraftState("ship-gates", afterG4, { type: "hover-end" }), afterG4);

  const afterG5 = reduceCraftState("ship-gates", afterG4, { type: "toggle-gate", gateId: "g5" });
  assert.equal(afterG5.readyCount, 5);
  assert.equal(afterG5.readyPercent, 100);
  assert.equal(afterG5.shippable, true);

  const afterG1Off = reduceCraftState("ship-gates", afterG5, { type: "toggle-gate", gateId: "g1" });
  assert.equal(afterG1Off.readyCount, 4);
  assert.equal(afterG1Off.readyPercent, 80);
  assert.equal(afterG1Off.shippable, false);

  const resetGates = reduceCraftState("ship-gates", afterG5, { type: "reset" });
  assert.equal(resetGates.readyCount, 3);
  assert.equal(resetGates.readyPercent, 60);
  assert.equal(resetGates.shippable, false);

  const noInitialReset = reduceCraftState("ship-gates", { gates: afterG5.gates }, { type: "reset" });
  assert.equal(noInitialReset.gates.length, 5);
  assert.equal(noInitialReset.readyCount, 5);
});

test("buildEngineeringCraftMarkup renders luminous studio plates, zero toolbar clutter, zero preaching copy, and escapes XSS", () => {
  const html = buildEngineeringCraftMarkup(engineeringCraftData);
  assert.ok(html.includes('id="craft-h"'));
  assert.ok(!/\sonclick\s*=/i.test(html));
  assert.ok(!/\sonerror\s*=/i.test(html));
  assert.ok(!/\sstyle\s*=/i.test(html), "#craft markup must contain zero inline style attributes");

  // All 4 studio plate backdrop wrappers exist
  for (const kind of ["diff-review", "terminal-run", "state-board", "ship-gates"]) {
    assert.ok(html.includes(`craft-plate--${kind}`), `Missing studio plate wrapper for ${kind}`);
  }

  // Zero CV buzzword meta copy and zero uppercase skill sub-labels rendered
  for (const card of engineeringCraftData) {
    assert.ok(!html.includes(card.cvBuzzwordReplaced), `Must not render cvBuzzwordReplaced for ${card.id}`);
    assert.ok(!html.includes(card.skillLabel), `Must not render skillLabel sub-label for ${card.id}`);
    const escapedHeadline = card.headline.replaceAll("&", "&amp;");
    assert.ok(html.includes(`<h3 class="craft-card__headline">${escapedHeadline}</h3>`), `Missing h3 for ${card.id}`);
  }

  // Zero legacy external toolbar buttons
  for (const bannedBtnText of [
    ">Show fix<",
    ">Reset gates<",
    ">Step next<",
    ">Re-run all<",
    ">Advance<",
    ">Try skip<",
    ">Reset board<",
    ">Reset checklist<"
  ]) {
    assert.ok(!html.includes(bannedBtnText), `Legacy toolbar button must be removed: ${bannedBtnText}`);
  }

  // Auto-looping button must NOT spam aria-live; hidden suggestion & done rows carry aria-hidden="true"
  assert.ok(!html.includes('class="craft-diff__apply-content" aria-live="polite"'));
  assert.ok(html.includes('data-diff-sug="closed" aria-hidden="true"'));
  assert.ok(html.includes('data-done-visible="true" aria-hidden="false"'));
  assert.ok(html.includes("SkillVerify &amp; Bedlam Transition Board"));

  // Exactly one circular pause toggle (Card 1 header only)
  const pauseButtons = html.match(/data-craft-action="toggle-pause"/g) || [];
  assert.equal(pauseButtons.length, 1);
  assert.ok(html.includes('aria-label="Pause animation"'));

  // Native <progress> elements on both terminal-run and ship-gates
  const progressEls = html.match(/<progress\b/g) || [];
  assert.equal(progressEls.length, 2, "Expected native <progress> on terminal-run and ship-gates");

  // State-board stage buttons must carry item-scoped aria-labels (no duplicate bare "Locked" labels)
  const boardPillTags = html.match(/<button\b[^>]*class="craft-board__pill"[^>]*>/g) || [];
  assert.ok(boardPillTags.length >= 3, "Expected >= 3 state-board pill buttons");
  for (const tag of boardPillTags) {
    assert.match(tag, /aria-label="[^"]+: (?:Locked|In Progress|Verified)\. Activate to advance stage\."/);
  }

  // XSS escaping across every card kind
  const xssDiffCard = {
    id: "xss-diff",
    skillLabel: '<script>alert("label")</script>',
    cvBuzzwordReplaced: 'Replaces "<b>buzz</b>" & junk',
    headline: '<img src=x onerror=alert(1)>',
    description: "Safe & 'sound'",
    fragmentKind: "diff-review",
    loop: true,
    interactiveSpec: {
      repo: "evil/<repo>",
      file: "dir/<xss>/a&b.js",
      hunk: "@@ <hunk> @@ sig(<x>)",
      beforeLine: "<script>bad()</script>",
      afterLine: '"good" & safe',
      note: "Note <b onclick=x>here</b>"
    }
  };
  const xssDiffHtml = buildCraftCardMarkup(xssDiffCard, createInitialCraftState(xssDiffCard));
  assert.ok(!xssDiffHtml.includes("<script>"));
  assert.ok(!/<img[^>]*onerror/i.test(xssDiffHtml));
  assert.ok(!/<[^>]*\sonclick\s*=/i.test(xssDiffHtml));
  assert.ok(xssDiffHtml.includes("&lt;b onclick=x&gt;here&lt;/b&gt;"));
  assert.ok(xssDiffHtml.includes("&lt;img src=x onerror=alert(1)&gt;"));
  assert.ok(xssDiffHtml.includes("&lt;script&gt;bad()&lt;/script&gt;"));
  assert.ok(!xssDiffHtml.includes("buzz"), "Must omit cvBuzzwordReplaced even on XSS cards");

  const xssTermCard = {
    id: "xss-term",
    headline: "Term",
    description: "Desc",
    fragmentKind: "terminal-run",
    interactiveSpec: {
      cwd: "~/<b>dir</b>",
      command: "echo <script>1</script>",
      steps: [{ cmd: "a&b", detail: "<img src=x>" }]
    }
  };
  const xssTermHtml = buildCraftCardMarkup(xssTermCard, createInitialCraftState(xssTermCard));
  assert.ok(!xssTermHtml.includes("<script>"));
  assert.ok(!xssTermHtml.includes("<img src=x>"));
  assert.ok(xssTermHtml.includes("~/&lt;b&gt;dir&lt;/b&gt;"));
  assert.ok(xssTermHtml.includes("echo &lt;script&gt;1&lt;/script&gt;"));

  const xssBoardCard = {
    id: "xss-board",
    headline: "Board",
    description: "Desc",
    fragmentKind: "state-board",
    interactiveSpec: {
      items: [{ id: "x1", label: "<b>Item</b>", stage: 0, guard: "Guard <x>" }]
    }
  };
  const xssBoardHtml = buildCraftCardMarkup(xssBoardCard, createInitialCraftState(xssBoardCard));
  assert.ok(!xssBoardHtml.includes("<b>Item</b>"));
  assert.ok(xssBoardHtml.includes("&lt;b&gt;Item&lt;/b&gt;"));
  assert.ok(xssBoardHtml.includes("Guard &lt;x&gt;"));

  const xssGatesCard = {
    id: "xss-gates",
    headline: "Gates",
    description: "Desc",
    fragmentKind: "ship-gates",
    interactiveSpec: {
      title: "Gate <b>title</b>",
      gates: [{ id: "xg", label: "<script>g()</script>", done: false }]
    }
  };
  const xssGatesHtml = buildCraftCardMarkup(xssGatesCard, createInitialCraftState(xssGatesCard));
  assert.ok(!xssGatesHtml.includes("<script>"));
  assert.ok(xssGatesHtml.includes("Gate &lt;b&gt;title&lt;/b&gt;"));
  assert.ok(xssGatesHtml.includes("&lt;script&gt;g()&lt;/script&gt;"));
});

test("renderEngineeringCraft manages phased auto-loop, terminal replay, board filters/guards, gate toggles, and teardown cleanly", () => {
  function setupCraftEnv({ reducedMotion = false, withIO = false } = {}) {
    let nextTimerId = 1;
    const mediaListeners = new Set();
    let ioCallback = null;
    let ioDisconnected = false;
    const timeouts = new Map();
    const docListeners = new Map();
    const mount = createFakeElement("div", { id: "craft-mount" });
    const cardEls = new Map();
    const innerButtonSharedId = createFakeElement("button", {
      "data-craft-id": "craft-diff-review",
      "data-craft-control": "diff-toggle-pause"
    });

    function syncCardEl(cardId) {
      if (!cardEls.has(cardId)) {
        const cardEl = createFakeElement("article", {
          class: "craft-card",
          "data-craft-card": cardId,
          "data-craft-id": cardId
        });
        cardEl.querySelectorAll = (sel) => {
          if (sel === "[data-craft-control]") {
            const specialBtn = createFakeElement("button", { "data-craft-control": 'special"id]' });
            return [specialBtn, innerButtonSharedId];
          }
          return [];
        };
        cardEls.set(cardId, cardEl);
      }
      return cardEls.get(cardId);
    }

    mount.querySelectorAll = (sel) => {
      if (sel === "[data-craft-card]") return engineeringCraftData.map((c) => syncCardEl(c.id));
      // Regression trap: matching [data-craft-id] returns inner buttons AFTER articles!
      if (sel === "[data-craft-id]") return [...engineeringCraftData.map((c) => syncCardEl(c.id)), innerButtonSharedId];
      return [];
    };

    const fakeDoc = {
      hidden: false,
      activeElement: null,
      getElementById(id) {
        return id === "craft-mount" ? mount : null;
      },
      addEventListener(type, fn) {
        if (!docListeners.has(type)) docListeners.set(type, new Set());
        docListeners.get(type).add(fn);
      },
      removeEventListener(type, fn) {
        docListeners.get(type)?.delete(fn);
      },
      dispatch(type) {
        for (const fn of [...(docListeners.get(type) || [])]) fn();
      }
    };

    const fakeWin = {
      matchMedia() {
        return {
          get matches() {
            return reducedMotion;
          },
          addEventListener(type, fn) {
            if (type === "change") mediaListeners.add(fn);
          },
          removeEventListener(type, fn) {
            if (type === "change") mediaListeners.delete(fn);
          }
        };
      }
    };

    if (withIO) {
      fakeWin.IntersectionObserver = class {
        constructor(cb) {
          ioCallback = cb;
        }
        observe() {}
        disconnect() {
          ioDisconnected = true;
        }
      };
    }

    const setTimeoutFn = (fn, ms) => {
      const id = nextTimerId++;
      timeouts.set(id, { fn, ms });
      return id;
    };
    const clearTimeoutFn = (id) => {
      timeouts.delete(id);
    };
    const flushOneTimeout = () => {
      const first = timeouts.entries().next();
      if (first.done) return false;
      const [id, entry] = first.value;
      timeouts.delete(id);
      entry.fn();
      return true;
    };

    return {
      mount,
      cardEls,
      innerButtonSharedId,
      timeouts,
      flushOneTimeout,
      docListeners,
      mediaListeners,
      fakeDoc,
      fakeWin,
      setTimeoutFn,
      clearTimeoutFn,
      triggerIO: (isIntersecting) => ioCallback?.([{ isIntersecting: !isIntersecting }, { isIntersecting }]),
      triggerReducedMotionChange: (matches) => {
        reducedMotion = matches;
        for (const fn of [...mediaListeners]) fn({ matches });
      },
      isIODisconnected: () => ioDisconnected
    };
  }

  const makeClickTarget = (cardEl, attrs) => ({
    closest(sel) {
      if (sel === "[data-craft-action]") return createFakeElement("button", attrs);
      if (sel === "[data-craft-card]") return cardEl;
      return null;
    }
  });

  // Empty gates and empty steps never claim shippable/passed
  const emptyGates = createInitialCraftState({ fragmentKind: "ship-gates", interactiveSpec: { gates: [] } });
  assert.equal(emptyGates.shippable, false);
  assert.equal(emptyGates.readyPercent, 0);
  const emptySteps = createInitialCraftState({ fragmentKind: "terminal-run", interactiveSpec: { steps: [] } });
  assert.equal(emptySteps.status, "idle");
  assert.equal(emptySteps.completedCount, 0);

  // Reduced motion renders disabled circular pause button and starts zero timers
  const rmEnv = setupCraftEnv({ reducedMotion: true });
  const rmTeardown = renderEngineeringCraft("craft-mount", engineeringCraftData, {
    doc: rmEnv.fakeDoc,
    win: rmEnv.fakeWin,
    setTimeoutFn: rmEnv.setTimeoutFn,
    clearTimeoutFn: rmEnv.clearTimeoutFn
  });
  assert.equal(rmEnv.timeouts.size, 0);
  assert.ok(rmEnv.mount.innerHTML.includes('aria-label="Auto-loop off (reduced motion)"'));
  assert.ok(rmEnv.mount.innerHTML.includes('aria-pressed="true"'));
  assert.ok(/data-craft-control="diff-toggle-pause"[^>]*disabled/.test(rmEnv.mount.innerHTML));
  rmEnv.triggerReducedMotionChange(false);
  assert.ok(rmEnv.cardEls.get("craft-diff-review").innerHTML.includes('aria-label="Resume animation"'));
  assert.equal(rmEnv.timeouts.size, 0);
  rmTeardown();
  assert.equal(rmEnv.mediaListeners.size, 0);

  // Below-fold IO mount schedules zero timers until intersecting
  const ioEnv = setupCraftEnv({ reducedMotion: false, withIO: true });
  const ioTd = renderEngineeringCraft("craft-mount", engineeringCraftData, {
    doc: ioEnv.fakeDoc,
    win: ioEnv.fakeWin,
    setTimeoutFn: ioEnv.setTimeoutFn,
    clearTimeoutFn: ioEnv.clearTimeoutFn
  });
  assert.equal(ioEnv.timeouts.size, 0, "Below-fold IO mount must not spin timer before intersecting");
  ioEnv.triggerIO(true);
  assert.equal(ioEnv.timeouts.size, 1);

  // Phased auto-loop progresses idle -> applying -> applied -> idle without touching inner button or stealing focus
  ioEnv.fakeDoc.activeElement = null;
  ioEnv.innerButtonSharedId.resetFocus();
  ioEnv.flushOneTimeout();
  assert.equal(ioEnv.innerButtonSharedId.innerHTML, "", "Inner button must never receive nested card markup");
  assert.equal(ioEnv.innerButtonSharedId.isFocused, false, "Background tick must not steal focus when card unfocused");
  assert.ok(ioEnv.cardEls.get("craft-diff-review").innerHTML.includes('data-diff-phase="applying"'));
  ioEnv.flushOneTimeout();
  assert.ok(ioEnv.cardEls.get("craft-diff-review").innerHTML.includes('data-diff-phase="applied"'));
  assert.ok(ioEnv.cardEls.get("craft-diff-review").innerHTML.includes('data-diff-state="fix"'));
  assert.ok(ioEnv.cardEls.get("craft-diff-review").innerHTML.includes('data-diff-sug="open" aria-hidden="false"'));
  ioEnv.flushOneTimeout();
  assert.ok(ioEnv.cardEls.get("craft-diff-review").innerHTML.includes('data-diff-phase="idle"'));
  assert.ok(ioEnv.cardEls.get("craft-diff-review").innerHTML.includes('data-diff-sug="closed" aria-hidden="true"'));

  // Hidden document cancels pending timer and resumes on visible
  ioEnv.fakeDoc.hidden = true;
  ioEnv.fakeDoc.dispatch("visibilitychange");
  assert.equal(ioEnv.timeouts.size, 0);
  ioEnv.fakeDoc.hidden = false;
  ioEnv.fakeDoc.dispatch("visibilitychange");
  assert.equal(ioEnv.timeouts.size, 1);
  ioTd();
  assert.equal(ioEnv.isIODisconnected(), true);
  assert.equal(ioEnv.timeouts.size, 0);

  // Manual toggle flips immediately to applied, pauses loop, and never reverts
  const env = setupCraftEnv({ reducedMotion: false });
  const td1 = renderEngineeringCraft("craft-mount", engineeringCraftData, {
    doc: env.fakeDoc,
    win: env.fakeWin,
    setTimeoutFn: env.setTimeoutFn,
    clearTimeoutFn: env.clearTimeoutFn
  });
  const diffCardEl = env.cardEls.get("craft-diff-review");
  assert.equal(env.timeouts.size, 1);

  env.mount.dispatch("click", {
    target: makeClickTarget(diffCardEl, {
      "data-craft-action": "toggle-fix",
      "data-craft-id": "craft-diff-review",
      "data-craft-control": "diff-toggle-fix"
    })
  });
  assert.equal(env.timeouts.size, 0, "Manual toggle must cancel pending auto-loop timer");
  assert.ok(diffCardEl.innerHTML.includes('data-diff-phase="applied"'));
  assert.ok(diffCardEl.innerHTML.includes('aria-label="Resume animation"'));

  // Resume restarts phased auto-loop and subsequent tick advances applied -> idle
  env.mount.dispatch("click", {
    target: makeClickTarget(diffCardEl, {
      "data-craft-action": "toggle-pause",
      "data-craft-id": "craft-diff-review",
      "data-craft-control": "diff-toggle-pause"
    })
  });
  assert.equal(env.timeouts.size, 1);
  assert.ok(diffCardEl.innerHTML.includes('aria-label="Pause animation"'));
  env.flushOneTimeout();
  assert.ok(diffCardEl.innerHTML.includes('data-diff-phase="idle"'));

  // Terminal-run click replays sequentially 0 -> 1 -> 2 -> 3 -> 4 -> Done
  const termCardEl = env.cardEls.get("craft-terminal-run");
  env.mount.dispatch("click", {
    target: makeClickTarget(termCardEl, {
      "data-craft-action": "start-replay",
      "data-craft-id": "craft-terminal-run",
      "data-craft-control": "term-replay"
    })
  });
  assert.ok(termCardEl.innerHTML.includes("0 of 4 stages"));
  assert.ok(termCardEl.innerHTML.includes('data-term-replaying="true"'));
  // Drain replay timers (4 steps)
  for (let step = 1; step <= 4; step++) {
    const beforeCount = env.timeouts.size;
    assert.ok(beforeCount >= 2, `Expected diff loop + terminal replay timers at step ${step}`);
    // Pick the terminal timer (ms === 240)
    const termEntry = [...env.timeouts.entries()].find(([, v]) => v.ms === 240);
    assert.ok(termEntry, `Expected 240ms terminal replay timer at step ${step}`);
    env.timeouts.delete(termEntry[0]);
    termEntry[1].fn();
    assert.ok(termCardEl.innerHTML.includes(`${step} of 4 stages`));
  }
  assert.ok(termCardEl.innerHTML.includes('data-term-status="passed"'));
  assert.ok(termCardEl.innerHTML.includes('data-done-visible="true"'));

  // State-board sidebar filter + row cycle + Shift+click blocked guard notice
  const boardCardEl = env.cardEls.get("craft-state-board");
  env.mount.dispatch("click", {
    target: makeClickTarget(boardCardEl, {
      "data-craft-action": "set-filter",
      "data-craft-id": "craft-state-board",
      "data-filter": "0",
      "data-craft-control": "board-filter-0"
    })
  });
  assert.ok(boardCardEl.innerHTML.includes('data-filter="0" data-craft-control="board-filter-0" aria-pressed="true"'));
  assert.ok(boardCardEl.innerHTML.includes("Proctored quiz"));
  assert.ok(!boardCardEl.innerHTML.includes("Grooming track"));

  // Shift+click Locked row triggers attempt-skip inline guard badge
  env.mount.dispatch("click", {
    shiftKey: true,
    target: makeClickTarget(boardCardEl, {
      "data-craft-action": "cycle-stage",
      "data-craft-id": "craft-state-board",
      "data-item-id": "bd-1",
      "data-craft-control": "board-stage-bd-1"
    })
  });
  assert.ok(boardCardEl.innerHTML.includes('data-blocked="true"'));
  assert.ok(boardCardEl.innerHTML.includes("Block &gt; Allow RLS"));

  // Normal click cycles Locked -> In Progress, removing sv-1 from the active "0" filter view
  env.mount.dispatch("click", {
    target: makeClickTarget(boardCardEl, {
      "data-craft-action": "cycle-stage",
      "data-craft-id": "craft-state-board",
      "data-item-id": "sv-1",
      "data-craft-control": "board-stage-sv-1"
    })
  });
  assert.ok(boardCardEl.innerHTML.includes('data-blocked="false"'));
  assert.ok(
    !boardCardEl.innerHTML.includes('data-craft-control="board-stage-sv-1"'),
    "Cycled row must leave the active Locked filter list"
  );
  assert.ok(boardCardEl.innerHTML.includes("Proctored quiz → In Progress"));
  assert.ok(boardCardEl.innerHTML.includes("Audio-blind voice clip"));

  // Ship-gates row click updates 3 of 5 -> 4 of 5 and <progress value="80">
  const gatesCardEl = env.cardEls.get("craft-ship-gates");
  env.mount.dispatch("click", {
    target: makeClickTarget(gatesCardEl, {
      "data-craft-action": "toggle-gate",
      "data-craft-id": "craft-ship-gates",
      "data-gate-id": "g4",
      "data-craft-control": "gate-g4"
    })
  });
  assert.ok(gatesCardEl.innerHTML.includes("4 of 5"));
  assert.ok(gatesCardEl.innerHTML.includes('<progress class="craft-gates__progress" max="100" value="80"'));
  assert.ok(!gatesCardEl.innerHTML.includes('style="width:'));

  // Re-initializing cleans up old listeners and timers
  const td2 = renderEngineeringCraft("craft-mount", engineeringCraftData, {
    doc: env.fakeDoc,
    win: env.fakeWin,
    setTimeoutFn: env.setTimeoutFn,
    clearTimeoutFn: env.clearTimeoutFn
  });
  assert.equal(env.mount.listenerCount("click"), 1);
  assert.equal(env.timeouts.size, 1);

  td2();
  assert.equal(env.mount.listenerCount("click"), 0);
  assert.equal(env.timeouts.size, 0);
  assert.equal(env.docListeners.get("visibilitychange")?.size || 0, 0);
  assert.equal(env.mediaListeners.size, 0);
  td1();
});

test("renderEngineeringCraft in-place patchers, mouse/touch hover guards, focus fallback, and interrupted-state settling", () => {
  const timeouts = new Map();
  let nextId = 1;
  const setTimeoutFn = (fn, ms) => {
    const id = nextId++;
    timeouts.set(id, { fn, ms });
    return id;
  };
  const clearTimeoutFn = (id) => timeouts.delete(id);
  const mediaListeners = new Set();
  let reducedMotion = false;
  const docListeners = new Map();

  // In-place DOM node stubs exposing querySelector/querySelectorAll/textContent/value
  const addStat = createFakeElement("span", { class: "craft-diff__stat--add" });
  const delStat = createFakeElement("span", { class: "craft-diff__stat--del" });
  const targetLn = createFakeElement("div", { class: "craft-diff__ln--target" });
  const sugEl = createFakeElement("div", { class: "craft-diff__sug" });
  const applyContent = createFakeElement("span", { class: "craft-diff__apply-content" });
  const applyBtn = createFakeElement("button", { class: "craft-diff__apply-btn" });
  applyBtn.querySelector = (sel) => (sel === ".craft-diff__apply-content" ? applyContent : null);
  const diffWin = createFakeElement("div", { class: "craft-window--diff" });
  diffWin.querySelector = (sel) => {
    if (sel === ".craft-diff__stat--add") return addStat;
    if (sel === ".craft-diff__stat--del") return delStat;
    if (sel === ".craft-diff__ln--target") return targetLn;
    if (sel === ".craft-diff__sug") return sugEl;
    if (sel === ".craft-diff__apply-btn") return applyBtn;
    return null;
  };
  const pauseDisc = createFakeElement("span", { class: "craft-pause__disc" });
  const pauseBtn = createFakeElement("button", { class: "craft-pause" });
  pauseBtn.querySelector = (sel) => (sel === ".craft-pause__disc" ? pauseDisc : null);
  const diffCardEl = createFakeElement("article", { "data-craft-card": "craft-diff-review" });
  diffCardEl.querySelector = (sel) => {
    if (sel === ".craft-window--diff") return diffWin;
    if (sel === ".craft-pause") return pauseBtn;
    return null;
  };

  const termBar = createFakeElement("progress", { class: "craft-term__bar" });
  const termCount = createFakeElement("span", { class: "craft-term__count" });
  const termDone = createFakeElement("span", { class: "craft-term__done" });
  const termRows = [0, 1, 2, 3].map(() => createFakeElement("span", { class: "craft-term__row" }));
  const termWin = createFakeElement("button", { class: "craft-window--term" });
  termWin.querySelector = (sel) => {
    if (sel === ".craft-term__bar") return termBar;
    if (sel === ".craft-term__count") return termCount;
    if (sel === ".craft-term__done") return termDone;
    return null;
  };
  termWin.querySelectorAll = (sel) => (sel === ".craft-term__row" ? termRows : []);
  const termCardEl = createFakeElement("article", { "data-craft-card": "craft-terminal-run" });
  termCardEl.querySelector = (sel) => (sel === ".craft-window--term" ? termWin : null);

  const filter0Btn = createFakeElement("button", { "data-craft-control": "board-filter-0" });
  const boardCardEl = createFakeElement("article", { "data-craft-card": "craft-state-board" });
  boardCardEl.querySelectorAll = (sel) => (sel === "[data-craft-control]" ? [filter0Btn] : []);

  const gateMeta = createFakeElement("span", { class: "craft-gates__meta" });
  const gateBar = createFakeElement("progress", { class: "craft-gates__progress" });
  const gateChecks = new Map();
  const gateRows = ["g1", "g2", "g3", "g4", "g5"].map((id) => {
    const chk = createFakeElement("span", { class: "craft-gate__check" });
    gateChecks.set(id, chk);
    const row = createFakeElement("button", { class: "craft-gate__row", "data-gate-id": id });
    row.querySelector = (sel) => (sel === ".craft-gate__check" ? chk : null);
    return row;
  });
  const gatesWin = createFakeElement("div", { class: "craft-window--gates" });
  gatesWin.querySelector = (sel) => {
    if (sel === ".craft-gates__meta") return gateMeta;
    if (sel === ".craft-gates__progress") return gateBar;
    return null;
  };
  gatesWin.querySelectorAll = (sel) => (sel === ".craft-gate__row" ? gateRows : []);
  const gatesCardEl = createFakeElement("article", { "data-craft-card": "craft-ship-gates" });
  gatesCardEl.querySelector = (sel) => (sel === ".craft-window--gates" ? gatesWin : null);

  const mount = createFakeElement("div", { id: "craft-mount" });
  mount.querySelectorAll = (sel) =>
    sel === "[data-craft-card]" ? [diffCardEl, termCardEl, boardCardEl, gatesCardEl] : [];

  const fakeDoc = {
    hidden: false,
    activeElement: null,
    getElementById: (id) => (id === "craft-mount" ? mount : null),
    addEventListener(type, fn) {
      if (!docListeners.has(type)) docListeners.set(type, new Set());
      docListeners.get(type).add(fn);
    },
    removeEventListener(type, fn) {
      docListeners.get(type)?.delete(fn);
    },
    dispatch(type) {
      for (const fn of [...(docListeners.get(type) || [])]) fn();
    }
  };
  const fakeWin = {
    matchMedia: () => ({
      get matches() {
        return reducedMotion;
      },
      addEventListener: (t, fn) => t === "change" && mediaListeners.add(fn),
      removeEventListener: (t, fn) => t === "change" && mediaListeners.delete(fn)
    })
  };

  const td = renderEngineeringCraft("craft-mount", engineeringCraftData, {
    doc: fakeDoc,
    win: fakeWin,
    setTimeoutFn,
    clearTimeoutFn
  });

  // 1. In-place diff-review sync & pause settling from "applying" -> "idle"
  const diffTimer = [...timeouts.entries()][0];
  timeouts.delete(diffTimer[0]);
  diffTimer[1].fn(); // idle -> applying
  assert.equal(diffWin.getAttribute("data-diff-phase"), "applying");
  assert.ok(applyContent.innerHTML.includes("Applying"));
  // Pausing while applying settles cleanly back to idle (no stuck spinner!)
  mount.dispatch("click", {
    target: { closest: (s) => (s === "[data-craft-action]" ? createFakeElement("button", { "data-craft-action": "toggle-pause", "data-craft-id": "craft-diff-review", "data-craft-control": "diff-toggle-pause" }) : null) }
  });
  assert.equal(diffWin.getAttribute("data-diff-phase"), "idle");
  assert.equal(pauseBtn.getAttribute("aria-label"), "Resume animation");
  // Manual toggle updates in-place stats, aria-hidden, and button state
  mount.dispatch("click", {
    target: { closest: (s) => (s === "[data-craft-action]" ? createFakeElement("button", { "data-craft-action": "toggle-fix", "data-craft-id": "craft-diff-review", "data-craft-control": "diff-toggle-fix" }) : null) }
  });
  assert.equal(addStat.textContent, "+6");
  assert.equal(delStat.textContent, "-2");
  assert.equal(sugEl.getAttribute("aria-hidden"), "false");
  assert.equal(applyBtn.getAttribute("aria-pressed"), "true");

  // 2. Touch pointerenter is ignored; mouse hover previews & reverts; click permanently locks out hover
  termCardEl.dispatch("pointerenter", { pointerType: "touch" });
  assert.equal(termWin.getAttribute("data-term-replaying"), null, "Touch pointerenter must be ignored");
  termCardEl.dispatch("pointerenter", { pointerType: "mouse" });
  assert.equal(termWin.getAttribute("data-term-replaying"), "true");
  assert.equal(termBar.value, 0);
  assert.equal(termDone.getAttribute("aria-hidden"), "true");
  assert.equal(termRows[0].getAttribute("data-step-state"), "wait");
  // Hiding tab settles interrupted terminal replay cleanly instead of hanging forever
  fakeDoc.hidden = true;
  fakeDoc.dispatch("visibilitychange");
  assert.equal(termWin.getAttribute("data-term-replaying"), "false");
  assert.equal(termWin.getAttribute("data-term-status"), "passed");
  assert.equal(termBar.value, 100);
  assert.equal(termDone.getAttribute("aria-hidden"), "false");
  fakeDoc.hidden = false;
  fakeDoc.dispatch("visibilitychange");

  // 3. Mouse hover click lockout on terminal-run
  mount.dispatch("click", {
    target: { closest: (s) => (s === "[data-craft-action]" ? createFakeElement("button", { "data-craft-action": "start-replay", "data-craft-id": "craft-terminal-run", "data-craft-control": "term-replay" }) : null) }
  });
  // Settle via reduced-motion switch
  reducedMotion = true;
  for (const fn of [...mediaListeners]) fn({ matches: true });
  assert.equal(termWin.getAttribute("data-term-status"), "passed");
  reducedMotion = false;
  for (const fn of [...mediaListeners]) fn({ matches: false });
  // Hover after user click must be ignored
  termCardEl.dispatch("pointerenter", { pointerType: "mouse" });
  assert.equal(termWin.getAttribute("data-term-status"), "passed", "Mouse hover after click must not hijack terminal");

  // 4. In-place ship-gates hover sweep reverts on reduced-motion change & updates on click
  gatesCardEl.dispatch("pointerenter", { pointerType: "mouse" });
  const gateTimer = [...timeouts.entries()].find(([, v]) => v.ms === 260);
  assert.ok(gateTimer, "Mouse hover on ship-gates schedules preview step");
  timeouts.delete(gateTimer[0]);
  gateTimer[1].fn();
  assert.equal(gateBar.value, 80);
  assert.equal(gateRows[3].getAttribute("aria-pressed"), "true");
  // Flipping reducedMotion while hovered reverts untouched preview cleanly
  reducedMotion = true;
  for (const fn of [...mediaListeners]) fn({ matches: true });
  assert.equal(gateBar.value, 60);
  assert.equal(gateRows[3].getAttribute("aria-pressed"), "false");
  // Manual click updates in-place & shows Ready at 5/5
  mount.dispatch("click", {
    target: { closest: (s) => (s === "[data-craft-action]" ? createFakeElement("button", { "data-craft-action": "toggle-gate", "data-craft-id": "craft-ship-gates", "data-gate-id": "g4", "data-craft-control": "gate-g4" }) : null) }
  });
  mount.dispatch("click", {
    target: { closest: (s) => (s === "[data-craft-action]" ? createFakeElement("button", { "data-craft-action": "toggle-gate", "data-craft-id": "craft-ship-gates", "data-gate-id": "g5", "data-craft-control": "gate-g5" }) : null) }
  });
  assert.equal(gatesWin.getAttribute("data-shippable"), "true");
  assert.ok(gateMeta.innerHTML.includes("Ready"));
  assert.equal(gateBar.value, 100);

  // 5. Cycling a filtered state-board row falls back focus to active filter button (board-filter-0)
  filter0Btn.resetFocus();
  mount.dispatch("click", {
    target: { closest: (s) => (s === "[data-craft-action]" ? createFakeElement("button", { "data-craft-action": "set-filter", "data-craft-id": "craft-state-board", "data-filter": "0", "data-craft-control": "board-filter-0" }) : null) }
  });
  filter0Btn.resetFocus();
  mount.dispatch("click", {
    target: { closest: (s) => (s === "[data-craft-action]" ? createFakeElement("button", { "data-craft-action": "cycle-stage", "data-craft-id": "craft-state-board", "data-item-id": "sv-1", "data-craft-control": "board-stage-sv-1" }) : null) }
  });
  assert.equal(filter0Btn.isFocused, true, "Focus must fall back to active filter button when row disappears from filter");

  td();
  assert.equal(timeouts.size, 0);
});

test("computeWorkflowLayout positions all 4 n8n workflows without overlaps and routes valid cubic beziers", () => {
  const BEZIER_RE =
    /^M -?\d+(?:\.\d+)? -?\d+(?:\.\d+)? C -?\d+(?:\.\d+)? -?\d+(?:\.\d+)?, -?\d+(?:\.\d+)? -?\d+(?:\.\d+)?, -?\d+(?:\.\d+)? -?\d+(?:\.\d+)?$/;

  const empty = computeWorkflowLayout(null);
  assert.deepEqual(empty.nodes, []);
  assert.deepEqual(empty.edges, []);
  assert.equal(empty.width, 0);
  assert.equal(empty.height, 0);

  for (const wf of workflowsSection.items) {
    const layout = computeWorkflowLayout(wf);
    assert.ok(layout.nodes.length >= 5, `${wf.id} must have >= 5 positioned nodes`);
    assert.equal(layout.nodes.length, wf.nodes.length);
    assert.equal(layout.edges.length, wf.edges.length);
    assert.ok(Number.isFinite(layout.width) && layout.width > 0);
    assert.ok(Number.isFinite(layout.height) && layout.height > 0);

    // Zero bounding-box overlaps across every node pair
    for (let i = 0; i < layout.nodes.length; i++) {
      const a = layout.nodes[i];
      assert.ok(Number.isFinite(a.x) && Number.isFinite(a.y) && Number.isFinite(a.cx) && Number.isFinite(a.cy));
      for (let j = i + 1; j < layout.nodes.length; j++) {
        const b = layout.nodes[j];
        const overlaps =
          a.x < b.x + b.width &&
          a.x + a.width > b.x &&
          a.y < b.y + b.height &&
          a.y + a.height > b.y;
        assert.equal(overlaps, false, `${wf.id} nodes ${a.id} and ${b.id} must not overlap`);
      }
    }

    for (const edge of layout.edges) {
      assert.match(edge.d, BEZIER_RE, `${wf.id} edge ${edge.from}->${edge.to} invalid cubic bezier: ${edge.d}`);
      assert.ok(Number.isFinite(edge.labelX) && Number.isFinite(edge.labelY));
    }
  }

  // Explicitly verify same-column vertical direction and right-to-left geometry
  const hfLayout = computeWorkflowLayout(workflowsSection.items[0]);
  const hfExtract = hfLayout.nodes.find((n) => n.id === "hf-extract");
  const hfCheck = hfLayout.nodes.find((n) => n.id === "hf-check");
  const hfVert = hfLayout.edges.find((e) => e.from === "hf-extract" && e.to === "hf-check");
  assert.ok(hfVert, "Expected hf-extract -> hf-check vertical edge");
  assert.match(hfVert.d, BEZIER_RE);
  assert.ok(hfVert.d.startsWith(`M ${hfExtract.cx} ${hfExtract.y + hfExtract.height} `), "Going-down edge must leave bottom port");
  assert.ok(hfVert.d.endsWith(`, ${hfCheck.cx} ${hfCheck.y}`), "Going-down edge must enter top port");

  const gmLayout = computeWorkflowLayout(workflowsSection.items[3]);
  const gmVert = gmLayout.edges.find((e) => e.from === "gm-send-draft" && e.to === "gm-approve");
  assert.ok(gmVert, "Expected gm-send-draft -> gm-approve vertical edge");
  assert.match(gmVert.d, BEZIER_RE);

  const sqlLayout = computeWorkflowLayout(workflowsSection.items[2]);
  const sqlSchema = sqlLayout.nodes.find((n) => n.id === "sql-schema");
  const sqlAgent = sqlLayout.nodes.find((n) => n.id === "sql-agent");
  const sqlRtl = sqlLayout.edges.find((e) => e.from === "sql-schema" && e.to === "sql-agent");
  assert.ok(sqlRtl, "Expected sql-schema -> sql-agent right-to-left edge");
  assert.match(sqlRtl.d, BEZIER_RE);
  assert.ok(sqlRtl.d.startsWith(`M ${sqlSchema.x} ${sqlSchema.cy} `), "RTL edge must leave left port");
  assert.ok(sqlRtl.d.endsWith(`, ${sqlAgent.x + sqlAgent.width} ${sqlAgent.cy}`), "RTL edge must enter right port");

  // Self-loop midpoint sits outside the node card (never painted underneath)
  const selfLoop = computeWorkflowLayout({
    id: "self",
    nodes: [{ id: "s1", label: "S", sub: "", kind: "trigger", icon: "/icons/n8n.svg", col: 0, row: 0, inspectorNote: "s" }],
    edges: [{ from: "s1", to: "s1", branchLabel: "Retry" }]
  });
  assert.ok(
    selfLoop.edges[0].labelX > selfLoop.nodes[0].x + selfLoop.nodes[0].width,
    "Self-loop label must sit outside node right edge"
  );
  const selfLoopRightEdge = selfLoop.edges[0].labelX + Math.max(46, Math.round("Retry".length * 6.8 + 16)) / 2;
  assert.ok(
    selfLoopRightEdge <= selfLoop.width,
    `Self-loop label right edge (${selfLoopRightEdge}) must fit inside layout.width (${selfLoop.width})`
  );

  // Dangling edges are omitted, duplicate (col, row) nudges, and duplicate node IDs dedupe
  const advLayout = computeWorkflowLayout({
    id: "adv",
    nodes: [
      { id: "n1", label: "A", sub: "", kind: "trigger", icon: "/icons/n8n.svg", col: 0, row: 0, inspectorNote: "a" },
      { id: "n1", label: "Dup", sub: "", kind: "ai", icon: "/icons/n8n.svg", col: 1, row: 0, inspectorNote: "dup" },
      { id: "n2", label: "B", sub: "", kind: "ai", icon: "/icons/n8n.svg", col: 0, row: 0, inspectorNote: "b" }
    ],
    edges: [
      { from: "n1", to: "n2" },
      { from: "n1", to: "missing-id" }
    ]
  });
  assert.equal(advLayout.nodes.length, 2, "Duplicate node.id must be deduplicated");
  assert.equal(advLayout.edges.length, 1);
  assert.notEqual(advLayout.nodes[0].y, advLayout.nodes[1].y, "Duplicate (col, row) nodes must be separated");
});

test("buildWorkflowCanvasMarkup renders accessible tablist, SVG wires, inspector, XSS escaping, and safe previewImage", () => {
  const html = buildWorkflowCanvasMarkup(workflowsSection);
  assert.ok(html.includes('role="tablist"'));
  const tabs = html.match(/role="tab"/g) || [];
  assert.equal(tabs.length, 4);
  assert.equal((html.match(/aria-selected="true"/g) || []).length, 1);
  assert.equal((html.match(/tabindex="0"/g) || []).length, 1);
  assert.ok(html.includes('class="wf-wires"'));
  assert.ok(html.includes("Pause pulse"));
  assert.ok(html.includes('rel="noopener noreferrer"'));
  assert.ok(!html.includes('data-wf-view-toggle="true"'), "No previewImage on default workflows -> no toggle button");
  assert.ok(!/\sonclick\s*=/i.test(html));
  assert.ok(!/\sonerror\s*=/i.test(html));

  // Workflow heading h3 must precede category/tag metadata (no kicker above heading)
  const firstWf = workflowsSection.items[0];
  const idxH3 = html.indexOf(`<h3 class="wf-panel__title">${firstWf.name}</h3>`);
  const idxMeta = html.indexOf(firstWf.category.replaceAll("&", "&amp;"));
  assert.ok(idxH3 > -1 && idxMeta > -1 && idxH3 < idxMeta);

  // XSS payloads escaped and javascript: previewImage omitted
  const evilSection = {
    repoUrl: "javascript:alert(1)",
    items: [
      {
        id: "evil-wf",
        name: '<script>alert("wf")</script>',
        category: "Cat & <b>Tag</b>",
        tag: "Safe",
        summary: "Summary <img src=x onerror=alert(1)>",
        workflowPath: "workflows/evil.json",
        previewImage: "javascript:alert(2)",
        nodes: [
          {
            id: "e1",
            label: "<b>Node</b>",
            sub: "sub & 'q'",
            kind: "trigger",
            icon: "javascript:alert(3)",
            col: 0,
            row: 0,
            inspectorNote: '<script>badNote()</script>'
          }
        ],
        edges: [
          { from: "e1", to: "e1", branchLabel: "<branch>" }
        ]
      }
    ]
  };
  const evilHtml = buildWorkflowCanvasMarkup(evilSection);
  assert.ok(!evilHtml.includes("<script>"));
  assert.ok(!evilHtml.includes("javascript:"));
  assert.ok(!evilHtml.includes('data-wf-view-toggle="true"'));

  const badProtocolWf = {
    repoUrl: "http://github.com/zeedan27/n8n-automations",
    items: [
      {
        id: "bp",
        name: "Bad Proto",
        category: "Cat",
        tag: "Safe",
        summary: "s",
        workflowPath: "workflows/a.json",
        previewImage: "#top",
        nodes: [
          {
            id: "n1",
            label: "Node",
            sub: "sub",
            kind: "trigger",
            icon: "https://evil.example/pixel.svg",
            col: 0,
            row: 0,
            inspectorNote: "note"
          }
        ],
        edges: []
      }
    ]
  };
  const bpHtml = buildWorkflowCanvasMarkup(badProtocolWf);
  assert.ok(!bpHtml.includes("http://github.com"), "workflow repoUrl must require https:");
  assert.ok(!bpHtml.includes('data-wf-view-toggle="true"'), "previewImage must reject #top");
  assert.ok(!bpHtml.includes("evil.example/pixel.svg"), "node icon must reject cross-origin URLs");
  assert.ok(evilHtml.includes("&lt;script&gt;alert(&quot;wf&quot;)&lt;/script&gt;"));
  assert.ok(evilHtml.includes("&lt;script&gt;badNote()&lt;/script&gt;"));
  assert.ok(evilHtml.includes("Cat &amp; &lt;b&gt;Tag&lt;/b&gt;"));
  assert.ok(evilHtml.includes("sub &amp; &#39;q&#39;"));
  assert.ok(evilHtml.includes("&lt;branch&gt;"));

  // buildWorkflowJsonUrl hardens path traversal, encoded dots, query/hash, and repo query strings
  assert.equal(
    buildWorkflowJsonUrl("https://github.com/zeedan27/n8n-automations", "workflows/a/b.json"),
    "https://github.com/zeedan27/n8n-automations/blob/main/workflows/a/b.json"
  );
  assert.equal(buildWorkflowJsonUrl("https://github.com/zeedan27/n8n-automations", "../secret.json"), null);
  assert.equal(buildWorkflowJsonUrl("https://github.com/zeedan27/n8n-automations", "workflows/%2e%2e/x.json"), null);
  assert.equal(buildWorkflowJsonUrl("https://github.com/zeedan27/n8n-automations", "workflows/a.json?raw=1"), null);
  assert.equal(buildWorkflowJsonUrl("https://github.com/zeedan27/n8n-automations?tab=x", "workflows/a.json"), null);
  assert.equal(buildWorkflowJsonUrl("http://github.com/zeedan27/n8n-automations", "workflows/a.json"), null);

  // Valid previewImage enables toggle button
  const withPreview = {
    repoUrl: "https://github.com/zeedan27/n8n-automations",
    items: [
      {
        ...workflowsSection.items[0],
        previewImage: "/images/projects/apigraft.webp"
      }
    ]
  };
  const previewHtml = buildWorkflowCanvasMarkup(withPreview);
  assert.ok(previewHtml.includes('data-wf-view-toggle="true"'));

  // Inspector markup standalone escaping
  const insp = buildWorkflowInspectorMarkup(evilSection.items[0].nodes[0]);
  assert.ok(insp.includes("&lt;b&gt;Node&lt;/b&gt;"));
  assert.ok(!insp.includes("<script>"));
});

test("renderWorkflowCanvas supports roving keyboard tabs, in-place inspector updates, pulse pause, preview toggle, and teardown", () => {
  function setupWorkflowEnv({ reducedMotion = false } = {}) {
    const mount = createFakeElement("div", { id: "workflows-mount" });
    const inspectorEl = createFakeElement("div", { "data-wf-inspector": "true" });
    const stageWrapEl = createFakeElement("div", { "data-wf-canvas-wrap": "true" });
    const previewImg = createFakeElement("img", { class: "wf-preview__img" });
    const mediaListeners = new Set();
    let tabButtons = [];
    let nodeButtons = [];

    function rebuildMockRefs() {
      const tabIds = (mount.innerHTML.match(/data-wf-tab="([^"]+)"/g) || []).map((m) => m.slice(13, -1));
      tabButtons = tabIds.map((id) => createFakeElement("button", { role: "tab", "data-wf-tab": id }));
      const nodeIds = (mount.innerHTML.match(/data-node-id="([^"]+)"/g) || []).map((m) => m.slice(14, -1));
      nodeButtons = nodeIds.map((id) =>
        createFakeElement("button", { class: "wf-node", "data-node-id": id, "aria-pressed": "false" })
      );
    }

    let _html = "";
    Object.defineProperty(mount, "innerHTML", {
      get() {
        return _html;
      },
      set(v) {
        _html = v;
        rebuildMockRefs();
      },
      configurable: true
    });

    const previewWrapEl = createFakeElement("div", { "data-wf-preview-wrap": "true" });
    mount.querySelector = (sel) => {
      if (sel === "[data-wf-inspector]") return inspectorEl;
      if (sel === "[data-wf-canvas-wrap]") return stageWrapEl;
      if (sel === "[data-wf-preview-wrap]") return previewWrapEl;
      if (sel === ".wf-preview__img") return _html.includes("wf-preview__img") ? previewImg : null;
      return null;
    };
    mount.querySelectorAll = (sel) => {
      if (sel === '[role="tab"]') return tabButtons;
      if (sel === "[data-node-id]") return nodeButtons;
      return [];
    };

    const fakeDoc = {
      activeElement: null,
      getElementById(id) {
        return id === "workflows-mount" ? mount : null;
      }
    };
    const fakeWin = {
      matchMedia() {
        return {
          get matches() {
            return reducedMotion;
          },
          addEventListener(type, fn) {
            if (type === "change") mediaListeners.add(fn);
          },
          removeEventListener(type, fn) {
            if (type === "change") mediaListeners.delete(fn);
          }
        };
      }
    };

    return {
      mount,
      inspectorEl,
      stageWrapEl,
      previewWrapEl,
      previewImg,
      fakeDoc,
      fakeWin,
      mediaListeners,
      getTabs: () => tabButtons,
      getNodes: () => nodeButtons,
      triggerReducedMotionChange: (matches) => {
        reducedMotion = matches;
        for (const fn of [...mediaListeners]) fn({ matches });
      }
    };
  }

  // Reduced motion starts with pulse paused
  const rmEnv = setupWorkflowEnv({ reducedMotion: true });
  const rmTd = renderWorkflowCanvas("workflows-mount", workflowsSection, {
    doc: rmEnv.fakeDoc,
    win: rmEnv.fakeWin
  });
  assert.ok(rmEnv.mount.innerHTML.includes('data-pulse-paused="true"'));
  assert.ok(rmEnv.mount.innerHTML.includes("Pulse off (reduced motion)"));
  assert.ok(/data-wf-pulse-toggle="true"[^>]*disabled/.test(rmEnv.mount.innerHTML));
  rmTd();
  assert.equal(rmEnv.mediaListeners.size, 0);

  // Full interactive flow
  const env = setupWorkflowEnv({ reducedMotion: false });
  const td1 = renderWorkflowCanvas("workflows-mount", workflowsSection, {
    doc: env.fakeDoc,
    win: env.fakeWin
  });
  assert.ok(env.mount.innerHTML.includes('data-pulse-paused="false"'));
  assert.ok(env.mount.innerHTML.includes("Hugging Face papers to Notion"));

  // ArrowRight switches tab 0 -> 1 and focuses new active tab
  const firstTab = env.getTabs()[0];
  env.mount.dispatch("keydown", {
    key: "ArrowRight",
    altKey: false,
    ctrlKey: false,
    metaKey: false,
    shiftKey: false,
    preventDefault() {},
    target: {
      closest(sel) {
        return sel === '[role="tab"]' ? firstTab : null;
      }
    }
  });
  assert.ok(env.mount.innerHTML.includes("Notion pages to Supabase RAG"));
  assert.equal(env.getTabs()[1].isFocused, true);

  // Modifier key combo ignored
  const secondTab = env.getTabs()[1];
  env.mount.dispatch("keydown", {
    key: "ArrowRight",
    ctrlKey: true,
    preventDefault() {},
    target: {
      closest(sel) {
        return sel === '[role="tab"]' ? secondTab : null;
      }
    }
  });
  assert.ok(env.mount.innerHTML.includes("Notion pages to Supabase RAG"));

  // Home / End navigation
  env.mount.dispatch("keydown", {
    key: "End",
    preventDefault() {},
    target: { closest: (sel) => (sel === '[role="tab"]' ? secondTab : null) }
  });
  assert.ok(env.mount.innerHTML.includes("Human-in-the-loop Gmail RAG"));

  env.mount.dispatch("keydown", {
    key: "Home",
    preventDefault() {},
    target: { closest: (sel) => (sel === '[role="tab"]' ? env.getTabs()[3] : null) }
  });
  assert.ok(env.mount.innerHTML.includes("Hugging Face papers to Notion"));

  // ArrowLeft wraps 0 -> 3; clicking Tab 1 jumps directly back to 0
  env.mount.dispatch("keydown", {
    key: "ArrowLeft",
    preventDefault() {},
    target: { closest: (sel) => (sel === '[role="tab"]' ? env.getTabs()[0] : null) }
  });
  assert.ok(env.mount.innerHTML.includes("Human-in-the-loop Gmail RAG"));
  const tab0Btn = createFakeElement("button", { role: "tab", "data-wf-index": "0" });
  env.mount.dispatch("click", {
    target: { closest: (sel) => (sel === '[role="tab"]' ? tab0Btn : null) }
  });
  assert.ok(env.mount.innerHTML.includes("Hugging Face papers to Notion"));

  // Clicking a node updates inspector in-place without tearing down canvas; second identical select is a no-op
  const prevMountHtml = env.mount.innerHTML;
  const llmNode = env.getNodes().find((n) => n.getAttribute("data-node-id") === "hf-llm");
  env.mount.dispatch("click", {
    target: { closest: (sel) => (sel === "[data-node-id]" ? llmNode : null) }
  });
  assert.equal(env.mount.innerHTML, prevMountHtml, "Inspector update must not tear down canvas");
  assert.ok(env.inspectorEl.innerHTML.includes("OpenAI Analysis"));
  assert.ok(env.inspectorEl.innerHTML.includes("concise structured digest"));
  assert.equal(llmNode.getAttribute("aria-pressed"), "true");

  // Re-selecting same node does not overwrite inspector HTML
  env.inspectorEl.innerHTML = "SENTINEL";
  env.mount.dispatch("focusin", {
    target: { closest: (sel) => (sel === "[data-node-id]" ? llmNode : null) }
  });
  assert.equal(env.inspectorEl.innerHTML, "SENTINEL");

  // Focusing a different node also updates inspector in-place
  const storeNode = env.getNodes().find((n) => n.getAttribute("data-node-id") === "hf-store");
  env.mount.dispatch("focusin", {
    target: { closest: (sel) => (sel === "[data-node-id]" ? storeNode : null) }
  });
  assert.ok(env.inspectorEl.innerHTML.includes("Store in Notion"));
  assert.equal(storeNode.getAttribute("aria-pressed"), "true");
  assert.equal(llmNode.getAttribute("aria-pressed"), "false");

  // Pause pulse toggle flips attribute & button label; reduced-motion change pauses cleanly
  const pulseBtn = createFakeElement("button", { "data-wf-pulse-toggle": "true" });
  env.mount.dispatch("click", {
    target: { closest: (sel) => (sel === "[data-wf-pulse-toggle]" ? pulseBtn : null) }
  });
  assert.ok(env.mount.innerHTML.includes('data-pulse-paused="true"'));
  assert.ok(env.mount.innerHTML.includes("Resume pulse"));
  env.triggerReducedMotionChange(true);
  assert.ok(env.mount.innerHTML.includes("Pulse off (reduced motion)"));

  // Re-init cleans up prior listeners; teardown removes all
  const td2 = renderWorkflowCanvas("workflows-mount", workflowsSection, {
    doc: env.fakeDoc,
    win: env.fakeWin
  });
  assert.equal(env.mount.listenerCount("click"), 1);
  assert.equal(env.mount.listenerCount("keydown"), 1);
  assert.equal(env.mount.listenerCount("focusin"), 1);
  td2();
  assert.equal(env.mount.listenerCount("click"), 0);
  assert.equal(env.mount.listenerCount("keydown"), 0);
  assert.equal(env.mount.listenerCount("focusin"), 0);
  assert.equal(env.mediaListeners.size, 0);
  td1();

  // previewImage toggle switches to screenshot, disables pulse, falls back on image error, and resets on tab switch
  const pvEnv = setupWorkflowEnv({ reducedMotion: false });
  const pvSection = {
    repoUrl: workflowsSection.repoUrl,
    items: [
      { ...workflowsSection.items[0], previewImage: "/images/projects/apigraft.webp" },
      workflowsSection.items[1]
    ]
  };
  const pvTd = renderWorkflowCanvas("workflows-mount", pvSection, {
    doc: pvEnv.fakeDoc,
    win: pvEnv.fakeWin
  });
  const viewBtn = createFakeElement("button", { "data-wf-view-toggle": "true" });
  pvEnv.mount.dispatch("click", {
    target: { closest: (sel) => (sel === "[data-wf-view-toggle]" ? viewBtn : null) }
  });
  assert.ok(pvEnv.mount.innerHTML.includes("wf-preview__img"));
  assert.ok(/data-wf-pulse-toggle="true"[^>]*disabled/.test(pvEnv.mount.innerHTML));
  pvEnv.previewImg.dispatch("error");
  assert.ok(pvEnv.previewWrapEl.innerHTML.includes('data-img-fallback="active"'));
  // Toggle preview -> canvas directly via second click
  pvEnv.mount.dispatch("click", {
    target: { closest: (sel) => (sel === "[data-wf-view-toggle]" ? viewBtn : null) }
  });
  assert.ok(pvEnv.mount.innerHTML.includes("wf-canvas-viewport"));
  assert.equal(pvEnv.previewImg.listenerCount("error"), 0);

  // Sync broken image (complete && naturalWidth === 0) falls back immediately
  pvEnv.previewImg.complete = true;
  pvEnv.previewImg.naturalWidth = 0;
  pvEnv.mount.dispatch("click", {
    target: { closest: (sel) => (sel === "[data-wf-view-toggle]" ? viewBtn : null) }
  });
  assert.ok(pvEnv.previewWrapEl.innerHTML.includes('data-img-fallback="active"'));

  // Switching tabs resets back to schematic canvas
  const tab1Btn = createFakeElement("button", { role: "tab", "data-wf-index": "1" });
  pvEnv.mount.dispatch("click", {
    target: { closest: (sel) => (sel === '[role="tab"]' ? tab1Btn : null) }
  });
  assert.ok(pvEnv.mount.innerHTML.includes("wf-canvas-viewport"));
  assert.equal(pvEnv.previewImg.listenerCount("error"), 0);
  pvTd();
});

test("buildStackMarkup renders 5 capability rows, 10 safe archive links, escapes XSS, and handles empty/null input", () => {
  const html = buildStackMarkup(skillsData, archiveRepos);
  assert.ok(html.includes('id="stack-h"'));
  assert.equal((html.match(/class="stack-row"/g) || []).length, 5);
  assert.equal((html.match(/class="archive-card"/g) || []).length, 10);

  for (const row of skillsData) {
    assert.ok(html.includes(escapeHtml(row.category)), `Missing capability row: ${row.category}`);
  }
  for (const repo of archiveRepos) {
    assert.ok(html.includes(`View ${repo.name} on GitHub`), `Missing distinct GitHub link label for ${repo.name}`);
  }
  assert.ok(html.includes('alt=""'), "Decorative skill icons beside text labels must use empty alt");
  assert.ok(!html.includes("\u2014"), "buildStackMarkup must emit zero em-dashes");

  const linkTags = html.match(/<a\b[^>]*>/g) || [];
  assert.equal(linkTags.length, 10);
  archiveRepos.forEach((repo, idx) => {
    const tag = linkTags[idx];
    assert.ok(tag.includes(`href="${repo.url}"`), `Archive link ${idx} href mismatch for ${repo.name}`);
    assert.ok(tag.includes('target="_blank"'));
    assert.ok(tag.includes('rel="noopener noreferrer"'));
  });

  const xssHtml = buildStackMarkup(
    [
      null,
      {
        category: "<script>cat</script>",
        items: '<b>items</b> & "quotes"',
        icons: [
          { name: "<svg/onload=1>", icon: "javascript:alert(1)" },
          { name: "MailIcon", icon: "mailto:x@y.com" },
          { name: "RemoteIcon", icon: "https://external.example/icon.svg" },
          { name: "Valid", icon: "/icons/python.svg" }
        ]
      }
    ],
    [
      null,
      {
        name: "bad<repo>",
        tag: "<tag>",
        summary: '<img src=x onerror="alert(1)">',
        url: "data:text/html,<script>x</script>"
      },
      {
        name: "mailto-repo",
        tag: "Bad",
        summary: "Should reject mailto on repo link",
        url: "mailto:x@y.com"
      },
      {
        name: "http-repo",
        tag: "Insecure",
        summary: "Should reject plaintext http",
        url: "http://insecure.example/repo"
      },
      {
        name: "",
        tag: "Nameless",
        summary: "Fallback label without double space",
        url: "https://github.com/zeedan27/papyr"
      },
      {
        name: "safe-repo",
        tag: "Tool",
        summary: "Safe summary",
        url: "https://github.com/zeedan27/papyr"
      }
    ]
  );
  assert.ok(!xssHtml.includes("<script>"));
  assert.ok(xssHtml.includes("&lt;script&gt;cat&lt;/script&gt;"));
  assert.ok(xssHtml.includes("&lt;svg/onload=1&gt;"));
  assert.ok(!xssHtml.includes("javascript:alert(1)"));
  assert.ok(!xssHtml.includes("mailto:x@y.com"));
  assert.ok(!xssHtml.includes("https://external.example/icon.svg"));
  assert.ok(!xssHtml.includes("http://insecure.example/repo"));
  assert.ok(!xssHtml.includes("data:text/html"));
  assert.ok(!xssHtml.includes("<img src=x"));
  assert.ok(xssHtml.includes("&lt;img src=x onerror=&quot;alert(1)&quot;&gt;"));
  assert.ok(xssHtml.includes("bad&lt;repo&gt;"));
  assert.ok(xssHtml.includes("View repository on GitHub"));
  assert.ok(!xssHtml.includes("View  on GitHub"));
  assert.ok(xssHtml.includes("View safe-repo on GitHub"));
  assert.ok(html.includes('<span class="stack-icon-pill mono"><img '));

  const nullHtml = buildStackMarkup(null, null);
  assert.ok(nullHtml.includes('id="stack-h"'));
  assert.ok(!nullHtml.includes('class="stack-row"'));
  assert.ok(!nullHtml.includes('class="archive-card"'));
});

test("renderStack throws on missing mount, warns and removes broken icon imgs, and cleans up on re-init", () => {
  const missingDoc = { getElementById: () => null };
  assert.throws(() => renderStack("stack-mount", skillsData, archiveRepos, { doc: missingDoc }), /stack-mount/);

  const asyncImg = createFakeElement("img", { src: "/icons/python.svg" });
  asyncImg.complete = false;
  asyncImg.naturalWidth = 0;

  const syncBrokenImg = createFakeElement("img", { src: "/icons/broken.svg" });
  syncBrokenImg.complete = true;
  syncBrokenImg.naturalWidth = 0;

  const pill1 = createFakeElement("span", { class: "stack-icon-pill" });
  pill1.appendChild(asyncImg);
  const pill2 = createFakeElement("span", { class: "stack-icon-pill" });
  pill2.appendChild(syncBrokenImg);

  const mount = createFakeElement("div", { id: "stack-mount" });
  mount.querySelectorAll = (sel) => (sel === ".stack-icon-pill img" ? [asyncImg, syncBrokenImg] : []);

  const warnings = [];
  const origWarn = console.warn;
  console.warn = (...args) => warnings.push(args.join(" "));
  try {
    const fakeDoc = { getElementById: (id) => (id === "stack-mount" ? mount : null) };
    const cleanup = renderStack("stack-mount", skillsData, archiveRepos, { doc: fakeDoc });

    // Sync-broken image removed immediately with warning naming failed src
    assert.equal(pill2.children.length, 0);
    assert.ok(warnings.some((msg) => msg.includes("/icons/broken.svg")));

    // Async image removed on runtime error with warning naming failed src
    assert.equal(asyncImg.listenerCount("error"), 1);
    asyncImg.dispatch("error");
    assert.equal(pill1.children.length, 0);
    assert.ok(warnings.some((msg) => msg.includes("/icons/python.svg")));
    cleanup();

    // Repeated renderStack on same mount tears down prior listener automatically
    const staleImg = createFakeElement("img", { src: "/icons/kotlin.svg" });
    staleImg.complete = false;
    staleImg.naturalWidth = 0;
    mount.querySelectorAll = (sel) => (sel === ".stack-icon-pill img" ? [staleImg] : []);
    renderStack("stack-mount", skillsData, archiveRepos, { doc: fakeDoc });
    assert.equal(staleImg.listenerCount("error"), 1);

    const freshImg = createFakeElement("img", { src: "/icons/react.svg" });
    freshImg.complete = false;
    freshImg.naturalWidth = 0;
    mount.querySelectorAll = (sel) => (sel === ".stack-icon-pill img" ? [freshImg] : []);
    const cleanup2 = renderStack("stack-mount", skillsData, archiveRepos, { doc: fakeDoc });
    assert.equal(staleImg.listenerCount("error"), 0);
    assert.equal(freshImg.listenerCount("error"), 1);
    cleanup2();
    assert.equal(freshImg.listenerCount("error"), 0);
  } finally {
    console.warn = origWarn;
  }
});

test("buildClosingMarkup renders contact shell, validates mailto/URLs, escapes XSS, and renderClosing guards mount", () => {
  const html = buildClosingMarkup(contactData);
  assert.ok(html.includes('id="contact-h"'));
  assert.ok(html.includes(contactData.heading));
  assert.ok(html.includes(contactData.lead));
  assert.ok(html.includes('href="/cv/Zesrab-Tanjeel-Khan_CV.pdf"'));
  assert.ok(html.includes('href="mailto:ztkhan000@gmail.com"'));
  assert.ok(html.includes("Mohammadpur, Dhaka"));
  assert.ok(html.includes("+880 1738-262554"));
  assert.ok(html.includes('aria-label="Profile links"'));
  assert.ok(html.includes("GitHub (@zeedan27)"));
  assert.ok(html.includes("LinkedIn"));
  assert.ok(html.includes("Direct Email"));
  assert.ok(html.includes("Resume PDF"));
  assert.ok(!html.includes("\u2014"), "buildClosingMarkup must emit zero em-dashes");

  // Contact metadata values must be plain text inside <dd> (no sub-44px anchors)
  const metaMatch = html.match(/<dl class="contact-meta">[\s\S]*?<\/dl>/);
  assert.ok(metaMatch, "Missing .contact-meta definition list");
  assert.ok(!metaMatch[0].includes("<a "), ".contact-meta must not embed inline anchors");

  // Reject malformed / delimiter-injection emails
  for (const badEmail of [
    "@",
    "not-an-email\nheader",
    "user@example.com?subject=Spoof&bcc=attacker@evil.com",
    "a@b.com,attacker@evil.com",
    "user@example.com#frag"
  ]) {
    const out = buildClosingMarkup({ email: badEmail });
    assert.ok(!out.includes("mailto:"), `Must reject unsafe mailto value: ${badEmail}`);
    assert.ok(!out.includes('class="contact-meta"'), `Empty contact-meta should be omitted for: ${badEmail}`);
  }

  const xssHtml = buildClosingMarkup({
    heading: "<script>h</script>",
    lead: "<b>lead</b>",
    email: "bad@example.com?bcc=evil@example.com",
    phone: "<i>123</i>",
    location: "<loc>",
    githubUrl: "mailto:x@y.com",
    linkedinUrl: "http://insecure.example/profile",
    cvPdfUrl: "//evil.example/cv.pdf"
  });
  assert.ok(!xssHtml.includes("<script>"));
  assert.ok(!xssHtml.includes("mailto:"));
  assert.ok(!xssHtml.includes("http://insecure.example"));
  assert.ok(!xssHtml.includes("//evil.example"));
  assert.ok(xssHtml.includes("&lt;script&gt;h&lt;/script&gt;"));
  assert.ok(xssHtml.includes("&lt;loc&gt;"));

  const mount = createFakeElement("div", { id: "contact-mount" });
  const fakeDoc = { getElementById: (id) => (id === "contact-mount" ? mount : null) };
  renderClosing("contact-mount", contactData, { doc: fakeDoc });
  assert.ok(mount.innerHTML.includes('class="contact-shell"'));

  const missingDoc = { getElementById: () => null };
  assert.throws(() => renderClosing("contact-mount", contactData, { doc: missingDoc }), /contact-mount/);
});

test("renderEngineeringCraft and renderWorkflowCanvas throw loudly on missing mount elements", () => {
  const missingDoc = { getElementById: () => null };
  assert.throws(
    () => renderEngineeringCraft("missing-craft", engineeringCraftData, { doc: missingDoc, win: {} }),
    /\[engineeringCraft\].*missing-craft/
  );
  assert.throws(
    () => renderWorkflowCanvas("missing-wf", workflowsSection, { doc: missingDoc, win: {} }),
    /\[workflowCanvas\].*missing-wf/
  );
});
