import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildNavDrawerMarkup, initNav } from "../src/components/navController.js";
import {
  formatProjectLinks,
  buildFallbackMarkup,
  buildAboutMarkup,
  buildFlagshipProjectsMarkup,
  activateImageFallback,
  renderFlagshipProjects
} from "../src/components/flagshipProjects.js";
import { navLinks, aboutData, flagshipProjectsData, engineeringCraftData } from "../src/data/portfolioData.js";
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
  assert.ok(bedlamHtml.includes('href="https://bedlam-blond.vercel.app"'));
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

  const adversarial = {
    id: "evil",
    visibility: "public",
    repoUrl: "javascript:alert(1)",
    liveUrl: "data:text/html,<script>alert(1)</script>",
    companionLink: { label: "<b>Bad</b>", url: "//evil.example/phish" }
  };
  const evilHtml = formatProjectLinks(adversarial);
  assert.ok(!evilHtml.includes("javascript:"));
  assert.ok(!evilHtml.includes("data:text/html"));
  assert.ok(!evilHtml.includes("evil.example"));
  assert.ok(evilHtml.includes('data-repo-state="private"'));
  assert.ok(!evilHtml.includes("<a "));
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

test("reduceCraftState handles diff-review auto-loop, manual toggle, and pause", () => {
  const diffCard = engineeringCraftData.find((c) => c.fragmentKind === "diff-review");
  const initial = createInitialCraftState(diffCard, { reducedMotion: false });
  assert.equal(initial.showFix, false);
  assert.equal(initial.paused, false);

  const reduced = createInitialCraftState(diffCard, { reducedMotion: true });
  assert.equal(reduced.showFix, false);
  assert.equal(reduced.paused, true);

  // Reduced motion ignores toggle-pause reducer action
  const rmToggle = reduceCraftState("diff-review", reduced, { type: "toggle-pause" });
  assert.equal(rmToggle.paused, true);
  assert.equal(rmToggle.reducedMotion, true);

  const ticked = reduceCraftState("diff-review", initial, { type: "tick" });
  assert.equal(ticked.showFix, true);
  assert.equal(ticked.paused, false);

  const paused = reduceCraftState("diff-review", ticked, { type: "toggle-pause" });
  assert.equal(paused.paused, true);

  const tickedWhilePaused = reduceCraftState("diff-review", paused, { type: "tick" });
  assert.equal(tickedWhilePaused.showFix, true);
  assert.equal(tickedWhilePaused.paused, true);

  // Manual toggle flips showFix AND pauses auto-loop so timer never undoes user choice
  const manual = reduceCraftState("diff-review", initial, { type: "toggle-fix" });
  assert.equal(manual.showFix, true);
  assert.equal(manual.paused, true);
  const afterManualTick = reduceCraftState("diff-review", manual, { type: "tick" });
  assert.equal(afterManualTick.showFix, true);

  const resumed = reduceCraftState("diff-review", manual, { type: "toggle-pause" });
  assert.equal(resumed.paused, false);
});

test("reduceCraftState handles terminal-run reset, step clamping, and run-all", () => {
  const termCard = engineeringCraftData.find((c) => c.fragmentKind === "terminal-run");
  const initial = createInitialCraftState(termCard);
  assert.equal(initial.completedCount, 4);
  assert.equal(initial.status, "passed");
  assert.equal(initial.runId, 1);

  const reset = reduceCraftState("terminal-run", initial, { type: "reset" });
  assert.equal(reset.completedCount, 0);
  assert.equal(reset.status, "idle");

  const s1 = reduceCraftState("terminal-run", reset, { type: "step" });
  assert.equal(s1.completedCount, 1);
  assert.equal(s1.status, "running");

  const s2 = reduceCraftState("terminal-run", s1, { type: "step" });
  const s3 = reduceCraftState("terminal-run", s2, { type: "step" });
  const s4 = reduceCraftState("terminal-run", s3, { type: "step" });
  assert.equal(s4.completedCount, 4);
  assert.equal(s4.status, "passed");

  const s5 = reduceCraftState("terminal-run", s4, { type: "step" });
  assert.equal(s5.completedCount, 4);
  assert.equal(s5.status, "passed");

  const rerun = reduceCraftState("terminal-run", s1, { type: "run-all" });
  assert.equal(rerun.completedCount, 4);
  assert.equal(rerun.status, "passed");
  assert.equal(rerun.runId, initial.runId + 1);
});

