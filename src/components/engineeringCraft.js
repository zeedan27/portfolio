import { escapeHtml } from "../utils/html.js";

const AUTO_LOOP_MS = 3200;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const STAGE_LABELS = ["Locked", "In Progress", "Verified"];
const activeCraftTeardowns = new WeakMap();

const CHECK_ICON_SVG =
  '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.2 8.4L6.4 11.6L12.8 4.8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const PAUSE_ICON_SVG =
  '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="3.5" y="2.5" width="3" height="11" rx="0.8" fill="currentColor"/><rect x="9.5" y="2.5" width="3" height="11" rx="0.8" fill="currentColor"/></svg>';

const PLAY_ICON_SVG =
  '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><polygon points="4,2.5 13,8 4,13.5" fill="currentColor"/></svg>';

/**
 * Guarantees at most one craft card runs an auto-loop.
 */
export function enforceSingleAutoLoop(cards) {
  if (!Array.isArray(cards)) return [];
  let loopAssigned = false;
  return cards
    .filter((card) => card && typeof card === "object")
    .map((card) => {
      const wantsLoop = card.loop === true;
      const allowLoop = wantsLoop && !loopAssigned;
      if (allowLoop) loopAssigned = true;
      return { ...card, loop: allowLoop };
    });
}

function clampStage(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return 0;
  return Math.max(0, Math.min(2, Math.floor(num)));
}

function summarizeGates(gates) {
  const totalCount = gates.length;
  const readyCount = gates.filter((g) => g.done === true).length;
  const rawPercent = totalCount > 0 ? Math.round((readyCount / totalCount) * 100) : 0;
  const readyPercent = Math.max(0, Math.min(100, rawPercent));
  return {
    totalCount,
    readyCount,
    readyPercent,
    shippable: totalCount > 0 && readyCount === totalCount
  };
}

function cloneBoardItems(items) {
  if (!Array.isArray(items)) return [];
  return items
    .filter((item) => item && typeof item === "object")
    .map((item) => ({
      id: String(item.id || ""),
      label: String(item.label || ""),
      stage: clampStage(item.stage),
      guard: String(item.guard || "")
    }));
}

function cloneGates(gates) {
  if (!Array.isArray(gates)) return [];
  return gates
    .filter((gate) => gate && typeof gate === "object")
    .map((gate) => ({
      id: String(gate.id || ""),
      label: String(gate.label || ""),
      done: gate.done === true
    }));
}

/**
 * Builds deterministic initial state for a single interactive craft demo.
 */
export function createInitialCraftState(card, { reducedMotion = false } = {}) {
  const kind = card?.fragmentKind || "";
  const spec = card?.interactiveSpec || {};

  if (kind === "diff-review") {
    return {
      showFix: false,
      paused: reducedMotion === true || card?.loop !== true,
      reducedMotion: reducedMotion === true
    };
  }

  if (kind === "terminal-run") {
    const steps = Array.isArray(spec.steps) ? spec.steps.filter((s) => s && typeof s === "object") : [];
    return {
      completedCount: steps.length,
      totalSteps: steps.length,
      status: steps.length > 0 ? "passed" : "idle",
      runId: 1
    };
  }

  if (kind === "state-board") {
    const initialItems = cloneBoardItems(spec.items);
    return {
      initialItems: cloneBoardItems(spec.items),
      items: initialItems,
      blocked: false,
      lastEvent: "Select Advance or try skipping a Locked item to inspect guards."
    };
  }

  if (kind === "ship-gates") {
    const initialGates = cloneGates(spec.gates);
    return {
      initialGates: cloneGates(spec.gates),
      gates: initialGates,
      ...summarizeGates(initialGates)
    };
  }

  return {};
}

/**
 * Pure reducer governing all 4 interactive craft demo state machines.
 */
