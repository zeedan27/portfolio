import { escapeHtml, safeHref, padTwo } from "../utils/html.js";
import { SHELF_FILTERS, filterBooks, getOpenBookView, stepBookPage } from "./bookshelfModel.js";

const MOBILE_MEDIA_QUERY = "(max-width: 767px)";
const MOBILE_BREAKPOINT = 768;
const activeShelfTeardowns = new WeakMap();

const EMBLEM_SHAPES = {
  "voice-ledger":
    '<path d="M2 15 Q9 3 16 14 T30 10 T46 14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><line x1="2" y1="22" x2="46" y2="22" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>',
  "query-grid":
    '<rect x="3" y="3" width="42" height="20" rx="2" stroke="currentColor" stroke-width="1.4"/><line x1="17" y1="3" x2="17" y2="23" stroke="currentColor" stroke-width="1.2"/><line x1="3" y1="13" x2="45" y2="13" stroke="currentColor" stroke-width="1.2"/>',
  "clinical-pulse":
    '<polyline points="2,14 13,14 18,4 24,22 30,9 34,14 46,14" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
  "alarm-wave":
    '<circle cx="24" cy="13" r="9" stroke="currentColor" stroke-width="1.5"/><path d="M24 8v5l4 2.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M8 7 Q5 13 8 19 M40 7 Q43 13 40 19" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>',
  "multi-monitor":
    '<rect x="3" y="6" width="21" height="14" rx="1.5" stroke="currentColor" stroke-width="1.5"/><rect x="27" y="4" width="18" height="12" rx="1.5" stroke="currentColor" stroke-width="1.5"/><line x1="10" y1="23" x2="17" y2="23" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
  "credential-seal":
    '<circle cx="24" cy="11" r="7" stroke="currentColor" stroke-width="1.5"/><path d="M19 16l-2 7 7-3 7 3-2-7" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><polyline points="21,11 23,13.5 27.5,8.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
  "spatial-radar":
    '<circle cx="24" cy="13" r="10" stroke="currentColor" stroke-width="1.2" opacity="0.65"/><circle cx="24" cy="13" r="5" stroke="currentColor" stroke-width="1.3"/><line x1="24" y1="13" x2="34" y2="7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="34" cy="7" r="2" fill="currentColor"/>',
  "graft-dag":
    '<circle cx="8" cy="13" r="3.5" stroke="currentColor" stroke-width="1.4"/><circle cx="24" cy="6" r="3.5" stroke="currentColor" stroke-width="1.4"/><circle cx="24" cy="20" r="3.5" stroke="currentColor" stroke-width="1.4"/><circle cx="40" cy="13" r="3.5" stroke="currentColor" stroke-width="1.4"/><path d="M11.5 11.5 L20.5 7.5 M11.5 14.5 L20.5 18.5 M27.5 7.5 L36.5 11.5 M27.5 18.5 L36.5 14.5" stroke="currentColor" stroke-width="1.3"/>',
  "cinema-frames":
    '<rect x="3" y="4" width="42" height="18" rx="1.5" stroke="currentColor" stroke-width="1.4"/><line x1="17" y1="4" x2="17" y2="22" stroke="currentColor" stroke-width="1.1"/><line x1="31" y1="4" x2="31" y2="22" stroke="currentColor" stroke-width="1.1"/><polygon points="22,9.5 22,16.5 28,13" fill="currentColor"/>',
  "ensemble-consensus":
    '<circle cx="14" cy="13" r="6" stroke="currentColor" stroke-width="1.3"/><circle cx="24" cy="13" r="6" stroke="currentColor" stroke-width="1.3"/><circle cx="34" cy="13" r="6" stroke="currentColor" stroke-width="1.3"/><circle cx="24" cy="13" r="1.8" fill="currentColor"/>'
};

const DEFAULT_EMBLEM =
  '<rect x="6" y="5" width="36" height="16" rx="2" stroke="currentColor" stroke-width="1.4"/><line x1="13" y1="10" x2="35" y2="10" stroke="currentColor" stroke-width="1.3"/><line x1="13" y1="16" x2="29" y2="16" stroke="currentColor" stroke-width="1.3"/>';

