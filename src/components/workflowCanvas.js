import { escapeHtml, safeHttpsHref, safeAssetPath } from "../utils/html.js";

const NODE_W = 176;
const NODE_H = 76;
const COL_GAP = 68;
const ROW_GAP = 44;
const PAD_X = 28;
const PAD_Y = 36;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const activeWorkflowTeardowns = new WeakMap();

const VALID_KINDS = new Set(["trigger", "ai", "tool", "memory", "data", "action"]);

const KIND_LABELS = {
  trigger: "Trigger",
  ai: "AI Model",
  tool: "Tool",
  memory: "Gate / Memory",
  data: "Data",
  action: "Action"
};

const PAUSE_ICON_SVG =
  '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="3.5" y="2.5" width="3" height="11" rx="0.8" fill="currentColor"/><rect x="9.5" y="2.5" width="3" height="11" rx="0.8" fill="currentColor"/></svg>';

const PLAY_ICON_SVG =
  '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><polygon points="4,2.5 13,8 4,13.5" fill="currentColor"/></svg>';

function roundCoord(value) {
  return Math.round(value * 10) / 10;
}

function cubicMidpoint(x0, y0, cx1, cy1, cx2, cy2, x3, y3) {
  return {
    x: roundCoord((x0 + 3 * cx1 + 3 * cx2 + x3) / 8),
    y: roundCoord((y0 + 3 * cy1 + 3 * cy2 + y3) / 8)
  };
}

/**
 * Computes collision-free coordinates and cubic-bezier edge paths for an n8n workflow blueprint.
 */
