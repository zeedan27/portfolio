import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  SHELF_FILTERS,
  filterBooks,
  getOpenBookView,
  stepBookPage
} from "../src/components/bookshelfModel.js";
import {
  renderBookEmblem,
  buildBookshelfMarkup,
  buildBookcaseInnerMarkup,
  buildOpenBookMarkup,
  renderScenarioBookshelf
} from "../src/components/scenarioBookshelf.js";
import { escapeHtml } from "../src/utils/html.js";
import { scenarioBooks } from "../src/data/portfolioData.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

function createFakeClassList() {
  const classes = new Set();
  return {
    add(name) { classes.add(name); },
    remove(name) { classes.delete(name); },
    contains(name) { return classes.has(name); }
  };
}

function createFakeEl(tagName, attrs = {}) {
  const listeners = new Map();
  const attributes = new Map(Object.entries(attrs));
  const children = [];
  let focused = false;

  const el = {
    tagName: tagName.toUpperCase(),
    id: attrs.id || "",
    className: attrs.class || "",
    value: "",
    hidden: false,
    disabled: false,
    isConnected: true,
    innerHTML: "",
    textContent: "",
    classList: createFakeClassList(),
    children,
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
      children.push(child);
      child.parentElement = el;
      return child;
    },
    addEventListener(type, fn) {
      if (!listeners.has(type)) listeners.set(type, new Set());
      listeners.get(type).add(fn);
    },
    removeEventListener(type, fn) {
      listeners.get(type)?.delete(fn);
    },
    dispatch(type, event = {}) {
      const ev = { type, target: el, preventDefault() { ev.defaultPrevented = true; }, defaultPrevented: false, ...event };
      for (const fn of [...(listeners.get(type) || [])]) fn(ev);
      return ev;
    },
    listenerCount(type) {
      return listeners.get(type)?.size || 0;
    },
    focus() {
      focused = true;
      el._onFocus?.(el);
    },
    get isFocused() {
      return focused;
    },
    resetFocus() {
      focused = false;
    }
  };
  return el;
}

test("SHELF_FILTERS and filterBooks partition 10 books cleanly and handle search/empty/null inputs", () => {
  assert.deepEqual(
    SHELF_FILTERS.map((f) => f.id),
    ["all", "hackathons", "v1-v2", "systems-ai", "research"]
  );

  const all = filterBooks(scenarioBooks, "all", "");
  const hackathons = filterBooks(scenarioBooks, "hackathons", "");
  const rebuilds = filterBooks(scenarioBooks, "v1-v2", "");
  const systemsAi = filterBooks(scenarioBooks, "systems-ai", "");
  const research = filterBooks(scenarioBooks, "research", "");

  assert.equal(all.length, 10);
  assert.deepEqual(hackathons.map((b) => b.id), ["koto-baki", "conversational-db", "nurture-ai"]);
  assert.deepEqual(rebuilds.map((b) => b.id), ["bedlam", "skillverify", "daak-v2"]);
  assert.deepEqual(systemsAi.map((b) => b.id), ["nudge-win", "graft-suite", "ai-learning-lab"]);
  assert.deepEqual(research.map((b) => b.id), ["perf-scope-research"]);

  const union = new Set([...hackathons, ...rebuilds, ...systemsAi, ...research].map((b) => b.id));
  assert.equal(union.size, 10);

  assert.deepEqual(filterBooks(scenarioBooks, "all", "khata").map((b) => b.id), ["koto-baki"]);
  assert.deepEqual(filterBooks(scenarioBooks, "all", "tauri").map((b) => b.id), ["nudge-win"]);
  assert.deepEqual(filterBooks(scenarioBooks, "v1-v2", "  PostGIS  ").map((b) => b.id), ["daak-v2"]);
  assert.deepEqual(filterBooks(scenarioBooks, "all", "WhatsApp").map((b) => b.id), ["nurture-ai"]);
  assert.deepEqual(filterBooks(scenarioBooks, "all", "Obsidian").map((b) => b.id), ["ai-learning-lab"]);
  assert.deepEqual(filterBooks(scenarioBooks, "hackathons", "tauri"), []);
  assert.deepEqual(filterBooks(scenarioBooks, "all", "zzznomatch"), []);

  const emptyHtml = buildBookcaseInnerMarkup([], { showTwoTiers: false });
  assert.ok(emptyHtml.includes("shelf-empty"));
  assert.ok(emptyHtml.includes('data-shelf-reset="true"'));
  assert.ok(emptyHtml.includes("Show all 10 volumes"));

  assert.deepEqual(filterBooks(null, "unknown", null), []);
  assert.deepEqual(filterBooks([null, { id: "x", pages: [null] }], "all", "test"), []);
  assert.deepEqual(filterBooks(scenarioBooks, "unknown", ""), []);
});