export function reduceCraftState(kind, state, action = {}) {
  if (!state || typeof state !== "object") return state;
  const type = action?.type;

  if (kind === "diff-review") {
    if (type === "tick") {
      if (state.paused || state.reducedMotion) return state;
      return { ...state, showFix: !state.showFix };
    }
    if (type === "toggle-fix") {
      // Manual toggle pauses auto-loop so background ticks cannot undo user intent.
      return { ...state, showFix: !state.showFix, paused: true };
    }
    if (type === "toggle-pause") {
      if (state.reducedMotion) return state;
      return { ...state, paused: !state.paused };
    }
    return state;
  }

  if (kind === "terminal-run") {
    const total = Math.max(0, Math.floor(Number(state.totalSteps) || 0));
    if (type === "reset") {
      return { ...state, completedCount: 0, status: "idle" };
    }
    if (type === "step") {
      if (total === 0) return { ...state, completedCount: 0, status: "idle" };
      const next = Math.min(total, Math.floor(Number(state.completedCount) || 0) + 1);
      return {
        ...state,
        completedCount: next,
        status: next >= total ? "passed" : "running"
      };
    }
    if (type === "run-all") {
      return {
        ...state,
        completedCount: total,
        status: total > 0 ? "passed" : "idle",
        runId: (Math.floor(Number(state.runId) || 0)) + 1
      };
    }
    return state;
  }

  if (kind === "state-board") {
    if (type === "reset") {
      const source = Array.isArray(state.initialItems) ? state.initialItems : state.items;
      return {
        ...state,
        items: cloneBoardItems(source),
        blocked: false,
        lastEvent: "Board reset to initial stage rules."
      };
    }

    const itemId = String(action.itemId || "");
    const target = (state.items || []).find((item) => item.id === itemId);
    if (!target) return state;
    const currentStage = clampStage(target.stage);

    if (type === "advance") {
      if (currentStage >= 2) {
        return {
          ...state,
          blocked: false,
          lastEvent: `${target.label} is already Verified.`
        };
      }
      const nextStage = currentStage + 1;
      const items = state.items.map((item) =>
        item.id === itemId ? { ...item, stage: nextStage } : item
      );
      return {
        ...state,
        items,
        blocked: false,
        lastEvent: `Moved ${target.label} to ${STAGE_LABELS[nextStage]} (${target.guard}).`
      };
    }

    if (type === "attempt-skip") {
      if (currentStage === 0) {
        return {
          ...state,
          blocked: true,
          lastEvent: `Blocked skip: ${target.label} cannot jump to Verified (${target.guard}).`
        };
      }
      if (currentStage === 1) {
        const items = state.items.map((item) =>
          item.id === itemId ? { ...item, stage: 2 } : item
        );
        return {
          ...state,
          items,
          blocked: false,
          lastEvent: `Moved ${target.label} to Verified after clearing ${target.guard}.`
        };
      }
      return {
        ...state,
        blocked: false,
        lastEvent: `${target.label} is already Verified.`
      };
    }

    return state;
  }

  if (kind === "ship-gates") {
    if (type === "reset") {
      const source = Array.isArray(state.initialGates) ? state.initialGates : state.gates;
      const gates = cloneGates(source);
      return { ...state, gates, ...summarizeGates(gates) };
    }
    if (type === "toggle-gate") {
      const gateId = String(action.gateId || "");
      const gates = (state.gates || []).map((gate) =>
        gate.id === gateId ? { ...gate, done: !gate.done } : gate
      );
      return { ...state, gates, ...summarizeGates(gates) };
    }
    return state;
  }

  return state;
}

