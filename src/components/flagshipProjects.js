import { escapeHtml, safeHttpsHref, safeAssetPath } from "../utils/html.js";

export function formatProjectLinks(project = {}) {
  const parts = [];
  const safeRepo = project.visibility === "private" ? null : safeHttpsHref(project.repoUrl);

  if (safeRepo) {
    parts.push(
      `<a class="project-link project-link--repo" href="${escapeHtml(safeRepo)}" target="_blank" rel="noopener noreferrer">Source code</a>`
    );
  } else {
    parts.push(
      `<span class="project-link project-link--private" data-repo-state="private">Private repository</span>`
    );
  }

  const safeLive = safeHttpsHref(project.liveUrl);
  if (safeLive) {
    parts.push(
      `<a class="project-link project-link--live" href="${escapeHtml(safeLive)}" target="_blank" rel="noopener noreferrer">Live app</a>`
    );
  }

  if (project.companionLink) {
    const safeComp = safeHttpsHref(project.companionLink.url);
    if (safeComp) {
      parts.push(
        `<a class="project-link project-link--companion" href="${escapeHtml(safeComp)}" target="_blank" rel="noopener noreferrer">${escapeHtml(project.companionLink.label)}</a>`
      );
    }
  }

  return `<div class="project-plate__links">${parts.join("")}</div>`;
}

export function buildFallbackMarkup(project = {}) {
  const stackItems = Array.isArray(project.stack) ? project.stack.slice(0, 4) : [];
  const stackHtml = stackItems
    .map((item) => `<li class="project-fallback__chip mono">${escapeHtml(item)}</li>`)
    .join("");

  return [
    `<div class="project-fallback" data-img-fallback="active">`,
    `<p class="project-fallback__title">${escapeHtml(project.name || "")}</p>`,
    `<p class="project-fallback__role mono">${escapeHtml(project.roleBadge || "")}</p>`,
    `<p class="project-fallback__caption">${escapeHtml(project.previewCaption || "")}</p>`,
    stackHtml ? `<ul class="project-fallback__stack">${stackHtml}</ul>` : "",
    `</div>`
  ].join("");
}

export function activateImageFallback(mediaEl, project) {
  if (!mediaEl) return;
  mediaEl.setAttribute("data-img-fallback", "active");
  mediaEl.innerHTML = buildFallbackMarkup(project);
}

export function buildAboutMarkup(data = {}) {
  const edu = data.education || {};
  const work = data.workExperience || {};
  const research = data.research || {};

  const coursesHtml = (Array.isArray(work.courses) ? work.courses : [])
    .map((course) => `<li class="about-chip mono">${escapeHtml(course)}</li>`)
    .join("");

  const highlightsHtml = (Array.isArray(work.highlights) ? work.highlights : [])
    .map((line) => `<li>${escapeHtml(line)}</li>`)
    .join("");

  const safeResearchRepo = safeHttpsHref(research.repoUrl);
  const researchRepoBadge = safeResearchRepo
    ? `<a class="research-repo-link mono" href="${escapeHtml(safeResearchRepo)}" target="_blank" rel="noopener noreferrer">View FYDP repo</a>`
    : `<span class="badge badge--private mono" data-repo-state="private">Private FYDP Repo</span>`;

  const datasetsList = Array.isArray(research.datasets) ? research.datasets : [];
  const modelsList = Array.isArray(research.models) ? research.models : [];

  const datasetsHtml = datasetsList
    .map((name) => {
      const highlight = name === "p_stance" ? ' data-highlight="true"' : "";
      return `<li class="research-chip mono"${highlight}>${escapeHtml(name)}</li>`;
    })
    .join("");

  const modelsHtml = modelsList
    .map((name) => `<li class="research-chip mono">${escapeHtml(name)}</li>`)
    .join("");

  return [
    `<div class="section-head">`,
    `<h2 id="about-h">${escapeHtml(data.heading || "")}</h2>`,
    `<p>${escapeHtml(data.summary || "")}</p>`,
    `</div>`,
    `<div class="about-grid">`,
    `<div class="about-col about-col--academic">`,
    `<article class="about-block">`,
    `<h3 class="about-block__title">${escapeHtml(edu.institution || "")}</h3>`,
    `<p class="about-block__lead">${escapeHtml(edu.degree || "")}</p>`,
    `<p class="about-block__sub">${escapeHtml(edu.major || "")}</p>`,
    `<dl class="about-meta mono">`,
    `<div><dt>CGPA</dt><dd>${escapeHtml(edu.cgpa || "")}</dd></div>`,
    `<div><dt>Timeline</dt><dd>${escapeHtml(edu.period || "")}</dd></div>`,
    `</dl>`,
    `<p class="about-prior">${escapeHtml(edu.prior || "")}</p>`,
    `</article>`,
    `<article class="about-block">`,
    `<h3 class="about-block__title">${escapeHtml(work.role || "")}</h3>`,
    `<p class="about-block__lead">${escapeHtml(work.organization || "")}</p>`,
    `<p class="about-block__period mono">${escapeHtml(work.period || "")}</p>`,
    coursesHtml ? `<ul class="about-courses" aria-label="CSE lab courses taught">${coursesHtml}</ul>` : "",
    highlightsHtml ? `<ul class="about-highlights">${highlightsHtml}</ul>` : "",
    `</article>`,
    `</div>`,
    `<aside class="research-sheet" aria-label="Final year research project">`,
    `<div class="research-sheet__head">`,
    `<h3 class="research-sheet__title">${escapeHtml(research.title || "")}</h3>`,
    `<div class="research-status-row">`,
    `<span class="badge badge--neutral mono">${escapeHtml(research.status || "")}</span>`,
    researchRepoBadge,
    `</div>`,
    `</div>`,
    `<dl class="research-meta">`,
    `<div><dt class="mono">Supervisor</dt><dd>${escapeHtml(research.supervisor || "")}</dd></div>`,
    `<div><dt class="mono">Pipeline</dt><dd>${escapeHtml(research.pipeline || "")}</dd></div>`,
    `</dl>`,
    `<p class="research-summary">${escapeHtml(research.summary || "")}</p>`,
    `<div class="research-spec">`,
    `<div class="research-spec__group">`,
    `<h4 class="research-spec__label mono">${datasetsList.length} Audited Benchmarks</h4>`,
    `<ul class="research-chips">${datasetsHtml}</ul>`,
    `</div>`,
    `<div class="research-spec__group">`,
    `<h4 class="research-spec__label mono">${modelsList.length} Frozen Ensemble Models</h4>`,
    `<ul class="research-chips">${modelsHtml}</ul>`,
    `</div>`,
    `</div>`,
    `<p class="research-cert">${escapeHtml(research.certification || "")}</p>`,
    `</aside>`,
    `</div>`
  ].join("");
}