export function computeWorkflowLayout(blueprint) {
  const seenIds = new Set();
  const rawNodes = [];
  if (Array.isArray(blueprint?.nodes)) {
    for (const node of blueprint.nodes) {
      if (!node || typeof node !== "object" || typeof node.id !== "string" || node.id.length === 0) {
        continue;
      }
      if (seenIds.has(node.id)) continue;
      seenIds.add(node.id);
      rawNodes.push(node);
    }
  }

  if (rawNodes.length === 0) {
    return { width: 0, height: 0, nodes: [], edges: [] };
  }

  let minCol = Infinity;
  let minRow = Infinity;
  for (const node of rawNodes) {
    const col = Number.isFinite(Number(node.col)) ? Math.floor(Number(node.col)) : 0;
    const row = Number.isFinite(Number(node.row)) ? Math.floor(Number(node.row)) : 0;
    if (col < minCol) minCol = col;
    if (row < minRow) minRow = row;
  }

  const occupied = new Set();
  const normalized = rawNodes.map((node) => {
    const col = (Number.isFinite(Number(node.col)) ? Math.floor(Number(node.col)) : 0) - minCol;
    let row = (Number.isFinite(Number(node.row)) ? Math.floor(Number(node.row)) : 0) - minRow;
    while (occupied.has(`${col}:${row}`)) {
      row += 1;
    }
    occupied.add(`${col}:${row}`);
    return { node, col, row };
  });

  let maxCol = 0;
  let maxRow = 0;
  for (const entry of normalized) {
    if (entry.col > maxCol) maxCol = entry.col;
    if (entry.row > maxRow) maxRow = entry.row;
  }

  const rawEdges = Array.isArray(blueprint?.edges) ? blueprint.edges : [];
  const hasRightEdgeSelfLoop = rawEdges.some((edge) => {
    if (!edge || typeof edge !== "object" || edge.from !== edge.to) return false;
    const match = normalized.find((entry) => entry.node.id === edge.from);
    return match && match.col === maxCol;
  });
  const selfLoopExtraRight = hasRightEdgeSelfLoop ? 88 : 0;

  const colSpan = maxCol + 1;
  const rowSpan = maxRow + 1;
  const width = PAD_X * 2 + colSpan * NODE_W + Math.max(0, colSpan - 1) * COL_GAP + selfLoopExtraRight;
  const height = PAD_Y * 2 + rowSpan * NODE_H + Math.max(0, rowSpan - 1) * ROW_GAP;

  const nodes = normalized.map(({ node, col, row }) => {
    const x = PAD_X + col * (NODE_W + COL_GAP);
    const y = PAD_Y + row * (NODE_H + ROW_GAP);
    const kind = VALID_KINDS.has(node.kind) ? node.kind : "action";
    return {
      ...node,
      kind,
      gridCol: col,
      gridRow: row,
      x,
      y,
      width: NODE_W,
      height: NODE_H,
      cx: roundCoord(x + NODE_W / 2),
      cy: roundCoord(y + NODE_H / 2)
    };
  });

  const nodeById = new Map(nodes.map((n) => [n.id, n]));
  const edges = [];

  for (const edge of rawEdges) {
    if (!edge || typeof edge !== "object") continue;
    const from = nodeById.get(edge.from);
    const to = nodeById.get(edge.to);
    if (!from || !to) continue;

    let x0;
    let y0;
    let cx1;
    let cy1;
    let cx2;
    let cy2;
    let x3;
    let y3;

    if (from.id === to.id) {
      // Self-loop arcs visibly outside the right edge of the node card
      x0 = from.x + from.width;
      y0 = from.y + 18;
      x3 = from.x + from.width;
      y3 = from.y + from.height - 18;
      cx1 = x0 + 54;
      cy1 = y0 - 18;
      cx2 = x3 + 54;
      cy2 = y3 + 18;
    } else if (from.gridCol === to.gridCol) {
      // Same-column vertical edge
      const goingDown = to.gridRow >= from.gridRow;
      x0 = from.cx;
      x3 = to.cx;
      if (goingDown) {
        y0 = from.y + from.height;
        y3 = to.y;
      } else {
        y0 = from.y;
        y3 = to.y + to.height;
      }
      const midY = roundCoord((y0 + y3) / 2);
      cx1 = x0;
      cy1 = midY;
      cx2 = x3;
      cy2 = midY;
    } else if (to.gridCol < from.gridCol) {
      // Right-to-left edge (e.g., tool schema feeding back into AI agent)
      x0 = from.x;
      y0 = from.cy;
      x3 = to.x + to.width;
      y3 = to.cy;
      const dx = roundCoord(Math.max(38, Math.abs(x3 - x0) * 0.45));
      cx1 = roundCoord(x0 - dx);
      cy1 = y0;
      cx2 = roundCoord(x3 + dx);
      cy2 = y3;
    } else {
      // Standard left-to-right flow edge
      x0 = from.x + from.width;
      y0 = from.cy;
      x3 = to.x;
      y3 = to.cy;
      const dx = roundCoord(Math.max(42, Math.abs(x3 - x0) * 0.45));
      cx1 = roundCoord(x0 + dx);
      cy1 = y0;
      cx2 = roundCoord(x3 - dx);
      cy2 = y3;
    }

    const mid = cubicMidpoint(x0, y0, cx1, cy1, cx2, cy2, x3, y3);
    const d = `M ${roundCoord(x0)} ${roundCoord(y0)} C ${roundCoord(cx1)} ${roundCoord(cy1)}, ${roundCoord(cx2)} ${roundCoord(cy2)}, ${roundCoord(x3)} ${roundCoord(y3)}`;

    edges.push({
      from: from.id,
      to: to.id,
      branchLabel: typeof edge.branchLabel === "string" ? edge.branchLabel : "",
      d,
      labelX: mid.x,
      labelY: mid.y
    });
  }

  return { width, height, nodes, edges };
}

function renderNodeIcon(iconPath, label) {
  const safeIcon = safeAssetPath(iconPath);
  if (!safeIcon) {
    const initial = String(label || "N").trim().charAt(0).toUpperCase() || "N";
    return `<span class="wf-node__icon wf-node__icon--fallback mono" aria-hidden="true">${escapeHtml(initial)}</span>`;
  }
  return `<span class="wf-node__icon" aria-hidden="true"><img src="${escapeHtml(safeIcon)}" alt="" width="20" height="20"></span>`;
}