function renderDiffReviewStage(card, state) {
  const spec = card.interactiveSpec || {};
  const showFix = Boolean(state.showFix);
  const reducedMotion = Boolean(state.reducedMotion);
  const paused = reducedMotion || Boolean(state.paused);
  const diffState = showFix ? "fix" : "bug";
  const toggleLabel = showFix ? "Show original bug" : "Show fix";

  let pauseLabel = paused ? "Resume animation" : "Pause animation";
  if (reducedMotion) pauseLabel = "Auto-loop off (reduced motion)";
  const pauseIcon = paused ? PLAY_ICON_SVG : PAUSE_ICON_SVG;
  const disabledAttr = reducedMotion ? "disabled" : "";

  const pauseControl = card.loop
    ? `<button type="button" class="craft-btn mono" data-craft-action="toggle-pause" data-craft-id="${escapeHtml(card.id)}" data-craft-control="diff-toggle-pause" aria-pressed="${paused ? "true" : "false"}" ${disabledAttr}>${pauseIcon}<span>${pauseLabel}</span></button>`
    : "";

  return [
    `<div class="craft-stage craft-stage--diff" data-diff-state="${diffState}">`,
    `<div class="craft-diff__bar mono">`,
    `<span class="craft-diff__repo">${escapeHtml(spec.repo || "")}</span>`,
    `<span class="craft-diff__file">${escapeHtml(spec.file || "")}</span>`,
    `</div>`,
    `<p class="craft-diff__hunk mono">${escapeHtml(spec.hunk || "")}</p>`,
    `<div class="craft-diff__lines mono" role="region" aria-label="Code diff comparison">`,
    `<div class="craft-diff__line craft-diff__line--remove" data-active="${showFix ? "false" : "true"}"><span class="craft-diff__sign" aria-hidden="true">-</span><code>${escapeHtml(spec.beforeLine || "")}</code></div>`,
    `<div class="craft-diff__line craft-diff__line--add" data-active="${showFix ? "true" : "false"}"><span class="craft-diff__sign" aria-hidden="true">+</span><code>${escapeHtml(spec.afterLine || "")}</code></div>`,
    `</div>`,
    `<p class="craft-diff__note">${escapeHtml(spec.note || "")}</p>`,
    `<div class="craft-controls">`,
    `<button type="button" class="craft-btn craft-btn--primary" data-craft-action="toggle-fix" data-craft-id="${escapeHtml(card.id)}" data-craft-control="diff-toggle-fix" aria-pressed="${showFix ? "true" : "false"}">${toggleLabel}</button>`,
    pauseControl,
    `</div>`,
    `</div>`
  ].join("");
}

function renderTerminalRunStage(card, state) {
  const spec = card.interactiveSpec || {};
  const steps = Array.isArray(spec.steps) ? spec.steps.filter((s) => s && typeof s === "object") : [];
  const completed = Math.max(0, Math.min(steps.length, Math.floor(Number(state.completedCount) || 0)));
  const isComplete = steps.length > 0 && completed >= steps.length;
  const stepLabel = isComplete ? "Reset gates" : "Step next";
  const stepDisabled = steps.length === 0 ? "disabled" : "";

  const rowsHtml = steps
    .map((step, index) => {
      const done = index < completed;
      const badgeText = done ? "PASS" : "WAIT";
      return [
        `<li class="craft-term__row" data-step-state="${done ? "pass" : "wait"}">`,
        `<span class="craft-term__badge mono">${badgeText}</span>`,
        `<span class="craft-term__cmd mono">${escapeHtml(step.cmd || "")}</span>`,
        `<span class="craft-term__detail">${escapeHtml(step.detail || "")}</span>`,
        `</li>`
      ].join("");
    })
    .join("");

  return [
    `<div class="craft-stage craft-stage--term" data-term-status="${escapeHtml(state.status || "idle")}" data-run-id="${escapeHtml(state.runId || 1)}">`,
    `<div class="craft-term__prompt mono">`,
    `<span class="craft-term__cwd">${escapeHtml(spec.cwd || "~")}</span>`,
    `<span class="craft-term__command">$ ${escapeHtml(spec.command || "")}</span>`,
    `</div>`,
    `<ul class="craft-term__list">${rowsHtml}</ul>`,
    `<div class="craft-term__footer">`,
    `<p class="craft-term__summary mono" aria-live="polite">${completed} / ${steps.length} gates passed</p>`,
    `<div class="craft-controls">`,
    `<button type="button" class="craft-btn" data-craft-action="${isComplete ? "reset" : "step"}" data-craft-id="${escapeHtml(card.id)}" data-craft-control="term-step" ${stepDisabled}>${stepLabel}</button>`,
    `<button type="button" class="craft-btn craft-btn--primary" data-craft-action="run-all" data-craft-id="${escapeHtml(card.id)}" data-craft-control="term-run-all" ${stepDisabled}>Re-run all</button>`,
    `</div>`,
    `</div>`,
    `</div>`
  ].join("");
}