export function renderBookEmblem(kind) {
  const shape = Object.prototype.hasOwnProperty.call(EMBLEM_SHAPES, kind)
    ? EMBLEM_SHAPES[kind]
    : DEFAULT_EMBLEM;
  return `<svg class="book-card__emblem" width="48" height="26" viewBox="0 0 48 26" fill="none" aria-hidden="true">${shape}</svg>`;
}

function renderBookCard(book) {
  const slip = `${book.category || ""} · ${book.volumeCode || ""}`;
  return [
    `<button type="button" class="book-card" data-book-id="${escapeHtml(book.id || "")}" data-book-tone="${escapeHtml(book.coverTone || "obsidian")}">`,
    `<span class="book-card__slip mono">${escapeHtml(slip)}</span>`,
    renderBookEmblem(book.emblem),
    `<span class="book-card__title">${escapeHtml(book.scenarioTitle || "")}</span>`,
    `<span class="book-card__imprint mono">${escapeHtml(book.projectImprint || "")}</span>`,
    `</button>`
  ].join("");
}

function renderBookTier(books, label) {
  return [
    `<div class="book-tier" role="group" aria-label="${escapeHtml(label)}">`,
    `<div class="book-row">${books.map(renderBookCard).join("")}</div>`,
    `<div class="shelf-ledge" aria-hidden="true"></div>`,
    `</div>`
  ].join("");
}

export function buildBookcaseInnerMarkup(filteredBooks = [], { showTwoTiers = false, totalCount = 10 } = {}) {
  const list = Array.isArray(filteredBooks) ? filteredBooks.filter((b) => b && typeof b === "object") : [];

  if (list.length === 0) {
    const resetLabel = totalCount > 0 ? `Show all ${totalCount} volumes` : "Reset filters";
    return [
      `<div class="shelf-empty" role="status">`,
      `<p class="shelf-empty__title">No volumes match this filter</p>`,
      `<p class="shelf-empty__body">Clear your search or reset the category chips to browse all available plain-English engineering stories.</p>`,
      `<button type="button" class="btn btn--primary" data-shelf-reset="true">${escapeHtml(resetLabel)}</button>`,
      `</div>`
    ].join("");
  }

  if (showTwoTiers) {
    const row1 = list.filter((book) => book.shelfRow === 1);
    const row2 = list.filter((book) => book.shelfRow === 2);
    const other = list.filter((book) => book.shelfRow !== 1 && book.shelfRow !== 2);
    if (other.length === 0 && (row1.length > 0 || row2.length > 0)) {
      const tiers = [];
      if (row1.length > 0) tiers.push(renderBookTier(row1, "Top shelf volumes 1 to 5"));
      if (row2.length > 0) tiers.push(renderBookTier(row2, "Bottom shelf volumes 6 to 10"));
      return tiers.join("");
    }
  }

  return renderBookTier(list, "Filtered story volumes");
}

function buildCountText(count, total) {
  if (total === 0) return "No volumes available";
  if (count === total) return `Showing all ${total} volumes`;
  if (count === 1) return `Showing 1 of ${total} volumes`;
  return `Showing ${count} of ${total} volumes`;
}

export function buildBookshelfMarkup(books = [], filterId = "all", query = "") {
  const list = Array.isArray(books) ? books.filter((b) => b && typeof b === "object") : [];
  const filtered = filterBooks(list, filterId, query);
  const showTwoTiers = filterId === "all" && !String(query || "").trim();

  const chipsHtml = SHELF_FILTERS.map((filter) => {
    const count = filterBooks(list, filter.id, "").length;
    const isActive = filter.id === filterId;
    const labelText = filter.id === "all" ? `${filter.label} ${count}` : `${filter.label} (${count})`;
    return `<button type="button" class="shelf-chip mono" data-shelf-filter="${escapeHtml(filter.id)}" aria-pressed="${isActive ? "true" : "false"}">${escapeHtml(labelText)}</button>`;
  }).join("");

  return [
    `<div class="section-head">`,
    `<h2 id="stories-h">Engineering stories on the shelf</h2>`,
    `<p>Ten clothbound volumes written in plain English. Pick any book to open a two-page spread walking through the real problem, trade-offs, and takeaway.</p>`,
    `</div>`,
    `<div class="shelf-controls">`,
    `<div class="shelf-filters" role="group" aria-label="Filter story volumes">${chipsHtml}</div>`,
    `<div class="shelf-search">`,
    `<label class="sr-only" for="shelf-search-input">Search story volumes</label>`,
    `<input id="shelf-search-input" class="shelf-search__input" type="search" placeholder="Search topic, tool, or story" value="${escapeHtml(query)}" autocomplete="off">`,
    `<button type="button" class="shelf-search__clear mono" data-shelf-clear="true" ${query ? "" : "hidden"}>Clear</button>`,
    `</div>`,
    `<p class="shelf-count mono" data-shelf-count="true" aria-live="polite">${escapeHtml(buildCountText(filtered.length, list.length))}</p>`,
    `</div>`,
    `<div class="bookcase" data-book-open="false">${buildBookcaseInnerMarkup(filtered, { showTwoTiers, totalCount: list.length })}</div>`,
    `<div class="book-overlay" role="dialog" aria-modal="true" aria-labelledby="book-dialog-title" hidden>`,
    `<div class="book-backdrop" data-book-backdrop="true"></div>`,
    `<div class="book-dialog" data-book-dialog-host="true"></div>`,
    `</div>`
  ].join("");
}