export function buildWorkflowInspectorMarkup(node) {
  if (!node || typeof node !== "object") {
    return `<p class="wf-inspector__empty">Select or focus any node on the canvas to inspect its role inside the workflow.</p>`;
  }

  const kind = VALID_KINDS.has(node.kind) ? node.kind : "action";
  const kindLabel = KIND_LABELS[kind] || "Action";
  const subText = node.sub ? ` · ${node.sub}` : "";

  return [
    `<div class="wf-inspector__head">`,
    renderNodeIcon(node.icon, node.label),
    `<div class="wf-inspector__meta">`,
    `<p class="wf-inspector__title">${escapeHtml(node.label || "")}</p>`,
    `<p class="wf-inspector__sub mono">${escapeHtml(kindLabel)}${escapeHtml(subText)}</p>`,
    `</div>`,
    `<span class="wf-inspector__kind mono" data-node-kind="${escapeHtml(kind)}">${escapeHtml(kindLabel)}</span>`,
    `</div>`,
    `<p class="wf-inspector__note">${escapeHtml(node.inspectorNote || "")}</p>`
  ].join("");
}

export function buildWorkflowJsonUrl(repoUrl, workflowPath) {
  const safeRepo = safeHttpsHref(repoUrl);
  if (!safeRepo || typeof workflowPath !== "string" || !workflowPath.trim()) return null;

  let parsedRepo;
  try {
    parsedRepo = new URL(safeRepo);
  } catch {
    return null;
  }
  if (parsedRepo.protocol !== "https:" || parsedRepo.search || parsedRepo.hash) return null;

  const trimmedPath = workflowPath.trim().replace(/^\/+/, "");
  if (!trimmedPath || trimmedPath.includes("?") || trimmedPath.includes("#") || trimmedPath.includes("\\")) {
    return null;
  }
  if (/[\u0000-\u001F\u007F]/.test(trimmedPath)) return null;

  const segments = trimmedPath.split("/");
  const encodedSegments = [];
  for (const seg of segments) {
    if (!seg) return null;
    let decoded = seg;
    try {
      decoded = decodeURIComponent(seg);
    } catch {
      return null;
    }
    if (decoded === "." || decoded === ".." || decoded.includes("/") || decoded.includes("\\")) {
      return null;
    }
    encodedSegments.push(encodeURIComponent(decoded));
  }

  const base = `${parsedRepo.origin}${parsedRepo.pathname.replace(/\/+$/, "")}`;
  return safeHttpsHref(`${base}/blob/main/${encodedSegments.join("/")}`);
}

function renderEdgesSvg(layout) {
  const basePaths = layout.edges
    .map((edge) => `<path class="wf-wire" d="${edge.d}"/>`)
    .join("");
  const pulsePaths = layout.edges
    .map((edge) => `<path class="wf-wire__pulse" d="${edge.d}"/>`)
    .join("");

  return [
    `<svg class="wf-wires" width="${layout.width}" height="${layout.height}" viewBox="0 0 ${layout.width} ${layout.height}" fill="none" aria-hidden="true">`,
    basePaths,
    pulsePaths,
    `</svg>`
  ].join("");
}

function renderEdgeLabelsSvg(layout) {
  const labelGroups = layout.edges
    .filter((edge) => edge.branchLabel.length > 0)
    .map((edge) => {
      const approxW = Math.max(46, Math.round(edge.branchLabel.length * 6.8 + 16));
      const rectX = roundCoord(edge.labelX - approxW / 2);
      const rectY = roundCoord(edge.labelY - 11);
      return [
        `<g class="wf-edge-label">`,
        `<rect x="${rectX}" y="${rectY}" width="${approxW}" height="22" rx="11"/>`,
        `<text x="${edge.labelX}" y="${roundCoord(edge.labelY + 4)}" text-anchor="middle">${escapeHtml(edge.branchLabel)}</text>`,
        `</g>`
      ].join("");
    })
    .join("");

  if (!labelGroups) return "";
  return [
    `<svg class="wf-wire-labels" width="${layout.width}" height="${layout.height}" viewBox="0 0 ${layout.width} ${layout.height}" fill="none" aria-hidden="true">`,
    labelGroups,
    `</svg>`
  ].join("");
}