function renderStateBoardStage(card, state) {
  const spec = card.interactiveSpec || {};
  const columns = Array.isArray(spec.columns) && spec.columns.length === 3 ? spec.columns : STAGE_LABELS;
  const counts = [0, 0, 0];
  for (const item of state.items || []) {
    counts[clampStage(item.stage)] += 1;
  }

  const columnsHtml = columns
    .map(
      (col, idx) =>
        `<div class="craft-board__col mono"><span>${escapeHtml(col)}</span><strong>${counts[idx]}</strong></div>`
    )
    .join("");

  const itemsHtml = (state.items || [])
    .map((item) => {
      const stageIdx = clampStage(item.stage);
      const stageName = columns[stageIdx] || STAGE_LABELS[stageIdx];
      const disabledAttr = stageIdx >= 2 ? "disabled" : "";
      return [
        `<li class="craft-board__item" data-item-stage="${stageIdx}">`,
        `<div class="craft-board__item-info">`,
        `<span class="craft-board__item-name">${escapeHtml(item.label)}</span>`,
        `<span class="craft-board__item-meta mono">${escapeHtml(stageName)} · ${escapeHtml(item.guard)}</span>`,
        `</div>`,
        `<div class="craft-board__item-actions">`,
        `<button type="button" class="craft-btn craft-btn--sm" data-craft-action="advance" data-craft-id="${escapeHtml(card.id)}" data-item-id="${escapeHtml(item.id)}" data-craft-control="board-adv-${escapeHtml(item.id)}" ${disabledAttr}>Advance</button>`,
        `<button type="button" class="craft-btn craft-btn--sm craft-btn--ghost" data-craft-action="attempt-skip" data-craft-id="${escapeHtml(card.id)}" data-item-id="${escapeHtml(item.id)}" data-craft-control="board-skip-${escapeHtml(item.id)}" ${disabledAttr}>Try skip</button>`,
        `</div>`,
        `</li>`
      ].join("");
    })
    .join("");

  return [
    `<div class="craft-stage craft-stage--board">`,
    `<div class="craft-board__cols" aria-label="Stage counts">${columnsHtml}</div>`,
    `<ul class="craft-board__list">${itemsHtml}</ul>`,
    `<p class="craft-board__status mono" data-blocked="${state.blocked ? "true" : "false"}" aria-live="polite">${escapeHtml(state.lastEvent || "")}</p>`,
    `<div class="craft-controls">`,
    `<button type="button" class="craft-btn" data-craft-action="reset" data-craft-id="${escapeHtml(card.id)}" data-craft-control="board-reset">Reset board</button>`,
    `</div>`,
    `</div>`
  ].join("");
}

function renderShipGatesStage(card, state) {
  const readyCount = Math.max(0, Math.floor(Number(state.readyCount) || 0));
  const totalCount = Math.max(0, Math.floor(Number(state.totalCount) || 0));
  const readyPercent = Math.max(0, Math.min(100, Math.round(Number(state.readyPercent) || 0)));
  const shippable = totalCount > 0 && Boolean(state.shippable);
  const statusText = shippable ? "Ready to merge" : "Hold release";

  const gatesHtml = (state.gates || [])
    .map((gate) => {
      const done = gate.done === true;
      return [
        `<li>`,
        `<button type="button" class="craft-gate__btn" data-craft-action="toggle-gate" data-craft-id="${escapeHtml(card.id)}" data-gate-id="${escapeHtml(gate.id)}" data-craft-control="gate-${escapeHtml(gate.id)}" aria-pressed="${done ? "true" : "false"}">`,
        `<span class="craft-gate__check" aria-hidden="true">${done ? CHECK_ICON_SVG : ""}</span>`,
        `<span class="craft-gate__label">${escapeHtml(gate.label)}</span>`,
        `<span class="craft-gate__state mono">${done ? "Done" : "Open"}</span>`,
        `</button>`,
        `</li>`
      ].join("");
    })
    .join("");

  return [
    `<div class="craft-stage craft-stage--gates" data-shippable="${shippable ? "true" : "false"}">`,
    `<div class="craft-gates__head mono" aria-live="polite">`,
    `<span>${readyCount} / ${totalCount} gates · ${readyPercent}%</span>`,
    `<span class="craft-gates__pill" data-ready="${shippable ? "true" : "false"}">${statusText}</span>`,
    `</div>`,
    `<progress class="craft-gates__progress" max="100" value="${readyPercent}" aria-label="Release gate readiness"></progress>`,
    `<ul class="craft-gates__list">${gatesHtml}</ul>`,
    `<div class="craft-controls">`,
    `<button type="button" class="craft-btn" data-craft-action="reset" data-craft-id="${escapeHtml(card.id)}" data-craft-control="gates-reset">Reset checklist</button>`,
    `</div>`,
    `</div>`
  ].join("");
}

