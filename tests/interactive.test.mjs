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
import { navLinks, aboutData, flagshipProjectsData } from "../src/data/portfolioData.js";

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