function renderBookLeaf(page, side) {
  if (!page) return "";
  const safeSide = side === "right" ? "right" : "left";
  const calloutItems = Array.isArray(page.callout?.items)
    ? page.callout.items.filter((line) => typeof line === "string" && line.length > 0)
    : [];
  const calloutHtml =
    page.callout && calloutItems.length > 0
      ? [
          `<div class="book-leaf__callout">`,
          `<p class="book-leaf__callout-label mono">${escapeHtml(page.callout.label || "")}</p>`,
          `<ul>${calloutItems.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}</ul>`,
          `</div>`
        ].join("")
      : "";

  return [
    `<article class="book-leaf book-leaf--${safeSide}">`,
    `<header class="book-leaf__head mono">`,
    `<span>${escapeHtml(page.chapterLabel || "")}</span>`,
    `<span>${escapeHtml(padTwo(page.pageNumber))}</span>`,
    `</header>`,
    `<h3 class="book-leaf__heading">${escapeHtml(page.heading || "")}</h3>`,
    `<p class="book-leaf__body">${escapeHtml(page.body || "")}</p>`,
    calloutHtml,
    `<footer class="book-leaf__foot mono">`,
    `<p>${escapeHtml(page.footnote || "")}</p>`,
    `</footer>`,
    `</article>`
  ].join("");
}

function buildBookMetaLinks(book) {
  const parts = [];
  if (book.visibility === "private") {
    parts.push(`<span class="book-meta-badge mono" data-repo-state="private">Private repo</span>`);
  } else {
    const safeRepo = safeHref(book.repoUrl);
    if (safeRepo) {
      parts.push(
        `<a class="book-meta-link" href="${escapeHtml(safeRepo)}" target="_blank" rel="noopener noreferrer">Source repo</a>`
      );
    }
  }

  const safeLive = safeHref(book.liveUrl);
  if (safeLive) {
    parts.push(
      `<a class="book-meta-link book-meta-link--live" href="${escapeHtml(safeLive)}" target="_blank" rel="noopener noreferrer">Live app</a>`
    );
  }
  return parts.join("");
}