function buildCraftCardInner(card, state) {
  let stageHtml = "";
  if (card.fragmentKind === "diff-review") stageHtml = renderDiffReviewStage(card, state);
  else if (card.fragmentKind === "terminal-run") stageHtml = renderTerminalRunStage(card, state);
  else if (card.fragmentKind === "state-board") stageHtml = renderStateBoardStage(card, state);
  else if (card.fragmentKind === "ship-gates") stageHtml = renderShipGatesStage(card, state);

  return [
    `<div class="craft-card__head">`,
    `<h3 class="craft-card__headline">${escapeHtml(card.headline || "")}</h3>`,
    `<p class="craft-card__label mono">${escapeHtml(card.skillLabel || "")}</p>`,
    `<p class="craft-card__replaces">${escapeHtml(card.cvBuzzwordReplaced || "")}</p>`,
    `</div>`,
    `<p class="craft-card__desc">${escapeHtml(card.description || "")}</p>`,
    stageHtml
  ].join("");
}

export function buildCraftCardMarkup(card, state) {
  if (!card || typeof card !== "object") return "";
  return `<article class="craft-card" data-craft-card="${escapeHtml(card.id || "")}" data-craft-id="${escapeHtml(card.id || "")}" data-craft-kind="${escapeHtml(card.fragmentKind || "")}">${buildCraftCardInner(card, state)}</article>`;
}

export function buildEngineeringCraftMarkup(cards = [], { reducedMotion = false } = {}) {
  const normalized = enforceSingleAutoLoop(cards);
  const cardsHtml = normalized
    .map((card) => buildCraftCardMarkup(card, createInitialCraftState(card, { reducedMotion })))
    .join("");

  return [
    `<div class="section-head">`,
    `<h2 id="craft-h">How I engineer</h2>`,
    `<p>Four working demonstrations showing code review habits, reproducible test gates, explicit state rules, and slice-by-slice release discipline.</p>`,
    `</div>`,
    `<div class="craft-grid">${cardsHtml}</div>`
  ].join("");
}

function findControlByKey(container, key) {
  if (!container || !key || typeof container.querySelectorAll !== "function") return null;
  for (const node of container.querySelectorAll("[data-craft-control]")) {
    if (node.getAttribute?.("data-craft-control") === key) return node;
  }
  return null;
}

