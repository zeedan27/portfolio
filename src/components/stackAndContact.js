import { escapeHtml, safeHref } from "../utils/html.js";

const STRICT_EMAIL_RE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/;
const stackCleanups = new WeakMap();

function sanitizeEmail(raw) {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (!trimmed || !STRICT_EMAIL_RE.test(trimmed)) return null;
  const href = safeHref(`mailto:${trimmed}`);
  if (!href) return null;
  return { display: trimmed, href };
}

function safeIconPath(url) {
  if (typeof url !== "string") return null;
  const trimmed = url.trim();
  if (!trimmed.startsWith("/")) return null;
  return safeHref(trimmed);
}

function safeHttpsHref(url) {
  const checked = safeHref(url);
  if (!checked) return null;
  try {
    return new URL(checked).protocol === "https:" ? checked : null;
  } catch {
    return null;
  }
}

function safeCvHref(url) {
  if (typeof url !== "string") return null;
  const trimmed = url.trim();
  if (trimmed.startsWith("/")) return safeHref(trimmed);
  return safeHttpsHref(trimmed);
}

export function buildStackMarkup(skills = [], repos = []) {
  const skillList = Array.isArray(skills) ? skills.filter((item) => item && typeof item === "object") : [];
  const repoList = Array.isArray(repos) ? repos.filter((item) => item && typeof item === "object") : [];

  const rowsHtml = skillList
    .map((row) => {
      const icons = Array.isArray(row.icons) ? row.icons.filter((ic) => ic && typeof ic === "object") : [];
      const iconsHtml = icons
        .map((item) => {
          const iconSrc = safeIconPath(item.icon);
          const imgHtml = iconSrc
            ? `<img src="${escapeHtml(iconSrc)}" alt="" width="15" height="15" loading="lazy" decoding="async">`
            : "";
          return `<span class="stack-icon-pill mono">${imgHtml}<span>${escapeHtml(item.name || "")}</span></span>`;
        })
        .join("");

      return [
        `<div class="stack-row">`,
        `<h3 class="stack-row__cat">${escapeHtml(row.category || "")}</h3>`,
        `<p class="stack-row__items">${escapeHtml(row.items || "")}</p>`,
        `<div class="stack-row__icons">${iconsHtml}</div>`,
        `</div>`
      ].join("");
    })
    .join("");

  const archiveHtml = repoList
    .map((repo) => {
      const name = String(repo.name || "").trim();
      const repoUrl = safeHttpsHref(repo.url);
      const linkLabel = name ? `View ${escapeHtml(name)} on GitHub` : "View repository on GitHub";
      const linkHtml = repoUrl
        ? `<a class="archive-card__link" href="${escapeHtml(repoUrl)}" target="_blank" rel="noopener noreferrer">${linkLabel}</a>`
        : "";

      return [
        `<article class="archive-card">`,
        `<div class="archive-card__head">`,
        `<h4 class="archive-card__name">${escapeHtml(name)}</h4>`,
        `<span class="archive-card__tag mono">${escapeHtml(repo.tag || "")}</span>`,
        `</div>`,
        `<p class="archive-card__summary">${escapeHtml(repo.summary || "")}</p>`,
        linkHtml,
        `</article>`
      ].join("");
    })
    .join("");

  return [
    `<div class="section-head">`,
    `<h2 id="stack-h">Capabilities and curated public archive</h2>`,
    `<p>Core languages, systems tooling, full-stack frameworks, AI evaluation workflows, and public repositories worth inspecting.</p>`,
    `</div>`,
    `<div class="stack-rows">${rowsHtml}</div>`,
    `<div class="archive-head">`,
    `<h3>Curated public archive</h3>`,
    `<p>Selected public @zeedan27 repositories complementing the six flagship systems above.</p>`,
    `</div>`,
    `<div class="archive-grid">${archiveHtml}</div>`
  ].join("");
}