function renderPreviewFallback(workflow) {
  return [
    `<div class="wf-preview-fallback" data-img-fallback="active">`,
    `<p class="wf-preview-fallback__title">${escapeHtml(workflow.name || "")}</p>`,
    `<p class="wf-preview-fallback__sub mono">Screenshot unavailable. Switch back to schematic canvas.</p>`,
    `</div>`
  ].join("");
}

export function buildWorkflowCanvasMarkup(
  sectionData,
  {
    activeIndex = 0,
    selectedNodeId = null,
    pulsePaused = false,
    reducedMotion = false,
    viewMode = "canvas"
  } = {}
) {
  const items = Array.isArray(sectionData?.items)
    ? sectionData.items.filter((item) => item && typeof item === "object")
    : [];
  const safeRepoUrl = safeHttpsHref(sectionData?.repoUrl);
  const clampedIdx = items.length > 0 ? Math.max(0, Math.min(items.length - 1, activeIndex)) : 0;
  const activeWf = items[clampedIdx] || null;

  const repoLinkHtml = safeRepoUrl
    ? ` <a class="wf-head-link" href="${escapeHtml(safeRepoUrl)}" target="_blank" rel="noopener noreferrer">github.com/zeedan27/n8n-automations</a>`
    : "";

  const headerHtml = [
    `<div class="section-head">`,
    `<h2 id="workflows-h">Interactive n8n workflow canvas</h2>`,
    `<p>Four sanitized node blueprints from${repoLinkHtml}. Switch tabs, click or focus any node to inspect its job, and pause the data pulse anytime.</p>`,
    `</div>`
  ].join("");

  if (!activeWf) {
    return `${headerHtml}<p class="wf-empty">No workflow blueprints are configured.</p>`;
  }

  const tabsHtml = items
    .map((wf, idx) => {
      const isActive = idx === clampedIdx;
      return [
        `<button type="button" role="tab" class="wf-tab" id="wf-tab-${escapeHtml(wf.id || idx)}" data-wf-tab="${escapeHtml(wf.id || idx)}" data-wf-index="${idx}" aria-selected="${isActive ? "true" : "false"}" aria-controls="wf-panel-${escapeHtml(wf.id || idx)}" tabindex="${isActive ? "0" : "-1"}">`,
        `<span class="wf-tab__name">${escapeHtml(wf.name || "")}</span>`,
        `<span class="wf-tab__tag mono">${escapeHtml(wf.tag || "")}</span>`,
        `</button>`
      ].join("");
    })
    .join("");

  const layout = computeWorkflowLayout(activeWf);
  const effectiveSelected =
    layout.nodes.find((n) => n.id === selectedNodeId) || layout.nodes[0] || null;
  const jsonUrl = buildWorkflowJsonUrl(sectionData?.repoUrl, activeWf.workflowPath);
  const safePreview = safeAssetPath(activeWf.previewImage);
  const effectiveViewMode = safePreview && viewMode === "preview" ? "preview" : "canvas";
  const effectivePaused = Boolean(reducedMotion || pulsePaused);

  const pulseLabel = reducedMotion
    ? "Pulse off (reduced motion)"
    : effectivePaused
      ? "Resume pulse"
      : "Pause pulse";
  const pulseIcon = effectivePaused ? PLAY_ICON_SVG : PAUSE_ICON_SVG;
  const pulseDisabled = reducedMotion || effectiveViewMode === "preview" ? "disabled" : "";

  const jsonLinkHtml = jsonUrl
    ? `<a class="wf-action-link mono" href="${escapeHtml(jsonUrl)}" target="_blank" rel="noopener noreferrer">View sanitized JSON</a>`
    : "";

  const viewToggleHtml = safePreview
    ? `<button type="button" class="wf-btn" data-wf-view-toggle="true" aria-pressed="${effectiveViewMode === "preview" ? "true" : "false"}">${effectiveViewMode === "preview" ? "View schematic" : "View screenshot"}</button>`
    : "";

  const nodesHtml = layout.nodes
    .map((node) => {
      const isSelected = effectiveSelected && node.id === effectiveSelected.id;
      const kindLabel = KIND_LABELS[node.kind] || "Action";
      return [
        `<button type="button" class="wf-node" data-node-id="${escapeHtml(node.id)}" data-node-kind="${escapeHtml(node.kind)}" aria-pressed="${isSelected ? "true" : "false"}" style="left:${node.x}px;top:${node.y}px;">`,
        renderNodeIcon(node.icon, node.label),
        `<span class="wf-node__body">`,
        `<span class="wf-node__label">${escapeHtml(node.label || "")}</span>`,
        `<span class="wf-node__sub mono">${escapeHtml(node.sub || kindLabel)}</span>`,
        `</span>`,
        `</button>`
      ].join("");
    })
    .join("");

  const stageContent =
    effectiveViewMode === "preview" && safePreview
      ? `<div class="wf-preview-wrap" data-wf-preview-wrap="true"><img class="wf-preview__img" src="${escapeHtml(safePreview)}" alt="${escapeHtml(activeWf.name || "")} n8n workflow editor screenshot" loading="lazy"></div>`
      : [
          `<div class="wf-canvas-shell">`,
          `<p class="wf-scroll-hint" aria-hidden="true">Scroll right to inspect all ${layout.nodes.length} nodes →</p>`,
          `<div class="wf-canvas-viewport" data-wf-canvas-wrap="true" data-pulse-paused="${effectivePaused ? "true" : "false"}">`,
          `<div class="wf-stage" style="width:${layout.width}px;height:${layout.height}px;">`,
          renderEdgesSvg(layout),
          nodesHtml,
          renderEdgeLabelsSvg(layout),
          `</div>`,
          `</div>`,
          `</div>`
        ].join("");

  return [
    headerHtml,
    `<div class="wf-tablist" role="tablist" aria-label="Sanitized n8n workflows">${tabsHtml}</div>`,
    `<div class="wf-panel" role="tabpanel" id="wf-panel-${escapeHtml(activeWf.id || clampedIdx)}" aria-labelledby="wf-tab-${escapeHtml(activeWf.id || clampedIdx)}">`,
    `<div class="wf-panel__head">`,
    `<div class="wf-panel__intro">`,
    `<h3 class="wf-panel__title">${escapeHtml(activeWf.name || "")}</h3>`,
    `<p class="wf-panel__meta mono">${escapeHtml(activeWf.category || "")} · ${escapeHtml(activeWf.tag || "")} · ${layout.nodes.length} nodes</p>`,
    `<p class="wf-panel__summary">${escapeHtml(activeWf.summary || "")}</p>`,
    `</div>`,
    `<div class="wf-panel__actions">`,
    jsonLinkHtml,
    viewToggleHtml,
    `<button type="button" class="wf-btn" data-wf-pulse-toggle="true" aria-pressed="${effectivePaused ? "true" : "false"}" ${pulseDisabled}>${pulseIcon}<span>${pulseLabel}</span></button>`,
    `</div>`,
    `</div>`,
    stageContent,
    `<div class="wf-inspector" data-wf-inspector="true" aria-live="polite">${buildWorkflowInspectorMarkup(effectiveSelected)}</div>`,
    `</div>`
  ].join("");
}