test("getOpenBookView and stepBookPage enforce 2-page desktop spreads, 8-page books, bounds, and mobile continuity", () => {
  const book6 = scenarioBooks[0];

  const spread0 = getOpenBookView(book6, 0, false);
  assert.equal(spread0.mode, "spread");
  assert.equal(spread0.pageIndex, 0);
  assert.equal(spread0.totalPages, 6);
  assert.equal(spread0.leftPage.pageNumber, 1);
  assert.equal(spread0.rightPage.pageNumber, 2);
  assert.equal(spread0.canPrev, false);
  assert.equal(spread0.canNext, true);
  assert.equal(spread0.rangeLabel, "Pages 1-2 of 6");

  const spread1 = getOpenBookView(book6, 2, false);
  assert.equal(spread1.leftPage.pageNumber, 3);
  assert.equal(spread1.rightPage.pageNumber, 4);
  assert.equal(spread1.canPrev, true);
  assert.equal(spread1.canNext, true);
  assert.equal(spread1.rangeLabel, "Pages 3-4 of 6");

  const spread2 = getOpenBookView(book6, 4, false);
  assert.equal(spread2.leftPage.pageNumber, 5);
  assert.equal(spread2.rightPage.pageNumber, 6);
  assert.equal(spread2.canPrev, true);
  assert.equal(spread2.canNext, false);
  assert.equal(spread2.rangeLabel, "Pages 5-6 of 6");

  // Bounds clamping
  assert.equal(getOpenBookView(book6, -3, false).pageIndex, 0);
  assert.equal(getOpenBookView(book6, 99, false).pageIndex, 4);
  assert.equal(stepBookPage(book6, 0, -1, false), 0);
  assert.equal(stepBookPage(book6, 0, 1, false), 2);
  assert.equal(stepBookPage(book6, 4, 1, false), 4);

  // 8-page synthetic book
  const book8 = {
    ...book6,
    pages: Array.from({ length: 8 }, (_, idx) => ({
      pageNumber: idx + 1,
      chapterLabel: `CH ${idx + 1}`,
      heading: `Heading ${idx + 1}`,
      body: "Plain English body copy for spread verification.",
      footnote: `Note ${idx + 1}`
    }))
  };
  assert.equal(getOpenBookView(book8, 99, false).pageIndex, 6);
  const spreadLast8 = getOpenBookView(book8, 6, false);
  assert.equal(spreadLast8.rangeLabel, "Pages 7-8 of 8");
  assert.equal(spreadLast8.canPrev, true);
  assert.equal(spreadLast8.canNext, false);

  // Mobile 1-page mode
  const mobile0 = getOpenBookView(book6, 0, true);
  assert.equal(mobile0.mode, "single");
  assert.equal(mobile0.leftPage.pageNumber, 1);
  assert.equal(mobile0.rightPage, null);
  assert.equal(mobile0.rangeLabel, "Page 1 of 6");
  assert.equal(stepBookPage(book6, 0, 1, true), 1);
  assert.equal(getOpenBookView(book6, 5, true).rangeLabel, "Page 6 of 6");
  assert.equal(stepBookPage(book6, 5, 1, true), 5);

  // Desktop <-> Mobile resize continuity
  assert.equal(getOpenBookView(book6, 2, true).pageIndex, 2);
  assert.equal(getOpenBookView(book6, 2, true).rangeLabel, "Page 3 of 6");
  assert.equal(getOpenBookView(book6, 3, false).pageIndex, 2);
  assert.equal(getOpenBookView(book6, 3, false).rangeLabel, "Pages 3-4 of 6");
});

test("renderBookEmblem, buildBookshelfMarkup, and buildOpenBookMarkup enforce SVG, XSS, private-repo, and CSP rules", () => {
  const emblems = [
    "voice-ledger",
    "query-grid",
    "clinical-pulse",
    "alarm-wave",
    "multi-monitor",
    "credential-seal",
    "spatial-radar",
    "graft-dag",
    "cinema-frames",
    "ensemble-consensus",
    "unknown-fallback"
  ];
  for (const kind of emblems) {
    const svg = renderBookEmblem(kind);
    assert.ok(svg.startsWith("<svg"), `Emblem ${kind} must return SVG`);
    assert.ok(svg.includes('aria-hidden="true"'), `Emblem ${kind} must be decorative`);
    assert.ok(!svg.includes("feTurbulence"), `Emblem ${kind} must not use feTurbulence`);
  }

  const shelfHtml = buildBookshelfMarkup(scenarioBooks, "all", "");
  assert.ok(shelfHtml.includes('id="stories-h"'));
  assert.ok(shelfHtml.includes('id="shelf-search-input"'));
  assert.ok(shelfHtml.includes('data-book-open="false"'));
  assert.ok(shelfHtml.includes('role="dialog"'));
  assert.ok(shelfHtml.includes('aria-modal="true"'));
  assert.equal((shelfHtml.match(/class="book-card"/g) || []).length, 10);
  assert.equal((shelfHtml.match(/class="shelf-ledge"/g) || []).length, 2);
  assert.ok(!/\sonclick\s*=|\sonerror\s*=/i.test(shelfHtml));

  // Private repo book (including defense-in-depth when repoUrl is non-null)
  const nudge = scenarioBooks.find((b) => b.id === "nudge-win");
  const nudgeView = getOpenBookView(nudge, 0, false);
  const nudgeHtml = buildOpenBookMarkup(nudge, nudgeView);
  assert.ok(nudgeHtml.includes('data-repo-state="private"'));
  assert.ok(!nudgeHtml.includes("<a "));

  const privateWithUrl = { ...nudge, repoUrl: "https://github.com/zeedan27/nudge-win" };
  const privateDefenseHtml = buildOpenBookMarkup(privateWithUrl, nudgeView);
  assert.ok(privateDefenseHtml.includes('data-repo-state="private"'));
  assert.ok(!privateDefenseHtml.includes("github.com/zeedan27/nudge-win"));
  assert.ok(!privateDefenseHtml.includes("<a "));

  // Public book with missing repoUrl must NOT be mislabeled as Private repo
  const publicMissingRepo = { ...nudge, visibility: "public", repoUrl: null };
  const publicMissingHtml = buildOpenBookMarkup(publicMissingRepo, nudgeView);
  assert.ok(!publicMissingHtml.includes('data-repo-state="private"'));
  assert.ok(!publicMissingHtml.includes(">Private repo</span>"));

  // Public repo book with live URL
  const bedlam = scenarioBooks.find((b) => b.id === "bedlam");
  const bedlamHtml = buildOpenBookMarkup(bedlam, getOpenBookView(bedlam, 0, false));
  assert.ok(bedlamHtml.includes('href="https://github.com/zeedan27/bedlam"'));
  assert.ok(bedlamHtml.includes('href="https://bedlam-blond.vercel.app/"'));
  for (const anchor of bedlamHtml.match(/<a\b[^>]*>/g) || []) {
    assert.ok(anchor.includes('target="_blank"'));
    assert.ok(anchor.includes('rel="noopener noreferrer"'));
  }

  // XSS + malicious URL defense
  const xssBook = {
    ...bedlam,
    scenarioTitle: '<script>alert("xss")</script>',
    repoUrl: "javascript:alert(1)",
    liveUrl: "data:text/html,<script>x</script>",
    visibility: "public",
    pages: [
      {
        pageNumber: 1,
        chapterLabel: "<b>CH</b>",
        heading: 'Heading "bad"',
        body: "Body with <img src=x onerror=alert(1)> text.",
        callout: { label: "<i>Note</i>", items: ["<script>i()</script>"] },
        footnote: "Foot & 'note'"
      },
      {
        pageNumber: 2,
        chapterLabel: "CH II",
        heading: "Safe",
        body: "Second page body.",
        footnote: "End"
      }
    ]
  };
  const xssHtml = buildOpenBookMarkup(xssBook, getOpenBookView(xssBook, 0, false));
  assert.ok(!xssHtml.includes("<script>"));
  assert.ok(!xssHtml.includes("javascript:"));
  assert.ok(!xssHtml.includes("data:text/html"));
  assert.ok(!/<[^>]*\s(onclick|onerror)\s*=/i.test(xssHtml));
  assert.ok(xssHtml.includes("&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;"));
  assert.ok(xssHtml.includes("&lt;img src=x onerror=alert(1)&gt;"));
});

