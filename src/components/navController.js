import { escapeHtml, safeHref, safeHttpsHref, safeCvHref } from "../utils/html.js";
import { navLinks, heroData, contactData } from "../data/portfolioData.js";

const DRAWER_ID = "press-nav-drawer";
const activeNavTeardowns = new WeakMap();

export function buildNavDrawerMarkup(
  links = navLinks,
  {
    githubUrl = contactData.githubUrl,
    cvUrl = heroData.primaryCta.href,
    cvLabel = heroData.primaryCta.label
  } = {}
) {
  const safeList = Array.isArray(links) ? links : [];
  const safeLinks = safeList
    .map((item) => {
      const href = safeHref(item?.href);
      if (!href) return "";
      return `<a class="press-nav__drawer-link" href="${escapeHtml(href)}">${escapeHtml(item.label)}</a>`;
    })
    .filter(Boolean)
    .join("");

  const safeGithub = safeHttpsHref(githubUrl);
  const safeCv = safeCvHref(cvUrl);
  const actionParts = [];

  if (safeGithub) {
    actionParts.push(
      `<a class="btn btn--secondary press-nav__drawer-btn" href="${escapeHtml(safeGithub)}" target="_blank" rel="noopener noreferrer">GitHub</a>`
    );
  }
  if (safeCv) {
    actionParts.push(
      `<a class="btn btn--primary press-nav__drawer-btn" href="${escapeHtml(safeCv)}" target="_blank" rel="noopener noreferrer">${escapeHtml(cvLabel)}</a>`
    );
  }

  return [
    `<nav class="press-nav__drawer-links" aria-label="Mobile navigation">${safeLinks}</nav>`,
    actionParts.length > 0 ? `<div class="press-nav__drawer-actions">${actionParts.join("")}</div>` : ""
  ].join("");
}

export function initNav({ root = document, win = window, links = navLinks } = {}) {
  const header = root.querySelector?.(".press-nav");
  const toggle = root.querySelector?.(".press-nav__toggle");
  if (!header || !toggle) {
    return () => {};
  }

  const previousTeardown = activeNavTeardowns.get(header);
  if (previousTeardown) {
    previousTeardown();
  }

  const existing = root.querySelector?.(`#${DRAWER_ID}`);
  if (existing) {
    existing.remove();
  }

  const drawer = root.createElement("div");
  drawer.id = DRAWER_ID;
  drawer.className = "press-nav__drawer";
  drawer.hidden = true;
  drawer.setAttribute("data-open", "false");
  drawer.innerHTML = buildNavDrawerMarkup(links);
  header.appendChild(drawer);

  toggle.setAttribute("aria-controls", DRAWER_ID);

  let isOpen = false;
  let tornDown = false;

  const setOpen = (nextOpen, { restoreFocus = false } = {}) => {
    isOpen = Boolean(nextOpen);
    drawer.hidden = !isOpen;
    drawer.setAttribute("data-open", isOpen ? "true" : "false");
    toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    toggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    if (!isOpen && restoreFocus) {
      toggle.focus?.();
    }
  };

  setOpen(false);

  const onToggleClick = () => {
    setOpen(!isOpen);
  };

  const onKeyDown = (event) => {
    if (isOpen && event?.key === "Escape") {
      setOpen(false, { restoreFocus: true });
    }
  };

  const onDrawerClick = (event) => {
    const target = event?.target;
    if (target?.closest?.("a")) {
      setOpen(false);
    }
  };

  const onDocumentClick = (event) => {
    if (!isOpen) return;
    const target = event?.target;
    if (target && !header.contains?.(target)) {
      setOpen(false);
    }
  };

  const onResize = () => {
    if (isOpen && win.innerWidth >= 768) {
      setOpen(false);
    }
  };

  toggle.addEventListener("click", onToggleClick);
  root.addEventListener?.("keydown", onKeyDown);
  root.addEventListener?.("click", onDocumentClick);
  drawer.addEventListener("click", onDrawerClick);
  win?.addEventListener?.("resize", onResize);

  const teardown = () => {
    if (tornDown) return;
    tornDown = true;
    toggle.removeEventListener("click", onToggleClick);
    root.removeEventListener?.("keydown", onKeyDown);
    root.removeEventListener?.("click", onDocumentClick);
    drawer.removeEventListener("click", onDrawerClick);
    win?.removeEventListener?.("resize", onResize);
    drawer.remove();
    if (activeNavTeardowns.get(header) === teardown) {
      activeNavTeardowns.delete(header);
    }
  };

  activeNavTeardowns.set(header, teardown);
  return teardown;
}