export function buildOpenBookMarkup(book, view, flipDir = "none") {
  if (!book || !view) return "";
  const isSpread = view.mode === "spread" && Boolean(view.rightPage);
  const stackHtml = (Array.isArray(book.stack) ? book.stack : [])
    .map((item) => `<li class="book-stack__chip mono">${escapeHtml(item)}</li>`)
    .join("");
  const metaSub = [book.volumeCode, book.attribution].filter(Boolean).join(" · ");

  const spreadBody =
    view.totalPages === 0
      ? `<div class="book-spread__empty"><p>No pages are available for this volume yet.</p></div>`
      : [
          renderBookLeaf(view.leftPage, "left"),
          isSpread ? `<div class="book-gutter" aria-hidden="true"></div>${renderBookLeaf(view.rightPage, "right")}` : ""
        ].join("");

  return [
    `<div class="book-dialog__frame" data-book-tone="${escapeHtml(book.coverTone || "obsidian")}">`,
    `<div class="book-dialog__bar">`,
    `<div class="book-dialog__title-group">`,
    `<h2 id="book-dialog-title" class="book-dialog__title">${escapeHtml(book.scenarioTitle || "")}</h2>`,
    `<p class="book-dialog__meta mono">${escapeHtml(metaSub)}</p>`,
    `</div>`,
    `<div class="book-dialog__actions">`,
    buildBookMetaLinks(book),
    `<button type="button" class="book-dialog__close" data-book-close="true" aria-label="Close book">Close</button>`,
    `</div>`,
    `</div>`,
    stackHtml ? `<ul class="book-stack" aria-label="Tools in this story">${stackHtml}</ul>` : "",
    `<div class="book-spread" data-spread-mode="${escapeHtml(view.mode)}" data-flip="${escapeHtml(flipDir)}">`,
    spreadBody,
    `</div>`,
    `<div class="book-dialog__pager">`,
    `<button type="button" class="book-pager__btn" data-book-prev="true" ${view.canPrev ? "" : "disabled"}>Previous</button>`,
    `<p class="book-pager__status mono" aria-live="polite">${escapeHtml(view.rangeLabel)}</p>`,
    `<button type="button" class="book-pager__btn" data-book-next="true" ${view.canNext ? "" : "disabled"}>Next</button>`,
    `</div>`,
    `<p class="book-dialog__hint mono">Use ArrowLeft / ArrowRight to turn pages, Esc to return to the shelf.</p>`,
    `</div>`
  ].join("");
}

function getFocusableElements(container) {
  const nodes = container?.querySelectorAll?.(
    'a[href]:not([tabindex="-1"]), button:not([disabled]):not([tabindex="-1"]), input:not([disabled]):not([tabindex="-1"]), textarea:not([disabled]):not([tabindex="-1"]), select:not([disabled]):not([tabindex="-1"]), summary:not([tabindex="-1"]), [contenteditable="true"]:not([tabindex="-1"]), [tabindex]:not([tabindex="-1"])'
  );
  if (!nodes) return [];
  return [...nodes].filter((el) => !el.hidden && el.getAttribute?.("aria-hidden") !== "true");
}

function setBackgroundInert(elements, isInert) {
  for (const el of elements) {
    if (!el) continue;
    if (isInert) {
      el.setAttribute?.("aria-hidden", "true");
      el.setAttribute?.("inert", "");
    } else {
      el.removeAttribute?.("aria-hidden");
      el.removeAttribute?.("inert");
    }
  }
}