export function renderEngineeringCraft(
  mountId = "craft-mount",
  cards = [],
  { doc = document, win = window, setIntervalFn, clearIntervalFn } = {}
) {
  const mount = doc?.getElementById?.(mountId);
  if (!mount) return () => {};

  const existing = activeCraftTeardowns.get(mount);
  if (existing) existing();

  const normalized = enforceSingleAutoLoop(cards);
  const cardMap = new Map(normalized.map((card) => [card.id, card]));
  const mediaQuery = win?.matchMedia ? win.matchMedia(REDUCED_MOTION_QUERY) : null;
  let reducedMotion = Boolean(mediaQuery?.matches);
  const hasIO = typeof win?.IntersectionObserver === "function";
  let isVisible = !hasIO;

  const states = new Map();
  for (const card of normalized) {
    states.set(card.id, createInitialCraftState(card, { reducedMotion }));
  }

  mount.innerHTML = buildEngineeringCraftMarkup(normalized, { reducedMotion });

  const cardEls = new Map();
  // Query strictly [data-craft-card] so nested buttons sharing data-craft-id never overwrite card refs.
  for (const el of mount.querySelectorAll?.("[data-craft-card]") || []) {
    const id = el.getAttribute?.("data-craft-card");
    if (id) cardEls.set(id, el);
  }

  const loopCard = normalized.find((card) => card.loop === true) || null;

  function updateCard(cardId, nextState, restoreControlKey = null) {
    const card = cardMap.get(cardId);
    const el = cardEls.get(cardId);
    if (!card || !el) return;

    let activeKey = restoreControlKey;
    if (!activeKey && doc?.activeElement && typeof el.contains === "function" && el.contains(doc.activeElement)) {
      activeKey = doc.activeElement.getAttribute?.("data-craft-control") || null;
    }

    states.set(cardId, nextState);
    el.innerHTML = buildCraftCardInner(card, nextState);

    if (activeKey) {
      let target = findControlByKey(el, activeKey);
      if (target && target.disabled) {
        target = findControlByKey(el, "board-reset") || findControlByKey(el, "diff-toggle-fix");
      }
      if (target && !target.disabled && typeof target.focus === "function") {
        target.focus();
      }
    }
  }

  const startInterval =
    setIntervalFn ||
    ((fn, ms) => (win?.setInterval ? win.setInterval(fn, ms) : globalThis.setInterval(fn, ms)));
  const stopInterval =
    clearIntervalFn ||
    ((id) => (win?.clearInterval ? win.clearInterval(id) : globalThis.clearInterval(id)));

  let loopTimerId = null;

  function stopLoopTimer() {
    if (loopTimerId !== null) {
      stopInterval(loopTimerId);
      loopTimerId = null;
    }
  }

  function syncLoopTimer() {
    if (!loopCard || reducedMotion || doc?.hidden || !isVisible) {
      stopLoopTimer();
      return;
    }
    const loopState = states.get(loopCard.id);
    if (!loopState || loopState.paused) {
      stopLoopTimer();
      return;
    }
    if (loopTimerId === null) {
      loopTimerId = startInterval(() => {
        if (doc?.hidden || !isVisible || reducedMotion) return;
        const cur = states.get(loopCard.id);
        if (!cur || cur.paused) return;
        const next = reduceCraftState(loopCard.fragmentKind, cur, { type: "tick" });
        updateCard(loopCard.id, next, null);
      }, AUTO_LOOP_MS);
    }
  }

  function onClick(ev) {
    const btn = ev?.target?.closest?.("[data-craft-action]");
    if (!btn) return;

    const actionType = btn.getAttribute("data-craft-action");
    const cardId = btn.getAttribute("data-craft-id");
    const card = cardMap.get(cardId);
    const curState = states.get(cardId);
    if (!card || !curState) return;

    const controlKey = btn.getAttribute("data-craft-control");
    const action = {
      type: actionType,
      itemId: btn.getAttribute("data-item-id") || undefined,
      gateId: btn.getAttribute("data-gate-id") || undefined
    };

    const nextState = reduceCraftState(card.fragmentKind, curState, action);
    if (nextState === curState) return;
    updateCard(cardId, nextState, controlKey);

    if (loopCard && cardId === loopCard.id) {
      syncLoopTimer();
    }
  }

  function onVisibilityChange() {
    syncLoopTimer();
  }

  function onReducedMotionChange(ev) {
    reducedMotion = Boolean(ev?.matches);
    if (loopCard) {
      const cur = states.get(loopCard.id);
      if (cur) {
        updateCard(
          loopCard.id,
          { ...cur, reducedMotion, paused: reducedMotion ? true : cur.paused },
          null
        );
      }
    }
    syncLoopTimer();
  }

  let observer = null;
  if (hasIO && loopCard) {
    observer = new win.IntersectionObserver(
      (entries) => {
        const latest = Array.isArray(entries) && entries.length > 0 ? entries[entries.length - 1] : null;
        if (!latest) return;
        isVisible = Boolean(latest.isIntersecting);
        syncLoopTimer();
      },
      { threshold: 0.08 }
    );
    observer.observe(mount);
  }

  mount.addEventListener("click", onClick);
  doc?.addEventListener?.("visibilitychange", onVisibilityChange);
  if (mediaQuery?.addEventListener) {
    mediaQuery.addEventListener("change", onReducedMotionChange);
  }

  syncLoopTimer();

  const teardown = () => {
    stopLoopTimer();
    mount.removeEventListener("click", onClick);
    doc?.removeEventListener?.("visibilitychange", onVisibilityChange);
    if (mediaQuery?.removeEventListener) {
      mediaQuery.removeEventListener("change", onReducedMotionChange);
    }
    observer?.disconnect?.();
    if (activeCraftTeardowns.get(mount) === teardown) {
      activeCraftTeardowns.delete(mount);
    }
  };

  activeCraftTeardowns.set(mount, teardown);
  return teardown;
}