export function renderStack(mountId, skills, repos, { doc = document } = {}) {
  const mount = doc.getElementById(mountId);
  if (!mount) {
    throw new Error(`[stackAndContact] Missing mount element #${mountId}`);
  }

  const prevCleanup = stackCleanups.get(mount);
  if (typeof prevCleanup === "function") {
    prevCleanup();
  }

  mount.innerHTML = buildStackMarkup(skills, repos);

  const cleanups = [];
  for (const imgEl of mount.querySelectorAll?.(".stack-icon-pill img") || []) {
    const failedSrc = imgEl.getAttribute?.("src") || "";
    const handleIconError = () => {
      console.warn(`[stackAndContact] Removed failed capability icon: ${failedSrc}`);
      imgEl.remove();
    };

    if (imgEl.complete && imgEl.naturalWidth === 0) {
      handleIconError();
      continue;
    }

    imgEl.addEventListener("error", handleIconError, { once: true });
    cleanups.push(() => imgEl.removeEventListener("error", handleIconError));
  }

  const teardown = () => {
    for (const cleanup of cleanups) {
      cleanup();
    }
    if (stackCleanups.get(mount) === teardown) {
      stackCleanups.delete(mount);
    }
  };
  stackCleanups.set(mount, teardown);
  return teardown;
}

export function buildClosingMarkup(contact = {}) {
  const safeContact = contact && typeof contact === "object" ? contact : {};
  const safeCv = safeCvHref(safeContact.cvPdfUrl);
  const emailInfo = sanitizeEmail(safeContact.email);
  const safeGithub = safeHttpsHref(safeContact.githubUrl);
  const safeLinkedin = safeHttpsHref(safeContact.linkedinUrl);

  const actionParts = [];
  if (safeCv) {
    actionParts.push(
      `<a class="btn btn--primary" href="${escapeHtml(safeCv)}" target="_blank" rel="noopener noreferrer">Download CV</a>`
    );
  }
  if (emailInfo) {
    actionParts.push(
      `<a class="btn btn--secondary" href="${escapeHtml(emailInfo.href)}">${escapeHtml(emailInfo.display)}</a>`
    );
  }

  const profileParts = [];
  if (safeGithub) {
    profileParts.push(
      `<a href="${escapeHtml(safeGithub)}" target="_blank" rel="noopener noreferrer">GitHub (@zeedan27)</a>`
    );
  }
  if (safeLinkedin) {
    profileParts.push(
      `<a href="${escapeHtml(safeLinkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>`
    );
  }
  if (emailInfo) {
    profileParts.push(`<a href="${escapeHtml(emailInfo.href)}">Direct Email</a>`);
  }
  if (safeCv) {
    profileParts.push(
      `<a href="${escapeHtml(safeCv)}" target="_blank" rel="noopener noreferrer">Resume PDF</a>`
    );
  }

  const locationDisplay = escapeHtml(safeContact.location || "");
  const emailDisplay = emailInfo ? escapeHtml(emailInfo.display) : "";
  const phoneDisplay = escapeHtml(safeContact.phone || "");
  const metaRows = [
    locationDisplay ? `<div><dt class="mono">Location</dt><dd>${locationDisplay}</dd></div>` : "",
    emailDisplay ? `<div><dt class="mono">Email</dt><dd class="mono">${emailDisplay}</dd></div>` : "",
    phoneDisplay ? `<div><dt class="mono">Phone</dt><dd class="mono">${phoneDisplay}</dd></div>` : ""
  ].filter(Boolean);

  return [
    `<div class="contact-shell">`,
    `<div class="contact-copy">`,
    `<h2 id="contact-h">${escapeHtml(safeContact.heading || "")}</h2>`,
    `<p>${escapeHtml(safeContact.lead || "")}</p>`,
    actionParts.length > 0 ? `<div class="contact-actions">${actionParts.join("")}</div>` : "",
    `</div>`,
    metaRows.length > 0 ? `<dl class="contact-meta">${metaRows.join("")}</dl>` : "",
    `</div>`,
    profileParts.length > 0
      ? `<nav class="contact-links mono" aria-label="Profile links">${profileParts.join("")}</nav>`
      : ""
  ].join("");
}

export function renderClosing(mountId, contact, { doc = document } = {}) {
  const mount = doc.getElementById(mountId);
  if (!mount) {
    throw new Error(`[stackAndContact] Missing mount element #${mountId}`);
  }
  mount.innerHTML = buildClosingMarkup(contact);
}