export function renderScenarioBookshelf(mountId, books, { doc = document, win = window } = {}) {
  const mount = doc.getElementById(mountId);
  if (!mount) {
    throw new Error(`[scenarioBookshelf] Missing mount element #${mountId}`);
  }

  const prevTeardown = activeShelfTeardowns.get(mount);
  if (prevTeardown) {
    prevTeardown();
  }

  const catalog = Array.isArray(books) ? books.filter((b) => b && typeof b === "object") : [];
  mount.innerHTML = buildBookshelfMarkup(catalog, "all", "");

  const sectionHead = mount.querySelector(".section-head");
  const shelfControls = mount.querySelector(".shelf-controls");
  const bookcase = mount.querySelector(".bookcase");
  const overlay = mount.querySelector(".book-overlay");
  const dialogHost = mount.querySelector("[data-book-dialog-host]");
  const searchInput = mount.querySelector("#shelf-search-input");
  const searchClear = mount.querySelector("[data-shelf-clear]");
  const countEl = mount.querySelector("[data-shelf-count]");
  const filterButtons = [...(mount.querySelectorAll?.("[data-shelf-filter]") || [])];
  const bgNodes = [sectionHead, shelfControls, bookcase];

  let activeFilter = "all";
  let activeQuery = "";
  let activeBook = null;
  let anchorPageIndex = 0;
  let triggerBookId = null;
  let triggerEl = null;
  let tornDown = false;

  const isMobileViewport = () => {
    if (typeof win?.matchMedia === "function") {
      return Boolean(win.matchMedia(MOBILE_MEDIA_QUERY).matches);
    }
    return (win?.innerWidth ?? 1440) < MOBILE_BREAKPOINT;
  };

  let lastIsMobile = isMobileViewport();

  const updateShelfView = () => {
    const filtered = filterBooks(catalog, activeFilter, activeQuery);
    const showTwoTiers = activeFilter === "all" && !activeQuery.trim();
    if (bookcase) {
      bookcase.innerHTML = buildBookcaseInnerMarkup(filtered, { showTwoTiers, totalCount: catalog.length });
    }
    if (countEl) {
      countEl.textContent = buildCountText(filtered.length, catalog.length);
    }
    if (searchClear) {
      searchClear.hidden = !activeQuery;
    }
    for (const btn of filterButtons) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-shelf-filter") === activeFilter ? "true" : "false");
    }
  };

  const resetFilters = ({ focusAllFilter = false } = {}) => {
    activeFilter = "all";
    activeQuery = "";
    if (searchInput) searchInput.value = "";
    updateShelfView();
    if (focusAllFilter) {
      const allBtn = filterButtons.find((btn) => btn.getAttribute("data-shelf-filter") === "all");
      allBtn?.focus?.();
    }
  };

  const applyFocusTarget = (focusTarget) => {
    if (!focusTarget) return;
    if (focusTarget === "close") {
      overlay?.querySelector?.("[data-book-close]")?.focus?.();
    } else if (focusTarget === "prev") {
      const prevBtn = overlay?.querySelector?.("[data-book-prev]");
      if (prevBtn && !prevBtn.disabled) {
        prevBtn.focus?.();
      } else {
        overlay?.querySelector?.("[data-book-next]")?.focus?.() ??
          overlay?.querySelector?.("[data-book-close]")?.focus?.();
      }
    } else if (focusTarget === "next") {
      const nextBtn = overlay?.querySelector?.("[data-book-next]");
      if (nextBtn && !nextBtn.disabled) {
        nextBtn.focus?.();
      } else {
        overlay?.querySelector?.("[data-book-prev]")?.focus?.() ??
          overlay?.querySelector?.("[data-book-close]")?.focus?.();
      }
    }
  };

  const renderDialog = (flipDir = "none", focusTarget = null, { resetScroll = false } = {}) => {
    if (!activeBook || !dialogHost) return;
    const isMobile = isMobileViewport();
    const view = getOpenBookView(activeBook, anchorPageIndex, isMobile);
    lastIsMobile = isMobile;
    dialogHost.innerHTML = buildOpenBookMarkup(activeBook, view, flipDir);
    if (resetScroll) {
      dialogHost.scrollTop = 0;
    }
    applyFocusTarget(focusTarget);
  };

  const findBookButton = (bookId) => {
    const cards = bookcase?.querySelectorAll?.("[data-book-id]") || [];
    for (const card of cards) {
      if (card.getAttribute("data-book-id") === String(bookId ?? "")) {
        return card;
      }
    }
    return null;
  };

  const openBook = (bookId, clickedEl = null) => {
    const book = catalog.find((item) => item.id === bookId);
    if (!book || !overlay) return;
    activeBook = book;
    anchorPageIndex = 0;
    triggerBookId = book.id;
    triggerEl = clickedEl;

    bookcase?.setAttribute("data-book-open", "true");
    setBackgroundInert(bgNodes, true);
    overlay.hidden = false;
    doc.body?.classList?.add("is-book-open");
    doc.documentElement?.classList?.add("is-book-open");
    renderDialog("none", "close", { resetScroll: true });
  };

  const closeBook = ({ restoreFocus = true } = {}) => {
    if (!activeBook) return;
    const savedTriggerEl = triggerEl;
    const savedTriggerId = triggerBookId;
    activeBook = null;
    anchorPageIndex = 0;
    triggerEl = null;
    triggerBookId = null;

    bookcase?.setAttribute("data-book-open", "false");
    setBackgroundInert(bgNodes, false);
    if (overlay) overlay.hidden = true;
    if (dialogHost) dialogHost.innerHTML = "";
    doc.body?.classList?.remove("is-book-open");
    doc.documentElement?.classList?.remove("is-book-open");

    if (restoreFocus) {
      const restoreTarget = savedTriggerEl?.isConnected ? savedTriggerEl : findBookButton(savedTriggerId);
      restoreTarget?.focus?.();
    }
  };

  const turnPage = (delta, focusTarget = null) => {
    if (!activeBook) return false;
    const isMobile = isMobileViewport();
    const currentView = getOpenBookView(activeBook, anchorPageIndex, isMobile);
    const nextIndex = stepBookPage(activeBook, currentView.pageIndex, delta, isMobile);
    if (nextIndex === currentView.pageIndex) return false;
    anchorPageIndex = nextIndex;
    renderDialog(delta > 0 ? "next" : "prev", focusTarget, { resetScroll: true });
    return true;
  };

  const onFilterClick = (event) => {
    const btn = event?.target?.closest?.("[data-shelf-filter]");
    if (!btn) return;
    const nextFilter = btn.getAttribute("data-shelf-filter");
    if (!nextFilter || nextFilter === activeFilter) return;
    activeFilter = nextFilter;
    updateShelfView();
  };

  const onSearchInput = (event) => {
    activeQuery = String(event?.target?.value ?? "");
    updateShelfView();
  };

  const onSearchClear = () => {
    activeQuery = "";
    if (searchInput) {
      searchInput.value = "";
      searchInput.focus?.();
    }
    updateShelfView();
  };

  const onBookcaseClick = (event) => {
    const resetBtn = event?.target?.closest?.("[data-shelf-reset]");
    if (resetBtn) {
      resetFilters({ focusAllFilter: true });
      return;
    }
    const card = event?.target?.closest?.("[data-book-id]");
    if (!card) return;
    openBook(card.getAttribute("data-book-id"), card);
  };

  const onOverlayClick = (event) => {
    const target = event?.target;
    if (target?.closest?.("[data-book-backdrop]") || target?.closest?.("[data-book-close]")) {
      closeBook();
      return;
    }
    if (target?.closest?.("[data-book-prev]")) {
      turnPage(-1, "prev");
      return;
    }
    if (target?.closest?.("[data-book-next]")) {
      turnPage(1, "next");
    }
  };

  const onKeyDown = (event) => {
    if (!activeBook || event?.defaultPrevented || event?.isComposing) return;
    const key = event?.key;
    if (key === "Escape") {
      event.preventDefault?.();
      closeBook();
      return;
    }

    const target = event?.target;
    const tagName = target?.tagName;
    const isEditable =
      tagName === "INPUT" ||
      tagName === "TEXTAREA" ||
      tagName === "SELECT" ||
      Boolean(target?.isContentEditable);
    const hasModifier = Boolean(event?.altKey || event?.ctrlKey || event?.metaKey || event?.shiftKey);

    if (!isEditable && !hasModifier && key === "ArrowRight") {
      if (turnPage(1, null)) {
        event.preventDefault?.();
      }
      return;
    }
    if (!isEditable && !hasModifier && key === "ArrowLeft") {
      if (turnPage(-1, null)) {
        event.preventDefault?.();
      }
      return;
    }

    if (key === "Tab") {
      const focusables = getFocusableElements(dialogHost);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const current = doc.activeElement;
      if (event.shiftKey) {
        if (current === first || !focusables.includes(current)) {
          event.preventDefault?.();
          last.focus?.();
        }
      } else if (current === last || !focusables.includes(current)) {
        event.preventDefault?.();
        first.focus?.();
      }
    }
  };

  const onResize = () => {
    if (!activeBook) return;
    const nextIsMobile = isMobileViewport();
    if (nextIsMobile !== lastIsMobile) {
      renderDialog("none", "close");
    }
  };

  for (const btn of filterButtons) {
    btn.addEventListener("click", onFilterClick);
  }
  searchInput?.addEventListener("input", onSearchInput);
  searchClear?.addEventListener("click", onSearchClear);
  bookcase?.addEventListener("click", onBookcaseClick);
  overlay?.addEventListener("click", onOverlayClick);
  doc.addEventListener?.("keydown", onKeyDown);
  win?.addEventListener?.("resize", onResize);

  const teardown = () => {
    if (tornDown) return;
    tornDown = true;
    closeBook({ restoreFocus: false });
    for (const btn of filterButtons) {
      btn.removeEventListener("click", onFilterClick);
    }
    searchInput?.removeEventListener("input", onSearchInput);
    searchClear?.removeEventListener("click", onSearchClear);
    bookcase?.removeEventListener("click", onBookcaseClick);
    overlay?.removeEventListener("click", onOverlayClick);
    doc.removeEventListener?.("keydown", onKeyDown);
    win?.removeEventListener?.("resize", onResize);
    doc.body?.classList?.remove("is-book-open");
    doc.documentElement?.classList?.remove("is-book-open");
    if (activeShelfTeardowns.get(mount) === teardown) {
      activeShelfTeardowns.delete(mount);
    }
  };

  activeShelfTeardowns.set(mount, teardown);
  return teardown;
}