test("renderScenarioBookshelf opens dialog, turns pages with Arrow keys, restores focus on Escape, and tears down cleanly", () => {
  const docListeners = new Map();
  const winListeners = new Map();
  const body = createFakeEl("body");
  let activeEl = null;

  const bookCard0 = createFakeEl("button", { "data-book-id": "koto-baki" });
  const closeBtn = createFakeEl("button", { "data-book-close": "true" });
  const prevBtn = createFakeEl("button", { "data-book-prev": "true" });
  const nextBtn = createFakeEl("button", { "data-book-next": "true" });
  const searchInput = createFakeEl("input", { id: "shelf-search-input" });
  const searchClear = createFakeEl("button", { "data-shelf-clear": "true" });
  const countEl = createFakeEl("p", { "data-shelf-count": "true" });
  const sectionHead = createFakeEl("div", { class: "section-head" });
  const shelfControls = createFakeEl("div", { class: "shelf-controls" });
  const bookcase = createFakeEl("div", { class: "bookcase", "data-book-open": "false" });
  const overlay = createFakeEl("div", { class: "book-overlay" });
  overlay.hidden = true;
  const dialogHost = createFakeEl("div", { "data-book-dialog-host": "true" });
  const filterAll = createFakeEl("button", { "data-shelf-filter": "all" });
  const filterHack = createFakeEl("button", { "data-shelf-filter": "hackathons" });

  for (const el of [bookCard0, closeBtn, prevBtn, nextBtn, searchInput, searchClear, filterAll, filterHack]) {
    el._onFocus = (target) => { activeEl = target; };
  }

  bookcase.querySelectorAll = (sel) => {
    if (sel === "[data-book-id]") return [bookCard0];
    return [];
  };
  overlay.querySelector = (sel) => {
    if (sel === "[data-book-dialog-host]") return dialogHost;
    if (sel === "[data-book-close]") return closeBtn;
    if (sel === "[data-book-prev]") return prevBtn;
    if (sel === "[data-book-next]") return nextBtn;
    if (sel === ".book-dialog") return dialogHost;
    return null;
  };
  dialogHost.querySelectorAll = () => [closeBtn, prevBtn, nextBtn].filter((b) => !b.disabled);

  const mount = createFakeEl("div", { id: "stories-mount" });
  const headerNav = createFakeEl("header", { class: "press-nav" });
  const mainEl = createFakeEl("main", { id: "top" });
  const storiesSection = createFakeEl("section", { id: "stories" });
  const aboutSection = createFakeEl("section", { id: "about" });
  const footerEl = createFakeEl("footer", { id: "contact" });
  const preHidden = createFakeEl("div", { "aria-hidden": "true" });
  storiesSection.appendChild(mount);
  mount.parentElement = storiesSection;
  mainEl.appendChild(aboutSection);
  aboutSection.parentElement = mainEl;
  mainEl.appendChild(storiesSection);
  storiesSection.parentElement = mainEl;
  body.appendChild(headerNav);
  headerNav.parentElement = body;
  body.appendChild(preHidden);
  preHidden.parentElement = body;
  body.appendChild(mainEl);
  mainEl.parentElement = body;
  body.appendChild(footerEl);
  footerEl.parentElement = body;
  mount.appendChild(overlay);
  mount.contains = (node) => node === mount || node === overlay;
  storiesSection.contains = (node) => node === storiesSection || mount.contains(node);
  mainEl.contains = (node) => node === mainEl || storiesSection.contains(node);
  mount.querySelector = (sel) => {
    if (sel === ".section-head") return sectionHead;
    if (sel === ".shelf-controls") return shelfControls;
    if (sel === ".bookcase") return bookcase;
    if (sel === ".book-overlay") return overlay;
    if (sel === "#shelf-search-input") return searchInput;
    if (sel === "[data-shelf-clear]") return searchClear;
    if (sel === "[data-shelf-count]") return countEl;
    if (sel === "[data-book-dialog-host]") return dialogHost;
    return null;
  };
  mount.querySelectorAll = (sel) => {
    if (sel === "[data-shelf-filter]") return [filterAll, filterHack];
    if (sel === "[data-book-id]") return [bookCard0];
    return [];
  };

  const fakeDoc = {
    body,
    documentElement: createFakeEl("html"),
    get activeElement() { return activeEl; },
    getElementById(id) { return id === "stories-mount" ? mount : null; },
    addEventListener(type, fn) {
      if (!docListeners.has(type)) docListeners.set(type, new Set());
      docListeners.get(type).add(fn);
    },
    removeEventListener(type, fn) {
      docListeners.get(type)?.delete(fn);
    },
    dispatch(type, ev = {}) {
      const e = { type, target: activeEl || body, preventDefault() { e.defaultPrevented = true; }, defaultPrevented: false, ...ev };
      for (const fn of [...(docListeners.get(type) || [])]) fn(e);
      return e;
    }
  };
  const fakeWin = {
    innerWidth: 1440,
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

  const teardown1 = renderScenarioBookshelf("stories-mount", scenarioBooks, { doc: fakeDoc, win: fakeWin });
  // Duplicate call must clean up prior listeners
  const teardown2 = renderScenarioBookshelf("stories-mount", scenarioBooks, { doc: fakeDoc, win: fakeWin });
  assert.equal(docListeners.get("keydown")?.size || 0, 1);
  assert.equal(winListeners.get("resize")?.size || 0, 1);

  // Open Vol. 01 via delegated click on bookcase
  bookcase.dispatch("click", {
    target: {
      closest(sel) {
        return sel === "[data-book-id]" ? bookCard0 : null;
      }
    }
  });
  assert.equal(bookcase.getAttribute("data-book-open"), "true");
  assert.equal(bookcase.getAttribute("aria-hidden"), "true");
  assert.equal(shelfControls.getAttribute("inert"), "");
  assert.equal(headerNav.getAttribute("aria-hidden"), "true");
  assert.equal(headerNav.getAttribute("inert"), "");
  assert.equal(aboutSection.getAttribute("aria-hidden"), "true");
  assert.equal(aboutSection.getAttribute("inert"), "");
  assert.equal(footerEl.getAttribute("aria-hidden"), "true");
  assert.equal(footerEl.getAttribute("inert"), "");
  assert.equal(mainEl.getAttribute("inert"), null, "Ancestor containing overlay must never become inert");
  assert.equal(storiesSection.getAttribute("inert"), null, "Section containing overlay must never become inert");
  assert.equal(overlay.hidden, false);
  assert.equal(activeEl, closeBtn);
  assert.ok(dialogHost.innerHTML.includes("Pages 1-2 of 6"));

  // ArrowRight advances spread without yanking focus away from Close
  fakeDoc.dispatch("keydown", { key: "ArrowRight", target: closeBtn });
  assert.ok(dialogHost.innerHTML.includes("Pages 3-4 of 6"));
  assert.equal(activeEl, closeBtn);

  // Modified arrows (Alt+ArrowLeft / Meta+ArrowRight) must NOT hijack browser history
  const altEv = fakeDoc.dispatch("keydown", { key: "ArrowLeft", altKey: true, target: closeBtn });
  assert.equal(altEv.defaultPrevented, false);
  assert.ok(dialogHost.innerHTML.includes("Pages 3-4 of 6"));

  // Editable targets (INPUT) must ignore ArrowLeft/ArrowRight
  const inputArrowEv = fakeDoc.dispatch("keydown", { key: "ArrowLeft", target: { tagName: "INPUT" } });
  assert.equal(inputArrowEv.defaultPrevented, false);
  assert.ok(dialogHost.innerHTML.includes("Pages 3-4 of 6"));

  // ArrowLeft steps back
  fakeDoc.dispatch("keydown", { key: "ArrowLeft", target: closeBtn });
  assert.ok(dialogHost.innerHTML.includes("Pages 1-2 of 6"));

  // No-op ArrowLeft at start must NOT swallow event
  const noopArrow = fakeDoc.dispatch("keydown", { key: "ArrowLeft", target: closeBtn });
  assert.equal(noopArrow.defaultPrevented, false);

  // Tab and Shift+Tab trap focus inside dialog
  activeEl = nextBtn;
  const tabFwd = fakeDoc.dispatch("keydown", { key: "Tab", shiftKey: false, target: nextBtn });
  assert.equal(tabFwd.defaultPrevented, true);
  assert.equal(activeEl, closeBtn);

  const tabBack = fakeDoc.dispatch("keydown", { key: "Tab", shiftKey: true, target: closeBtn });
  assert.equal(tabBack.defaultPrevented, true);
  assert.equal(activeEl, nextBtn);

  // Odd mobile page round-trip continuity: mobile page 4 (index 3) -> desktop 3-4 -> mobile 4
  fakeWin.innerWidth = 390;
  fakeWin.dispatch("resize");
  assert.ok(dialogHost.innerHTML.includes("Page 1 of 6"));
  assert.equal(activeEl, closeBtn); // focus preserved after resize re-render

  fakeDoc.dispatch("keydown", { key: "ArrowRight", target: closeBtn });
  fakeDoc.dispatch("keydown", { key: "ArrowRight", target: closeBtn });
  fakeDoc.dispatch("keydown", { key: "ArrowRight", target: closeBtn });
  assert.ok(dialogHost.innerHTML.includes("Page 4 of 6"));

  fakeWin.innerWidth = 1440;
  fakeWin.dispatch("resize");
  assert.ok(dialogHost.innerHTML.includes("Pages 3-4 of 6"));
  assert.equal(activeEl, closeBtn);

  fakeWin.innerWidth = 390;
  fakeWin.dispatch("resize");
  assert.ok(dialogHost.innerHTML.includes("Page 4 of 6"));

  // Escape closes dialog, restores background inertness, and returns focus to triggering card
  bookCard0.resetFocus();
  fakeDoc.dispatch("keydown", { key: "Escape", target: closeBtn });
  assert.equal(bookcase.getAttribute("data-book-open"), "false");
  assert.equal(bookcase.getAttribute("aria-hidden"), null);
  assert.equal(shelfControls.getAttribute("inert"), null);
  assert.equal(headerNav.getAttribute("aria-hidden"), null);
  assert.equal(headerNav.getAttribute("inert"), null);
  assert.equal(aboutSection.getAttribute("aria-hidden"), null);
  assert.equal(aboutSection.getAttribute("inert"), null);
  assert.equal(footerEl.getAttribute("aria-hidden"), null);
  assert.equal(footerEl.getAttribute("inert"), null);
  assert.equal(preHidden.getAttribute("aria-hidden"), "true", "Pre-existing aria-hidden must be preserved on close");
  assert.equal(preHidden.getAttribute("inert"), null);
  assert.equal(overlay.hidden, true);
  assert.equal(bookCard0.isFocused, true);
  assert.equal(body.classList.contains("is-book-open"), false);

  // Filter, search, clear, and Empty-Shelf reset
  filterHack.dispatch("click", {
    target: { closest: (sel) => (sel === "[data-shelf-filter]" ? filterHack : null) }
  });
  assert.equal(countEl.textContent, "Showing 3 of 10 volumes");
  assert.equal(filterHack.getAttribute("aria-pressed"), "true");

  searchInput.value = "zzznomatch";
  searchInput.dispatch("input", { target: searchInput });
  assert.equal(countEl.textContent, "Showing 0 of 10 volumes");
  assert.equal(searchClear.hidden, false);

  bookcase.dispatch("click", {
    target: { closest: (sel) => (sel === "[data-shelf-reset]" ? {} : null) }
  });
  assert.equal(searchInput.value, "");
  assert.equal(countEl.textContent, "Showing all 10 volumes");

  // Re-open and verify teardown() closes an open modal cleanly
  bookcase.dispatch("click", {
    target: { closest: (sel) => (sel === "[data-book-id]" ? bookCard0 : null) }
  });
  assert.equal(overlay.hidden, false);
  teardown2();
  assert.equal(overlay.hidden, true);
  assert.equal(bookcase.getAttribute("data-book-open"), "false");
  assert.equal(bookcase.getAttribute("aria-hidden"), null);
  teardown1();
  assert.equal(docListeners.get("keydown")?.size || 0, 0);
  assert.equal(winListeners.get("resize")?.size || 0, 0);
});

test("Slice 3 source files pass hygiene, SVG, and CSP inline-handler scans", () => {
  const files = [
    "src/components/bookshelfModel.js",
    "src/components/scenarioBookshelf.js",
    "src/styles/bookshelf.css"
  ];
  for (const rel of files) {
    const content = fs.readFileSync(path.join(rootDir, rel), "utf8");
    assert.ok(!content.includes("\u2014"), `${rel} must contain zero em-dashes`);
    assert.ok(!/\bTODO\b|\bFIXME\b/.test(content), `${rel} must contain zero TODO/FIXME placeholders`);
    assert.ok(!content.toLowerCase().includes("lorem ipsum"), `${rel} must contain zero lorem ipsum`);
    assert.ok(!/[A-Za-z]:\\/.test(content), `${rel} must not leak Windows absolute paths`);
    assert.ok(!/\/Users\//.test(content), `${rel} must not leak macOS absolute paths`);
    assert.ok(!/\sonclick\s*=|\sonerror\s*=/i.test(content), `${rel} must not contain inline event handlers`);
    assert.ok(!content.includes("feTurbulence"), `${rel} must not use feTurbulence filters`);
  }
});

test("buildOpenBookMarkup renders hardcover open flap with XSS escaping and zero inline styles", () => {
  const book = scenarioBooks[0];
  const spreadView = getOpenBookView(book, 0, false);
  const openHtml = buildOpenBookMarkup(book, spreadView, "none", { type: "open" });

  assert.ok(openHtml.includes('data-book-anim="open"'));
  assert.ok(openHtml.includes('class="book-open-veil" data-book-transient="veil" aria-hidden="true"'));
  assert.ok(
    openHtml.includes(
      `class="book-cover-flap" data-book-tone="${book.coverTone}" data-book-transient="cover" aria-hidden="true"`
    )
  );
  assert.ok(openHtml.includes('class="book-cover-flap__front"'));
  assert.ok(openHtml.includes('class="book-cover-flap__back"'));
  assert.ok(!/\sstyle\s*=/i.test(openHtml), "Open transition markup must contain zero inline style attributes");

  // Exactly 2 semantic <article> leaves and 2 <h3> headings (none duplicated in decorative cover flap)
  assert.equal((openHtml.match(/<article\b/g) || []).length, 2);
  assert.equal((openHtml.match(/<h3\b/g) || []).length, 2);

  // Mobile open transition omits desktop left-leaf veil
  const mobileOpenHtml = buildOpenBookMarkup(book, getOpenBookView(book, 0, true), "none", { type: "open" });
  assert.ok(mobileOpenHtml.includes('class="book-cover-flap"'));
  assert.ok(!mobileOpenHtml.includes('class="book-open-veil"'));

  // XSS escaping inside cover flap
  const xssBook = {
    ...book,
    category: "<script>cat()</script>",
    volumeCode: 'VOL "<b>1</b>"',
    scenarioTitle: "<img src=x onerror=alert(1)>",
    projectImprint: "Imprint & 'safe'"
  };
  const xssHtml = buildOpenBookMarkup(xssBook, getOpenBookView(xssBook, 0, false), "none", { type: "open" });
  assert.ok(!xssHtml.includes("<script>"));
  assert.ok(!/<img[^>]*onerror/i.test(xssHtml));
  assert.ok(xssHtml.includes("&lt;script&gt;cat()&lt;/script&gt;"));
  assert.ok(xssHtml.includes("&lt;img src=x onerror=alert(1)&gt;"));
});

test("buildOpenBookMarkup renders double-sided 3D page-turn overlays for desktop and mobile turns", () => {
  const book = scenarioBooks[0];
  const v0 = getOpenBookView(book, 0, false); // Pages 1-2
  const v1 = getOpenBookView(book, 2, false); // Pages 3-4

  // Desktop Next: Pages 1-2 -> 3-4
  const nextHtml = buildOpenBookMarkup(book, v1, "next", { type: "turn", dir: "next", prevView: v0 });
  assert.ok(nextHtml.includes('class="book-under-mask book-under-mask--left" data-book-transient="mask" aria-hidden="true"'));
  assert.ok(nextHtml.includes('class="book-turn-shadow book-turn-shadow--next" data-book-transient="shadow" aria-hidden="true"'));
  assert.ok(nextHtml.includes('class="book-turn-leaf book-turn-leaf--next" data-book-transient="leaf" aria-hidden="true"'));
  assert.ok(nextHtml.includes("book-turn-leaf__face--front"));
  assert.ok(nextHtml.includes("book-turn-leaf__face--back"));
  assert.ok(!/\sstyle\s*=/i.test(nextHtml), "Turn markup must contain zero inline style attributes");

  const maskStart = nextHtml.indexOf("book-under-mask--left");
  const leafStart = nextHtml.indexOf("book-turn-leaf--next");
  const frontStart = nextHtml.indexOf("book-turn-leaf__face--front");
  const backStart = nextHtml.indexOf("book-turn-leaf__face--back");
  assert.ok(maskStart > -1 && leafStart > -1 && frontStart > -1 && backStart > -1);
  assert.ok(nextHtml.slice(maskStart, leafStart).includes(escapeHtml(book.pages[0].heading)), "Left under-mask must hold Page 1");
  assert.ok(nextHtml.slice(frontStart, backStart).includes(escapeHtml(book.pages[1].heading)), "Turning leaf front must hold Page 2");
  assert.ok(nextHtml.slice(backStart).includes(escapeHtml(book.pages[2].heading)), "Turning leaf back must hold Page 3");
  assert.ok(nextHtml.includes(escapeHtml(book.pages[3].heading)), "Real spread must render Page 4");
  assert.equal((nextHtml.match(/<article\b/g) || []).length, 2, "Decorative turn leaves must not add <article>");
  assert.equal((nextHtml.match(/<h3\b/g) || []).length, 2, "Decorative turn leaves must not add <h3>");

  // Desktop Prev: Pages 3-4 -> 1-2
  const prevHtml = buildOpenBookMarkup(book, v0, "prev", { type: "turn", dir: "prev", prevView: v1 });
  assert.ok(prevHtml.includes('class="book-under-mask book-under-mask--right" data-book-transient="mask" aria-hidden="true"'));
  assert.ok(prevHtml.includes('class="book-turn-shadow book-turn-shadow--prev" data-book-transient="shadow" aria-hidden="true"'));
  assert.ok(prevHtml.includes('class="book-turn-leaf book-turn-leaf--prev" data-book-transient="leaf" aria-hidden="true"'));
  const pMaskStart = prevHtml.indexOf("book-under-mask--right");
  const pLeafStart = prevHtml.indexOf("book-turn-leaf--prev");
  const pFrontStart = prevHtml.indexOf("book-turn-leaf__face--front");
  const pBackStart = prevHtml.indexOf("book-turn-leaf__face--back");
  assert.ok(prevHtml.slice(pMaskStart, pLeafStart).includes(escapeHtml(book.pages[3].heading)), "Right under-mask must hold Page 4");
  assert.ok(prevHtml.slice(pFrontStart, pBackStart).includes(escapeHtml(book.pages[2].heading)), "Prev leaf front must hold Page 3");
  assert.ok(prevHtml.slice(pBackStart).includes(escapeHtml(book.pages[1].heading)), "Prev leaf back must hold Page 2");

  // Mobile single-page Next: Page 1 -> Page 2 (exact placement inside turning leaf)
  const m0 = getOpenBookView(book, 0, true);
  const m1 = getOpenBookView(book, 1, true);
  const mNextHtml = buildOpenBookMarkup(book, m1, "next", { type: "turn", dir: "next", prevView: m0 });
  assert.ok(mNextHtml.includes('class="book-turn-shadow book-turn-shadow--mobile-next" data-book-transient="shadow" aria-hidden="true"'));
  assert.ok(mNextHtml.includes('class="book-turn-leaf book-turn-leaf--mobile-next" data-book-transient="leaf" aria-hidden="true"'));
  const mNextLeafStart = mNextHtml.indexOf("book-turn-leaf--mobile-next");
  assert.ok(mNextHtml.slice(0, mNextLeafStart).includes(escapeHtml(book.pages[1].heading)), "Mobile next base must hold Page 2");
  assert.ok(mNextHtml.slice(mNextLeafStart).includes(escapeHtml(book.pages[0].heading)), "Mobile next leaf must hold Page 1");
  assert.equal((mNextHtml.match(/<article\b/g) || []).length, 1);
  assert.equal((mNextHtml.match(/<h3\b/g) || []).length, 1);

  // Mobile single-page Prev: Page 2 -> Page 1 (exact placement in mask vs turning leaf)
  const mPrevHtml = buildOpenBookMarkup(book, m0, "prev", { type: "turn", dir: "prev", prevView: m1 });
  assert.ok(mPrevHtml.includes('class="book-under-mask book-under-mask--mobile" data-book-transient="mask" aria-hidden="true"'));
  assert.ok(mPrevHtml.includes('class="book-turn-shadow book-turn-shadow--mobile-prev" data-book-transient="shadow" aria-hidden="true"'));
  assert.ok(mPrevHtml.includes('class="book-turn-leaf book-turn-leaf--mobile-prev" data-book-transient="leaf" aria-hidden="true"'));
  const mPrevMaskStart = mPrevHtml.indexOf("book-under-mask--mobile");
  const mPrevLeafStart = mPrevHtml.indexOf("book-turn-leaf--mobile-prev");
  assert.ok(mPrevHtml.slice(0, mPrevMaskStart).includes(escapeHtml(book.pages[0].heading)), "Mobile prev base must hold Page 1");
  assert.ok(mPrevHtml.slice(mPrevMaskStart, mPrevLeafStart).includes(escapeHtml(book.pages[1].heading)), "Mobile prev mask must hold Page 2");
  assert.ok(mPrevHtml.slice(mPrevLeafStart).includes(escapeHtml(book.pages[0].heading)), "Mobile prev leaf must hold Page 1");
  assert.equal((mPrevHtml.match(/<article\b/g) || []).length, 1);
  assert.equal((mPrevHtml.match(/<h3\b/g) || []).length, 1);
});

test("renderScenarioBookshelf manages shelf-lift, cover/turn overlay cleanup, rapid turns, reduced motion, and return ghost", () => {
  function setupAnimEnv({ reducedMotion = false } = {}) {
    const docListeners = new Map();
    const winListeners = new Map();
    const timers = new Map();
    let nextTimerId = 1;
    let activeEl = null;

    const makeStyle = () => {
      const props = new Map();
      return {
        setProperty(k, v) { props.set(k, String(v)); },
        getPropertyValue(k) { return props.get(k) || ""; },
        _props: props
      };
    };

    const body = createFakeEl("body");
    body.appendChild = (node) => { body.children.push(node); return node; };

    const bookCard0 = createFakeEl("button", { "data-book-id": "koto-baki" });
    bookCard0.getBoundingClientRect = () => ({ left: 100, top: 200, width: 180, height: 220 });
    const closeBtn = createFakeEl("button", { "data-book-close": "true" });
    const prevBtn = createFakeEl("button", { "data-book-prev": "true" });
    const nextBtn = createFakeEl("button", { "data-book-next": "true" });
    const sectionHead = createFakeEl("div", { class: "section-head" });
    const shelfControls = createFakeEl("div", { class: "shelf-controls" });
    const bookcase = createFakeEl("div", { class: "bookcase", "data-book-open": "false" });
    const overlay = createFakeEl("div", { class: "book-overlay" });
    overlay.hidden = true;
    const dialogHost = createFakeEl("div", { "data-book-dialog-host": "true" });
    const frameEl = createFakeEl("div", { class: "book-dialog__frame" });
    frameEl.style = makeStyle();
    frameEl.getBoundingClientRect = () => ({ left: 200, top: 100, width: 1000, height: 600 });
    const spreadEl = createFakeEl("div", { class: "book-spread" });
    let transientNodes = [];

    for (const el of [bookCard0, closeBtn, prevBtn, nextBtn]) {
      el._onFocus = (t) => { activeEl = t; };
    }

    let _html = "";
    Object.defineProperty(dialogHost, "innerHTML", {
      get() { return _html; },
      set(v) {
        _html = v;
        transientNodes = [];
        if (v.includes("data-book-transient")) {
          const matches = v.match(/data-book-transient="([^"]+)"/g) || [];
          transientNodes = matches.map((m) => {
            const kind = m.slice(21, -1);
            const node = createFakeEl("div", { "data-book-transient": kind });
            node.remove = () => {
              transientNodes = transientNodes.filter((n) => n !== node);
            };
            return node;
          });
        }
        frameEl.setAttribute("data-book-anim", v.includes('data-book-anim="open"') ? "open" : "");
        if (!v.includes('data-book-anim="open"')) frameEl.removeAttribute("data-book-anim");
        spreadEl.setAttribute("data-flip", v.includes('data-flip="next"') ? "next" : v.includes('data-flip="prev"') ? "prev" : "none");
      },
      configurable: true
    });

    dialogHost.querySelector = (sel) => {
      if (sel === ".book-dialog__frame") return _html ? frameEl : null;
      if (sel === ".book-spread") return _html ? spreadEl : null;
      if (sel === ".book-cover-flap") return transientNodes.find((n) => n.getAttribute("data-book-transient") === "cover") || null;
      if (sel === ".book-turn-leaf") return transientNodes.find((n) => n.getAttribute("data-book-transient") === "leaf") || null;
      return null;
    };
    dialogHost.querySelectorAll = (sel) => {
      if (sel === "[data-book-transient]") return [...transientNodes];
      return [closeBtn, prevBtn, nextBtn];
    };
    bookcase.querySelectorAll = (sel) => (sel === "[data-book-id]" ? [bookCard0] : []);
    overlay.querySelector = (sel) => {
      if (sel === "[data-book-dialog-host]") return dialogHost;
      if (sel === "[data-book-close]") return closeBtn;
      if (sel === "[data-book-prev]") return prevBtn;
      if (sel === "[data-book-next]") return nextBtn;
      return null;
    };

    const mount = createFakeEl("div", { id: "stories-mount" });
    mount.querySelector = (sel) => {
      if (sel === ".section-head") return sectionHead;
      if (sel === ".shelf-controls") return shelfControls;
      if (sel === ".bookcase") return bookcase;
      if (sel === ".book-overlay") return overlay;
      if (sel === "[data-book-dialog-host]") return dialogHost;
      return null;
    };
    mount.querySelectorAll = () => [];

    const fakeDoc = {
      body,
      documentElement: createFakeEl("html"),
      get activeElement() { return activeEl; },
      getElementById: (id) => (id === "stories-mount" ? mount : null),
      createElement: (tag) => {
        const el = createFakeEl(tag);
        el.style = makeStyle();
        el.remove = () => {
          body.children = body.children.filter((c) => c !== el);
        };
        return el;
      },
      addEventListener(type, fn) {
        if (!docListeners.has(type)) docListeners.set(type, new Set());
        docListeners.get(type).add(fn);
      },
      removeEventListener(type, fn) { docListeners.get(type)?.delete(fn); },
      dispatch(type, ev = {}) {
        const e = { type, target: activeEl || body, preventDefault() { e.defaultPrevented = true; }, defaultPrevented: false, ...ev };
        for (const fn of [...(docListeners.get(type) || [])]) fn(e);
        return e;
      }
    };
    const fakeWin = {
      innerWidth: 1440,
      matchMedia: (q) => ({
        matches: q.includes("prefers-reduced-motion") ? reducedMotion : false
      }),
      addEventListener(type, fn) {
        if (!winListeners.has(type)) winListeners.set(type, new Set());
        winListeners.get(type).add(fn);
      },
      removeEventListener(type, fn) { winListeners.get(type)?.delete(fn); },
      dispatch(type, ev = {}) {
        for (const fn of [...(winListeners.get(type) || [])]) fn(ev);
      }
    };
    const setTimeoutFn = (fn, ms) => {
      const id = nextTimerId++;
      timers.set(id, { fn, ms });
      return id;
    };
    const clearTimeoutFn = (id) => { timers.delete(id); };
    const flushAllTimers = () => {
      for (const [id, entry] of [...timers.entries()]) {
        timers.delete(id);
        entry.fn();
      }
    };

    return {
      body, bookcase, overlay, dialogHost, frameEl, spreadEl, bookCard0, closeBtn,
      timers, flushAllTimers, getTransients: () => transientNodes,
      fakeDoc, fakeWin, setTimeoutFn, clearTimeoutFn
    };
  }

  // Normal motion flow
  const env = setupAnimEnv({ reducedMotion: false });
  const teardown = renderScenarioBookshelf("stories-mount", scenarioBooks, {
    doc: env.fakeDoc,
    win: env.fakeWin,
    setTimeoutFn: env.setTimeoutFn,
    clearTimeoutFn: env.clearTimeoutFn
  });

  // Open book -> pulls card out, applies uniform FLIP vars, mounts cover flap
  env.bookcase.dispatch("click", {
    target: { closest: (sel) => (sel === "[data-book-id]" ? env.bookCard0 : null) }
  });
  assert.equal(env.bookCard0.getAttribute("data-book-out"), "true");
  assert.ok(env.dialogHost.innerHTML.includes("book-cover-flap"));
  assert.equal(env.frameEl.style.getPropertyValue("--book-from-x"), "-510px");
  assert.equal(env.frameEl.style.getPropertyValue("--book-from-y"), "-90px");
  assert.equal(
    env.frameEl.style.getPropertyValue("--book-from-sx"),
    env.frameEl.style.getPropertyValue("--book-from-sy"),
    "FLIP lift scale must be uniform to prevent text distortion"
  );
  assert.equal(env.timers.size, 1);

  // animationend ignores bubbling child targets, cleans up on cover flap itself, and detaches listener
  const coverNode = env.dialogHost.querySelector(".book-cover-flap");
  assert.equal(coverNode.listenerCount("animationend"), 1);
  coverNode.dispatch("animationend", { target: createFakeEl("span") });
  assert.ok(env.getTransients().length > 0, "Bubbling child animationend must not prematurely clear overlays");
  coverNode.dispatch("animationend", { target: coverNode });
  assert.equal(env.getTransients().length, 0);
  assert.equal(coverNode.listenerCount("animationend"), 0);
  assert.equal(env.frameEl.getAttribute("data-book-anim"), null);
  assert.equal(env.timers.size, 0);

  // Rapid consecutive turns replace previous timer cleanly (never stacking timers)
  env.fakeDoc.dispatch("keydown", { key: "ArrowRight", target: env.closeBtn });
  assert.ok(env.dialogHost.innerHTML.includes("book-turn-leaf--next"));
  assert.ok(env.dialogHost.innerHTML.includes("Pages 3-4 of 6"));
  assert.equal(env.timers.size, 1);

  env.fakeDoc.dispatch("keydown", { key: "ArrowRight", target: env.closeBtn });
  assert.ok(env.dialogHost.innerHTML.includes("Pages 5-6 of 6"));
  assert.ok(env.dialogHost.innerHTML.includes(escapeHtml(scenarioBooks[0].pages[3].heading)));
  assert.equal(env.timers.size, 1, "Rapid turn must cancel previous turn timer");

  env.flushAllTimers();
  assert.equal(env.getTransients().length, 0);
  assert.equal(env.spreadEl.getAttribute("data-flip"), "none");

  // Close restores focus synchronously, spawns accessible return ghost with uniform scale, then docks
  env.bookCard0.resetFocus();
  env.fakeDoc.dispatch("keydown", { key: "Escape", target: env.closeBtn });
  assert.equal(env.overlay.hidden, true);
  assert.equal(env.fakeDoc.activeElement, env.bookCard0);
  assert.equal(env.body.children.length, 1);
  const ghost = env.body.children[0];
  assert.equal(ghost.className, "book-return-ghost");
  assert.equal(ghost.getAttribute("aria-hidden"), "true");
  assert.equal(ghost.getAttribute("data-book-tone"), scenarioBooks[0].coverTone);
  assert.equal(ghost.style.getPropertyValue("--ghost-left"), "100px");
  assert.equal(ghost.style.getPropertyValue("--ghost-top"), "200px");
  assert.equal(
    ghost.style.getPropertyValue("--ghost-from-sx"),
    ghost.style.getPropertyValue("--ghost-from-sy"),
    "Return ghost scale must be uniform"
  );
  assert.equal(env.bookCard0.getAttribute("data-book-out"), "true");

  // Finish return flight -> ghost removed, data-book-out cleared, docking pulse starts
  const retEntry = [...env.timers.entries()][0];
  env.timers.delete(retEntry[0]);
  retEntry[1].fn();
  assert.equal(env.body.children.length, 0);
  assert.equal(env.bookCard0.getAttribute("data-book-out"), null);
  assert.equal(env.bookCard0.getAttribute("data-book-docking"), "true");

  // Finish docking pulse
  env.flushAllTimers();
  assert.equal(env.bookCard0.getAttribute("data-book-docking"), null);

  // Scroll cancels an in-flight return ghost cleanly
  env.bookcase.dispatch("click", {
    target: { closest: (sel) => (sel === "[data-book-id]" ? env.bookCard0 : null) }
  });
  env.fakeDoc.dispatch("keydown", { key: "Escape", target: env.closeBtn });
  assert.equal(env.body.children.length, 1);
  env.fakeWin.dispatch("scroll");
  assert.equal(env.body.children.length, 0);
  assert.equal(env.timers.size, 0);
  assert.equal(env.bookCard0.getAttribute("data-book-out"), null);

  // Resize cancels an in-flight return ghost cleanly
  env.bookcase.dispatch("click", {
    target: { closest: (sel) => (sel === "[data-book-id]" ? env.bookCard0 : null) }
  });
  env.fakeDoc.dispatch("keydown", { key: "Escape", target: env.closeBtn });
  assert.equal(env.body.children.length, 1);
  env.fakeWin.dispatch("resize");
  assert.equal(env.body.children.length, 0);
  assert.equal(env.timers.size, 0);
  assert.equal(env.bookCard0.getAttribute("data-book-out"), null);

  // Reopening mid-return-ghost clears old ghost and timer before lifting again
  env.bookcase.dispatch("click", {
    target: { closest: (sel) => (sel === "[data-book-id]" ? env.bookCard0 : null) }
  });
  env.fakeDoc.dispatch("keydown", { key: "Escape", target: env.closeBtn });
  assert.equal(env.body.children.length, 1);
  env.bookcase.dispatch("click", {
    target: { closest: (sel) => (sel === "[data-book-id]" ? env.bookCard0 : null) }
  });
  assert.equal(env.body.children.length, 0);
  assert.equal(env.timers.size, 1, "Reopening mid-return must replace prior return timer");
  assert.ok(env.dialogHost.innerHTML.includes("book-cover-flap"));

  // Close mid-open + immediate teardown removes active return ghost & timers cleanly
  env.fakeDoc.dispatch("keydown", { key: "Escape", target: env.closeBtn });
  assert.equal(env.body.children.length, 1);
  teardown();
  assert.equal(env.body.children.length, 0);
  assert.equal(env.timers.size, 0);
  assert.equal(env.bookCard0.getAttribute("data-book-out"), null);

  // Reduced motion disables cover flap, turn leaf, and return ghost completely
  const rmEnv = setupAnimEnv({ reducedMotion: true });
  const rmTd = renderScenarioBookshelf("stories-mount", scenarioBooks, {
    doc: rmEnv.fakeDoc,
    win: rmEnv.fakeWin,
    setTimeoutFn: rmEnv.setTimeoutFn,
    clearTimeoutFn: rmEnv.clearTimeoutFn
  });
  rmEnv.bookcase.dispatch("click", {
    target: { closest: (sel) => (sel === "[data-book-id]" ? rmEnv.bookCard0 : null) }
  });
  assert.ok(!rmEnv.dialogHost.innerHTML.includes("book-cover-flap"));
  assert.equal(rmEnv.timers.size, 0);
  rmEnv.fakeDoc.dispatch("keydown", { key: "ArrowRight", target: rmEnv.closeBtn });
  assert.ok(!rmEnv.dialogHost.innerHTML.includes("book-turn-leaf"));
  assert.equal(rmEnv.timers.size, 0);
  rmEnv.fakeDoc.dispatch("keydown", { key: "Escape", target: rmEnv.closeBtn });
  assert.equal(rmEnv.body.children.length, 0);
  assert.equal(rmEnv.bookCard0.getAttribute("data-book-out"), null);
  rmTd();
});