export function renderWorkflowCanvas(
  mountId = "workflows-mount",
  sectionData,
  { doc = document, win = window } = {}
) {
  const mount = doc?.getElementById?.(mountId);
  if (!mount) {
    throw new Error(`[workflowCanvas] Missing mount element #${mountId}`);
  }

  const existing = activeWorkflowTeardowns.get(mount);
  if (existing) existing();

  const items = Array.isArray(sectionData?.items)
    ? sectionData.items.filter((item) => item && typeof item === "object")
    : [];
  const mediaQuery = win?.matchMedia ? win.matchMedia(REDUCED_MOTION_QUERY) : null;

  let reducedMotion = Boolean(mediaQuery?.matches);
  let activeIndex = 0;
  let pulsePaused = reducedMotion;
  let viewMode = "canvas";
  let selectedNodeId = items[0]?.nodes?.[0]?.id || null;
  let currentPreviewImg = null;
  let currentPreviewHandler = null;

  function detachPreviewError() {
    if (currentPreviewImg && currentPreviewHandler) {
      currentPreviewImg.removeEventListener?.("error", currentPreviewHandler);
    }
    currentPreviewImg = null;
    currentPreviewHandler = null;
  }

  function wirePreviewFallback() {
    detachPreviewError();
    const img = mount.querySelector?.(".wf-preview__img");
    if (!img) return;
    const activeWf = items[activeIndex];
    const showFallback = () => {
      const wrap = mount.querySelector?.("[data-wf-preview-wrap]");
      if (wrap && activeWf) {
        wrap.innerHTML = renderPreviewFallback(activeWf);
      }
    };
    if (img.complete && img.naturalWidth === 0) {
      showFallback();
      return;
    }
    currentPreviewImg = img;
    currentPreviewHandler = showFallback;
    img.addEventListener?.("error", showFallback);
  }

  function captureFocusDescriptor() {
    const activeEl = doc?.activeElement;
    if (!activeEl || typeof mount.contains !== "function" || !mount.contains(activeEl)) return null;
    const nodeId = activeEl.getAttribute?.("data-node-id");
    if (nodeId) return { type: "node", value: nodeId };
    if (activeEl.getAttribute?.("data-wf-pulse-toggle") === "true") return { type: "pulse" };
    if (activeEl.getAttribute?.("data-wf-view-toggle") === "true") return { type: "view" };
    const tabIdx = activeEl.getAttribute?.("data-wf-index");
    if (tabIdx !== null && tabIdx !== undefined && tabIdx !== "") {
      return { type: "tab", value: Number(tabIdx) };
    }
    return null;
  }

  function restoreFocus(desc) {
    if (!desc) return;
    if (desc.type === "tab") {
      const tabs = mount.querySelectorAll?.('[role="tab"]');
      const targetTab = tabs?.[desc.value];
      if (targetTab && typeof targetTab.focus === "function") targetTab.focus();
      return;
    }
    if (desc.type === "node") {
      for (const btn of mount.querySelectorAll?.("[data-node-id]") || []) {
        if (btn.getAttribute?.("data-node-id") === desc.value) {
          if (typeof btn.focus === "function") btn.focus();
          return;
        }
      }
      return;
    }
    const sel = desc.type === "pulse" ? "[data-wf-pulse-toggle]" : "[data-wf-view-toggle]";
    const target = mount.querySelector?.(sel);
    if (target && !target.disabled && typeof target.focus === "function") {
      target.focus();
      return;
    }
    const tabs = mount.querySelectorAll?.('[role="tab"]');
    const fallbackTab = tabs?.[activeIndex];
    if (fallbackTab && typeof fallbackTab.focus === "function") fallbackTab.focus();
  }

  function renderFull({ focusDescriptor = null } = {}) {
    mount.innerHTML = buildWorkflowCanvasMarkup(sectionData, {
      activeIndex,
      selectedNodeId,
      pulsePaused,
      reducedMotion,
      viewMode
    });
    wirePreviewFallback();
    restoreFocus(focusDescriptor);
  }

  function selectNodeInPlace(nodeId) {
    const activeWf = items[activeIndex];
    if (!activeWf || !nodeId || selectedNodeId === nodeId) return;
    const node = (activeWf.nodes || []).find((n) => n && n.id === nodeId);
    if (!node) return;
    selectedNodeId = node.id;

    const inspector = mount.querySelector?.("[data-wf-inspector]");
    if (inspector) {
      inspector.innerHTML = buildWorkflowInspectorMarkup(node);
    }
    for (const btn of mount.querySelectorAll?.("[data-node-id]") || []) {
      const isSelected = btn.getAttribute?.("data-node-id") === node.id;
      btn.setAttribute?.("aria-pressed", isSelected ? "true" : "false");
    }
  }

  function switchTab(nextIndex, { focusTab = false } = {}) {
    if (items.length === 0) return;
    const wrapped = ((nextIndex % items.length) + items.length) % items.length;
    activeIndex = wrapped;
    viewMode = "canvas";
    selectedNodeId = items[wrapped]?.nodes?.[0]?.id || null;
    renderFull({ focusDescriptor: focusTab ? { type: "tab", value: wrapped } : null });
  }

  function onClick(ev) {
    const tabBtn = ev?.target?.closest?.('[role="tab"]');
    if (tabBtn) {
      const rawIdx = tabBtn.getAttribute("data-wf-index");
      if (rawIdx === null || rawIdx === "") return;
      const idx = Number(rawIdx);
      if (Number.isInteger(idx)) switchTab(idx, { focusTab: true });
      return;
    }

    const nodeBtn = ev?.target?.closest?.("[data-node-id]");
    if (nodeBtn) {
      selectNodeInPlace(nodeBtn.getAttribute("data-node-id"));
      return;
    }

    const pulseBtn = ev?.target?.closest?.("[data-wf-pulse-toggle]");
    if (pulseBtn) {
      if (reducedMotion || viewMode === "preview") return;
      pulsePaused = !pulsePaused;
      renderFull({ focusDescriptor: { type: "pulse" } });
      return;
    }

    const viewBtn = ev?.target?.closest?.("[data-wf-view-toggle]");
    if (viewBtn) {
      viewMode = viewMode === "preview" ? "canvas" : "preview";
      renderFull({ focusDescriptor: { type: "view" } });
    }
  }

  function onFocusIn(ev) {
    const nodeBtn = ev?.target?.closest?.("[data-node-id]");
    if (!nodeBtn) return;
    selectNodeInPlace(nodeBtn.getAttribute("data-node-id"));
  }

  function onKeyDown(ev) {
    if (ev?.altKey || ev?.ctrlKey || ev?.metaKey || ev?.shiftKey) return;
    const tabBtn = ev?.target?.closest?.('[role="tab"]');
    if (!tabBtn || items.length === 0) return;

    const tabs = [...(mount.querySelectorAll?.('[role="tab"]') || [])];
    const currentIdx = Math.max(0, tabs.indexOf(tabBtn));

    if (ev.key === "ArrowRight") {
      ev.preventDefault?.();
      switchTab(currentIdx + 1, { focusTab: true });
    } else if (ev.key === "ArrowLeft") {
      ev.preventDefault?.();
      switchTab(currentIdx - 1, { focusTab: true });
    } else if (ev.key === "Home") {
      ev.preventDefault?.();
      switchTab(0, { focusTab: true });
    } else if (ev.key === "End") {
      ev.preventDefault?.();
      switchTab(items.length - 1, { focusTab: true });
    }
  }

  function onReducedMotionChange(ev) {
    const focusDescriptor = captureFocusDescriptor();
    reducedMotion = Boolean(ev?.matches);
    if (reducedMotion) pulsePaused = true;
    renderFull({ focusDescriptor });
  }

  renderFull();

  mount.addEventListener("click", onClick);
  mount.addEventListener("focusin", onFocusIn);
  mount.addEventListener("keydown", onKeyDown);
  if (mediaQuery?.addEventListener) {
    mediaQuery.addEventListener("change", onReducedMotionChange);
  }

  const teardown = () => {
    detachPreviewError();
    mount.removeEventListener("click", onClick);
    mount.removeEventListener("focusin", onFocusIn);
    mount.removeEventListener("keydown", onKeyDown);
    if (mediaQuery?.removeEventListener) {
      mediaQuery.removeEventListener("change", onReducedMotionChange);
    }
    if (activeWorkflowTeardowns.get(mount) === teardown) {
      activeWorkflowTeardowns.delete(mount);
    }
  };

  activeWorkflowTeardowns.set(mount, teardown);
  return teardown;
}