test("reduceCraftState enforces state-board legal transitions and blocks invalid skips", () => {
  const boardCard = engineeringCraftData.find((c) => c.fragmentKind === "state-board");
  const initial = createInitialCraftState(boardCard);
  assert.equal(initial.blocked, false);

  const advanced = reduceCraftState("state-board", initial, { type: "advance", itemId: "sv-1" });
  assert.equal(advanced.blocked, false);
  assert.equal(advanced.items.find((i) => i.id === "sv-1").stage, 1);
  assert.ok(advanced.lastEvent.includes("In Progress"));

  const blockedSkip = reduceCraftState("state-board", advanced, { type: "attempt-skip", itemId: "bd-1" });
  assert.equal(blockedSkip.blocked, true);
  assert.equal(blockedSkip.items.find((i) => i.id === "bd-1").stage, 0);
  assert.ok(blockedSkip.lastEvent.includes("Blocked"));
  assert.ok(blockedSkip.lastEvent.includes("Block > Allow RLS"));

  const allowedSkip = reduceCraftState("state-board", blockedSkip, { type: "attempt-skip", itemId: "sv-2" });
  assert.equal(allowedSkip.blocked, false);
  assert.equal(allowedSkip.items.find((i) => i.id === "sv-2").stage, 2);

  const reset = reduceCraftState("state-board", allowedSkip, { type: "reset" });
  assert.equal(reset.blocked, false);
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

test("reduceCraftState computes ship-gates readiness accurately", () => {
  const gateCard = engineeringCraftData.find((c) => c.fragmentKind === "ship-gates");
  const initial = createInitialCraftState(gateCard);
  assert.equal(initial.readyCount, 3);
  assert.equal(initial.totalCount, 5);
  assert.equal(initial.readyPercent, 60);
  assert.equal(initial.shippable, false);

  const afterG4 = reduceCraftState("ship-gates", initial, { type: "toggle-gate", gateId: "g4" });
  assert.equal(afterG4.readyCount, 4);
  assert.equal(afterG4.readyPercent, 80);
  assert.equal(afterG4.shippable, false);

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

test("buildEngineeringCraftMarkup escapes XSS, leads with h3 headings, and limits pause toggle to one card", () => {
  const html = buildEngineeringCraftMarkup(engineeringCraftData);
  assert.ok(html.includes('id="craft-h"'));
  assert.ok(!/\sonclick\s*=/i.test(html));
  assert.ok(!/\sonerror\s*=/i.test(html));

  // Pause animation button must appear ONLY on the single auto-looping card
  const pauseButtons = html.match(/data-craft-action="toggle-pause"/g) || [];
  assert.equal(pauseButtons.length, 1);

  for (const card of engineeringCraftData) {
    const escapedHeadline = card.headline.replaceAll("&", "&amp;");
    const escapedLabel = card.skillLabel.replaceAll("&", "&amp;");
    const idxHeadline = html.indexOf(`<h3 class="craft-card__headline">${escapedHeadline}</h3>`);
    const idxLabel = html.indexOf(escapedLabel);
    assert.ok(idxHeadline > -1 && idxLabel > -1, `Missing headline or label for ${card.id}`);
    assert.ok(idxHeadline < idxLabel, `Card ${card.id} must lead with h3 before skillLabel (no kicker above heading)`);
  }

  const xssCard = {
    id: "xss-card",
    skillLabel: '<script>alert("label")</script>',
    cvBuzzwordReplaced: 'Replaces "<b>buzz</b>" & junk',
    headline: '<img src=x onerror=alert(1)>',
    description: "Safe & 'sound'",
    fragmentKind: "diff-review",
    loop: true,
    interactiveSpec: {
      repo: "evil/<repo>",
      file: "a&b.js",
      hunk: "@@ <hunk> @@",
      beforeLine: "<script>bad()</script>",
      afterLine: '"good" & safe',
      note: "Note <b onclick=x>here</b>"
    }
  };
  const xssHtml = buildCraftCardMarkup(xssCard, createInitialCraftState(xssCard));
  assert.ok(!xssHtml.includes("<script>"));
  assert.ok(!xssHtml.includes("<img"));
  assert.ok(!/<[^>]*\sonclick\s*=/i.test(xssHtml));
  assert.ok(xssHtml.includes("&lt;b onclick=x&gt;here&lt;/b&gt;"));
  assert.ok(xssHtml.includes("&lt;img src=x onerror=alert(1)&gt;"));
  assert.ok(xssHtml.includes("&lt;script&gt;alert(&quot;label&quot;)&lt;/script&gt;"));
  assert.ok(xssHtml.includes("&lt;script&gt;bad()&lt;/script&gt;"));
});

test("renderEngineeringCraft manages auto-loop timer, prevents manual-toggle undo, avoids nested cards, and tears down cleanly", () => {
  function setupCraftEnv({ reducedMotion = false, withIO = false } = {}) {
    let nextTimerId = 1;
    let mediaListeners = new Set();
    let ioCallback = null;
    let ioDisconnected = false;
    const intervals = new Map();
    const docListeners = new Map();
    const mount = createFakeElement("div", { id: "craft-mount" });
    const cardEls = new Map();
    const innerButtonSharedId = createFakeElement("button", {
      "data-craft-id": "craft-diff-review",
      "data-craft-control": "diff-toggle-pause"
    });
    const fakeResetBtn = createFakeElement("button", { "data-craft-control": "board-reset" });

    function syncCardEl(cardId) {
      if (!cardEls.has(cardId)) {
        const cardEl = createFakeElement("article", {
          class: "craft-card",
          "data-craft-card": cardId,
          "data-craft-id": cardId
        });
        cardEl.querySelectorAll = (sel) => {
          if (sel === "[data-craft-control]") {
            if (cardId === "craft-state-board") {
              const disabledBtn = createFakeElement("button", { "data-craft-control": "board-adv-sv-2" });
              disabledBtn.disabled = true;
              return [disabledBtn, fakeResetBtn];
            }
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

    const setIntervalFn = (fn) => {
      const id = nextTimerId++;
      intervals.set(id, fn);
      return id;
    };
    const clearIntervalFn = (id) => {
      intervals.delete(id);
    };

    return {
      mount,
      cardEls,
      innerButtonSharedId,
      fakeResetBtn,
      intervals,
      docListeners,
      mediaListeners,
      fakeDoc,
      fakeWin,
      setIntervalFn,
      clearIntervalFn,
      triggerIO: (isIntersecting) => ioCallback?.([{ isIntersecting: !isIntersecting }, { isIntersecting }]),
      triggerReducedMotionChange: (matches) => {
        reducedMotion = matches;
        for (const fn of [...mediaListeners]) fn({ matches });
      },
      isIODisconnected: () => ioDisconnected
    };
  }

  // Empty gates and empty steps never claim shippable/passed
  const emptyGates = createInitialCraftState({ fragmentKind: "ship-gates", interactiveSpec: { gates: [] } });
  assert.equal(emptyGates.shippable, false);
  assert.equal(emptyGates.readyPercent, 0);
  const emptySteps = createInitialCraftState({ fragmentKind: "terminal-run", interactiveSpec: { steps: [] } });
  assert.equal(emptySteps.status, "idle");
  assert.equal(emptySteps.completedCount, 0);

  // Reduced motion renders disabled honest label and starts zero intervals even if clicked
  const rmEnv = setupCraftEnv({ reducedMotion: true });
  const rmTeardown = renderEngineeringCraft("craft-mount", engineeringCraftData, {
    doc: rmEnv.fakeDoc,
    win: rmEnv.fakeWin,
    setIntervalFn: rmEnv.setIntervalFn,
    clearIntervalFn: rmEnv.clearIntervalFn
  });
  assert.equal(rmEnv.intervals.size, 0);
  assert.ok(rmEnv.mount.innerHTML.includes("Auto-loop off (reduced motion)"));
  assert.ok(rmEnv.mount.innerHTML.includes('aria-pressed="true"'));
  assert.ok(/data-craft-control="diff-toggle-pause"[^>]*disabled/.test(rmEnv.mount.innerHTML));
  // Clearing reduced-motion enables control cleanly without auto-unpausing
  rmEnv.triggerReducedMotionChange(false);
  assert.ok(rmEnv.cardEls.get("craft-diff-review").innerHTML.includes("Resume animation"));
  assert.equal(rmEnv.intervals.size, 0);
  rmTeardown();
  assert.equal(rmEnv.mediaListeners.size, 0);

  // Normal mode with IntersectionObserver starts paused until visible, then flips on tick
  const ioEnv = setupCraftEnv({ reducedMotion: false, withIO: true });
  const ioTd = renderEngineeringCraft("craft-mount", engineeringCraftData, {
    doc: ioEnv.fakeDoc,
    win: ioEnv.fakeWin,
    setIntervalFn: ioEnv.setIntervalFn,
    clearIntervalFn: ioEnv.clearIntervalFn
  });
  assert.equal(ioEnv.intervals.size, 0, "Below-fold IO mount must not spin timer before intersecting");
  ioEnv.triggerIO(true);
  assert.equal(ioEnv.intervals.size, 1);

  // Tick flips diff state cleanly without overwriting inner button or stealing focus
  ioEnv.fakeDoc.activeElement = null;
  ioEnv.innerButtonSharedId.resetFocus();
  for (const fn of ioEnv.intervals.values()) fn();
  assert.equal(ioEnv.innerButtonSharedId.innerHTML, "", "Inner button must never receive nested card markup");
  assert.equal(ioEnv.innerButtonSharedId.isFocused, false, "Background tick must not steal focus when card unfocused");
  assert.ok(ioEnv.cardEls.get("craft-diff-review").innerHTML.includes('data-diff-state="fix"'));

  // Hidden document stops interval
  ioEnv.fakeDoc.hidden = true;
  ioEnv.fakeDoc.dispatch("visibilitychange");
  assert.equal(ioEnv.intervals.size, 0);
  ioEnv.fakeDoc.hidden = false;
  ioEnv.fakeDoc.dispatch("visibilitychange");
  assert.equal(ioEnv.intervals.size, 1);
  ioTd();
  assert.equal(ioEnv.isIODisconnected(), true);

  // Manual toggle flips fix, stops timer (size === 0), and resume restarts ticking
  const env = setupCraftEnv({ reducedMotion: false });
  const td1 = renderEngineeringCraft("craft-mount", engineeringCraftData, {
    doc: env.fakeDoc,
    win: env.fakeWin,
    setIntervalFn: env.setIntervalFn,
    clearIntervalFn: env.clearIntervalFn
  });
  assert.equal(env.intervals.size, 1);

  const diffCardEl = env.cardEls.get("craft-diff-review");
  const makeClickTarget = (cardEl, attrs) => ({
    closest(sel) {
      if (sel === "[data-craft-action]") return createFakeElement("button", attrs);
      if (sel === "[data-craft-id]") return cardEl;
      return null;
    }
  });

  // Manual toggle flips fix and stops interval completely
  env.mount.dispatch("click", {
    target: makeClickTarget(diffCardEl, {
      "data-craft-action": "toggle-fix",
      "data-craft-id": "craft-diff-review",
      "data-craft-control": "diff-toggle-fix"
    })
  });
  assert.equal(env.intervals.size, 0, "Manual toggle must stop background interval");
  assert.ok(diffCardEl.innerHTML.includes('data-diff-state="fix"'));
  assert.ok(diffCardEl.innerHTML.includes("Resume animation"));

  // Clicking pause toggle resumes interval and tick flips fix -> bug
  env.mount.dispatch("click", {
    target: makeClickTarget(diffCardEl, {
      "data-craft-action": "toggle-pause",
      "data-craft-id": "craft-diff-review",
      "data-craft-control": "diff-toggle-pause"
    })
  });
  assert.equal(env.intervals.size, 1);
  assert.ok(diffCardEl.innerHTML.includes("Pause animation"));
  for (const fn of env.intervals.values()) fn();
  assert.ok(diffCardEl.innerHTML.includes('data-diff-state="bug"'));

  // Advancing sv-2 (stage 1 -> 2) emits disabled markup and moves focus safely to board-reset
  const boardCardEl = env.cardEls.get("craft-state-board");
  env.fakeResetBtn.resetFocus();
  env.mount.dispatch("click", {
    target: makeClickTarget(boardCardEl, {
      "data-craft-action": "advance",
      "data-craft-id": "craft-state-board",
      "data-item-id": "sv-2",
      "data-craft-control": "board-adv-sv-2"
    })
  });
  assert.ok(/data-craft-control="board-adv-sv-2"[^>]*disabled/.test(boardCardEl.innerHTML));
  assert.ok(/data-craft-control="board-skip-sv-2"[^>]*disabled/.test(boardCardEl.innerHTML));
  assert.equal(env.fakeResetBtn.isFocused, true, "Focus must fall back to Reset board when clicked button disables");

  // Terminal-run DOM click transitions Reset gates <-> Step next truthfully
  const termCardEl = env.cardEls.get("craft-terminal-run");
  assert.ok(env.mount.innerHTML.includes('data-craft-action="reset"'));
  assert.ok(env.mount.innerHTML.includes(">Reset gates</button>"));
  env.mount.dispatch("click", {
    target: makeClickTarget(termCardEl, {
      "data-craft-action": "reset",
      "data-craft-id": "craft-terminal-run",
      "data-craft-control": "term-step"
    })
  });
  assert.ok(termCardEl.innerHTML.includes("0 / 4 gates passed"));
  assert.ok(termCardEl.innerHTML.includes('data-craft-action="step"'));
  assert.ok(termCardEl.innerHTML.includes(">Step next</button>"));

  // Special selector characters in control key must never throw
  assert.doesNotThrow(() => {
    env.mount.dispatch("click", {
      target: makeClickTarget(diffCardEl, {
        "data-craft-action": "toggle-fix",
        "data-craft-id": "craft-diff-review",
        "data-craft-control": 'special"id]'
      })
    });
  });

  // Ship-gates DOM click updates to 4/5 (80%) without inline style attribute
  const gatesCardEl = env.cardEls.get("craft-ship-gates");
  env.mount.dispatch("click", {
    target: makeClickTarget(gatesCardEl, {
      "data-craft-action": "toggle-gate",
      "data-craft-id": "craft-ship-gates",
      "data-gate-id": "g4",
      "data-craft-control": "gate-g4"
    })
  });
  assert.ok(gatesCardEl.innerHTML.includes("4 / 5 gates · 80%"));
  assert.ok(gatesCardEl.innerHTML.includes('class="craft-gates__head mono" aria-live="polite"'));
  assert.ok(!gatesCardEl.innerHTML.includes('style="width:'));
  assert.ok(gatesCardEl.innerHTML.includes('<progress class="craft-gates__progress" max="100" value="80"'));

  // Re-initializing cleans up old listeners and old timer
  const td2 = renderEngineeringCraft("craft-mount", engineeringCraftData, {
    doc: env.fakeDoc,
    win: env.fakeWin,
    setIntervalFn: env.setIntervalFn,
    clearIntervalFn: env.clearIntervalFn
  });
  assert.equal(env.mount.listenerCount("click"), 1);
  assert.equal(env.intervals.size, 1);

  // Full teardown clears timer and listeners
  td2();
  assert.equal(env.mount.listenerCount("click"), 0);
  assert.equal(env.intervals.size, 0);
  assert.equal(env.docListeners.get("visibilitychange")?.size || 0, 0);
  assert.equal(env.mediaListeners.size, 0);
  td1();
});