export function buildFlagshipProjectsMarkup(projects = []) {
  const list = Array.isArray(projects) ? projects : [];
  const cardsHtml = list
    .map((project) => {
      const safeImg = safeAssetPath(project.previewImage);
      const stackHtml = (Array.isArray(project.stack) ? project.stack : [])
        .map((tech) => `<li class="project-stack__item mono">${escapeHtml(tech)}</li>`)
        .join("");
      const visAttr = project.visibility === "private" ? "private" : "public";
      const mediaContent = safeImg
        ? `<img class="project-plate__img" src="${escapeHtml(safeImg)}" alt="${escapeHtml(project.previewAlt || "")}" width="1200" height="750" loading="lazy" decoding="async">`
        : buildFallbackMarkup(project);
      const mediaFallbackAttr = safeImg ? "" : ' data-img-fallback="active"';

      return [
        `<article class="project-plate" data-project-id="${escapeHtml(project.id || "")}">`,
        `<figure class="project-plate__frame">`,
        `<div class="project-plate__media" data-project-media="${escapeHtml(project.id || "")}"${mediaFallbackAttr}>`,
        mediaContent,
        `</div>`,
        `<figcaption class="project-plate__caption mono">${escapeHtml(project.previewCaption || "")}</figcaption>`,
        `</figure>`,
        `<div class="project-plate__body">`,
        `<div class="project-plate__head">`,
        `<h3 class="project-plate__title">${escapeHtml(project.name || "")}</h3>`,
        `<span class="project-plate__role mono" data-visibility="${visAttr}">${escapeHtml(project.roleBadge || "")}</span>`,
        `</div>`,
        `<p class="project-plate__tagline">${escapeHtml(project.tagline || "")}</p>`,
        `<p class="project-plate__desc">${escapeHtml(project.description || "")}</p>`,
        stackHtml ? `<ul class="project-stack" aria-label="Tech stack">${stackHtml}</ul>` : "",
        formatProjectLinks(project),
        `</div>`,
        `</article>`
      ].join("");
    })
    .join("");

  return [
    `<div class="section-head">`,
    `<h2 id="projects-h">Flagship shipped systems</h2>`,
    `<p>Six real systems shown with actual UI captures and studio exhibition plates across web, desktop, mobile, and compiler tooling.</p>`,
    `</div>`,
    `<div class="projects-grid">${cardsHtml}</div>`
  ].join("");
}

export function renderAbout(mountId, aboutData) {
  const mount = document.getElementById(mountId);
  if (!mount) {
    throw new Error(`[flagshipProjects] Missing mount element #${mountId}`);
  }
  mount.innerHTML = buildAboutMarkup(aboutData);
}

export function renderFlagshipProjects(mountId, projects, { doc = document } = {}) {
  const mount = doc.getElementById(mountId);
  if (!mount) {
    throw new Error(`[flagshipProjects] Missing mount element #${mountId}`);
  }
  const list = Array.isArray(projects) ? projects : [];
  mount.innerHTML = buildFlagshipProjectsMarkup(list);

  const mediaById = new Map();
  for (const el of mount.querySelectorAll?.("[data-project-media]") || []) {
    mediaById.set(el.getAttribute("data-project-media"), el);
  }

  const cleanups = [];
  for (const project of list) {
    const mediaEl = mediaById.get(String(project.id ?? ""));
    const imgEl = mediaEl?.querySelector(".project-plate__img");
    if (!mediaEl || !imgEl) continue;

    const handleImageError = () => {
      activateImageFallback(mediaEl, project);
    };

    if (imgEl.complete && imgEl.naturalWidth === 0) {
      handleImageError();
      continue;
    }

    imgEl.addEventListener("error", handleImageError, { once: true });
    cleanups.push(() => imgEl.removeEventListener("error", handleImageError));
  }

  return () => {
    for (const cleanup of cleanups) {
      cleanup();
    }
  };
}
