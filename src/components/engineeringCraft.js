import { escapeHtml } from "../utils/html.js";

const DIFF_TIMINGS = {
  idle: 1400,
  applying: 650,
  applied: 1750
};
const TERM_STEP_MS = 240;
const BOARD_HOVER_DELAY_MS = 220;
const GATES_HOVER_STEP_MS = 260;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const STAGE_LABELS = ["Locked", "In Progress", "Verified"];
const VALID_FILTERS = new Set(["all", "0", "1", "2"]);
const activeCraftTeardowns = new WeakMap();

const CHECK_ICON_SVG =
  '<svg class="craft-svg-check" width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.2 8.4L6.4 11.6L12.8 4.8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const PAUSE_ICON_SVG =
  '<svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="3.5" y="2.5" width="3" height="11" rx="0.9" fill="currentColor"/><rect x="9.5" y="2.5" width="3" height="11" rx="0.9" fill="currentColor"/></svg>';

const PLAY_ICON_SVG =
  '<svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.5 2.9L13 8L4.5 13.1V2.9Z" fill="currentColor"/></svg>';

const FOLD_ICON_SVG =
  '<svg class="craft-diff__fold" width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.5 6.25L8 9.75L11.5 6.25" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const AVATAR_TONES = ["ochre", "teal", "sage", "vermilion"];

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

function deriveInitials(label) {
  const words = String(label || "")
    .replace(/[^a-zA-Z0-9\s]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  if (words.length === 1) {
    return words[0].slice(0, 2).toUpperCase();
  }
  return "CT";
}

function splitFilePath(filePath) {
  const raw = String(filePath || "");
  const slashIdx = raw.lastIndexOf("/");
  if (slashIdx === -1) return { dir: "", name: raw };
  return {
    dir: raw.slice(0, slashIdx + 1),
    name: raw.slice(slashIdx + 1)
  };
}

function splitHunk(hunk) {
  const raw = String(hunk || "");
  const match = raw.match(/^(@@[^@]+@@)\s*(.*)$/);
  if (!match) return { range: raw, signature: "" };
  return { range: match[1], signature: match[2] || "" };
}

function getBoardColumns(spec) {
  if (Array.isArray(spec?.columns) && spec.columns.length === 3) {
    return spec.columns.map((c) => String(c || ""));
  }
  return STAGE_LABELS;
}

function getFileIconMarkup(fileName) {
  if (/\.tsx?$/i.test(String(fileName || ""))) {
    return `<img class="craft-diff__lang-icon" src="/icons/typescript.svg" alt="" width="14" height="14" loading="lazy">`;
  }
  return "";
}

function getPauseButtonMeta(state) {
  const reducedMotion = Boolean(state.reducedMotion);
  const paused = reducedMotion || Boolean(state.paused);
  let label = paused ? "Resume animation" : "Pause animation";
  if (reducedMotion) label = "Auto-loop off (reduced motion)";
  return {
    paused,
    reducedMotion,
    label,
    icon: paused ? PLAY_ICON_SVG : PAUSE_ICON_SVG,
    disabledAttr: reducedMotion ? "disabled" : ""
  };
}

/**
 * Builds deterministic initial state for a single interactive craft demo.
 */
export function createInitialCraftState(card, { reducedMotion = false } = {}) {
  const kind = card?.fragmentKind || "";
  const spec = card?.interactiveSpec || {};

  if (kind === "diff-review") {
    return {
      phase: "idle",
      showFix: false,
      paused: reducedMotion === true || card?.loop !== true,
      reducedMotion: reducedMotion === true
    };
  }

  if (kind === "terminal-run") {
    const steps = Array.isArray(spec.steps)
      ? spec.steps.filter((s) => s && typeof s === "object")
      : [];
    return {
      completedCount: steps.length,
      totalSteps: steps.length,
      status: steps.length > 0 ? "passed" : "idle",
      replaying: false,
      userInteracted: false,
      runId: 1
    };
  }

  if (kind === "state-board") {
    const initialItems = cloneBoardItems(spec.items);
    return {
      activeFilter: "all",
      initialItems: cloneBoardItems(spec.items),
      items: initialItems,
      blocked: false,
      guardNotice: null,
      userInteracted: false
    };
  }

  if (kind === "ship-gates") {
    const initialGates = cloneGates(spec.gates);
    return {
      initialGates: cloneGates(spec.gates),
      gates: initialGates,
      userInteracted: false,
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
      if (state.phase === "idle") return { ...state, phase: "applying", showFix: false };
      if (state.phase === "applying") return { ...state, phase: "applied", showFix: true };
      return { ...state, phase: "idle", showFix: false };
    }
    if (type === "toggle-fix") {
      const nextShowFix = state.phase !== "applied";
      // Manual toggle pauses auto-loop so background ticks cannot undo user intent.
      return {
        ...state,
        phase: nextShowFix ? "applied" : "idle",
        showFix: nextShowFix,
        paused: true
      };
    }
    if (type === "toggle-pause") {
      if (state.reducedMotion) return state;
      const nextPaused = !state.paused;
      // Settling "applying" avoids leaving a frozen or endlessly spinning button when paused mid-transition.
      if (nextPaused && state.phase === "applying") {
        return { ...state, paused: true, phase: "idle", showFix: false };
      }
      return { ...state, paused: nextPaused };
    }
    return state;
  }

  if (kind === "terminal-run") {
    const total = Math.max(0, Math.floor(Number(state.totalSteps) || 0));
    if (type === "start-replay") {
      return {
        ...state,
        completedCount: 0,
        status: total > 0 ? "running" : "idle",
        replaying: total > 0,
        userInteracted: action.fromHover ? Boolean(state.userInteracted) : true,
        runId: Math.floor(Number(state.runId) || 0) + 1
      };
    }
    if (type === "reset") {
      return { ...state, completedCount: 0, status: "idle", replaying: false };
    }
    if (type === "step") {
      if (total === 0) return { ...state, completedCount: 0, status: "idle", replaying: false };
      const next = Math.min(total, Math.floor(Number(state.completedCount) || 0) + 1);
      const done = next >= total;
      return {
        ...state,
        completedCount: next,
        status: done ? "passed" : "running",
        replaying: !done
      };
    }
    if (type === "run-all") {
      return {
        ...state,
        completedCount: total,
        status: total > 0 ? "passed" : "idle",
        replaying: false,
        runId: Math.floor(Number(state.runId) || 0) + 1
      };
    }
    return state;
  }

  if (kind === "state-board") {
    if (type === "set-filter") {
      const requested = String(action.filter || "all");
      const nextFilter = VALID_FILTERS.has(requested) ? requested : "all";
      return { ...state, activeFilter: nextFilter, userInteracted: true };
    }

    if (type === "hover-preview") {
      if (state.userInteracted) return state;
      const items = state.items || [];
      const firstLocked = items.find((item) => clampStage(item.stage) === 0);
      if (!firstLocked) return state;
      return {
        ...state,
        items: items.map((item) =>
          item.id === firstLocked.id ? { ...item, stage: 1 } : item
        ),
        blocked: false,
        guardNotice: `${firstLocked.label} → ${STAGE_LABELS[1]}`
      };
    }

    if (type === "hover-end") {
      if (state.userInteracted) return state;
      const source = Array.isArray(state.initialItems) ? state.initialItems : state.items;
      return {
        ...state,
        items: cloneBoardItems(source),
        blocked: false,
        guardNotice: null
      };
    }

    if (type === "reset") {
      const source = Array.isArray(state.initialItems) ? state.initialItems : state.items;
      return {
        ...state,
        activeFilter: "all",
        items: cloneBoardItems(source),
        blocked: false,
        guardNotice: null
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
          userInteracted: true,
          guardNotice: `${target.label} already Verified`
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
        userInteracted: true,
        guardNotice: `${target.label} → ${STAGE_LABELS[nextStage]}`
      };
    }

    if (type === "cycle-stage") {
      const nextStage = (currentStage + 1) % 3;
      const items = state.items.map((item) =>
        item.id === itemId ? { ...item, stage: nextStage } : item
      );
      return {
        ...state,
        items,
        blocked: false,
        userInteracted: true,
        guardNotice: `${target.label} → ${STAGE_LABELS[nextStage]}`
      };
    }

    if (type === "attempt-skip") {
      if (currentStage === 0) {
        return {
          ...state,
          blocked: true,
          userInteracted: true,
          guardNotice: `Blocked: ${target.guard}`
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
          userInteracted: true,
          guardNotice: `${target.label} → Verified`
        };
      }
      return {
        ...state,
        blocked: false,
        userInteracted: true,
        guardNotice: `${target.label} already Verified`
      };
    }

    return state;
  }

  if (kind === "ship-gates") {
    if (type === "preview-step") {
      if (state.userInteracted) return state;
      const gates = state.gates || [];
      const nextOpen = gates.find((gate) => gate.done !== true);
      if (!nextOpen) return state;
      const updated = gates.map((gate) =>
        gate.id === nextOpen.id ? { ...gate, done: true } : gate
      );
      return { ...state, gates: updated, ...summarizeGates(updated) };
    }

    if (type === "hover-end") {
      if (state.userInteracted) return state;
      const source = Array.isArray(state.initialGates) ? state.initialGates : state.gates;
      const gates = cloneGates(source);
      return { ...state, gates, ...summarizeGates(gates) };
    }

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
      return { ...state, gates, userInteracted: true, ...summarizeGates(gates) };
    }

    return state;
  }

  return state;
}

function renderDiffReviewPlate(card, state) {
  const spec = card.interactiveSpec || {};
  const phase = state.phase === "applying" || state.phase === "applied" ? state.phase : "idle";
  const applied = phase === "applied";
  const diffState = applied ? "fix" : "bug";
  const { dir, name } = splitFilePath(spec.file || "");
  const { range, signature } = splitHunk(spec.hunk || "");

  return [
    `<div class="craft-plate craft-plate--diff-review">`,
    `<div class="craft-window craft-window--diff" data-diff-phase="${phase}" data-diff-state="${diffState}">`,
    `<div class="craft-diff__head mono">`,
    FOLD_ICON_SVG,
    getFileIconMarkup(name),
    `<span class="craft-diff__repo">${escapeHtml(spec.repo || "")}</span>`,
    `<span class="craft-diff__slash" aria-hidden="true">/</span>`,
    `<span class="craft-diff__path"><span class="craft-diff__dir">${escapeHtml(dir)}</span><strong class="craft-diff__file">${escapeHtml(name)}</strong></span>`,
    `<span class="craft-spacer"></span>`,
    `<span class="craft-diff__stats" aria-hidden="true">`,
    `<span class="craft-diff__stat craft-diff__stat--add">${applied ? "+6" : "+4"}</span>`,
    `<span class="craft-diff__stat craft-diff__stat--del">${applied ? "-2" : "-1"}</span>`,
    `</span>`,
    `</div>`,
    `<div class="craft-diff__hunk mono">`,
    `<span>${escapeHtml(range)}</span>`,
    signature ? `<span class="craft-diff__sig">${escapeHtml(signature)}</span>` : "",
    `</div>`,
    `<div class="craft-diff__body mono">`,
    `<div class="craft-diff__ln">`,
    `<span class="craft-diff__num" aria-hidden="true">41</span>`,
    `<span class="craft-diff__num" aria-hidden="true">41</span>`,
    `<code class="craft-diff__code"><span class="craft-tok-k">const</span> pills = <span class="craft-tok-f">readSources</span>(node);</code>`,
    `</div>`,
    `<div class="craft-diff__ln craft-diff__ln--del">`,
    `<span class="craft-diff__num" aria-hidden="true">42</span>`,
    `<span class="craft-diff__num" aria-hidden="true"></span>`,
    `<code class="craft-diff__code">return runElkLayout(nodes, mode);</code>`,
    `</div>`,
    `<div class="craft-diff__ln craft-diff__ln--add">`,
    `<span class="craft-diff__num" aria-hidden="true"></span>`,
    `<span class="craft-diff__num" aria-hidden="true">42</span>`,
    `<code class="craft-diff__code"><span class="craft-tok-k">if</span> (!node.citations.length) {</code>`,
    `</div>`,
    `<div class="craft-diff__ln craft-diff__ln--target" data-diff-target="${applied ? "struck" : "active"}">`,
    `<span class="craft-diff__num" aria-hidden="true">43</span>`,
    `<span class="craft-diff__num" aria-hidden="true">43</span>`,
    `<code class="craft-diff__code">${escapeHtml(spec.beforeLine || "")}</code>`,
    `</div>`,
    `<div class="craft-diff__sug" data-diff-sug="${applied ? "open" : "closed"}" aria-hidden="${applied ? "false" : "true"}">`,
    `<div class="craft-diff__sug-inner">`,
    `<div class="craft-diff__ln craft-diff__ln--add craft-diff__ln--applied">`,
    `<span class="craft-diff__num" aria-hidden="true"></span>`,
    `<span class="craft-diff__num" aria-hidden="true">43</span>`,
    `<code class="craft-diff__code">${escapeHtml(spec.afterLine || "")}</code>`,
    `</div>`,
    `</div>`,
    `</div>`,
    `<div class="craft-diff__thread">`,
    `<div class="craft-diff__by">`,
    `<span class="craft-avatar craft-avatar--ochre" aria-hidden="true">ZK</span>`,
    `<span class="craft-diff__name">Zesrab Tanjeel Khan</span>`,
    `<span class="craft-diff__time mono">2m</span>`,
    `<span class="craft-spacer"></span>`,
    `<button type="button" class="craft-diff__apply-btn" data-craft-action="toggle-fix" data-craft-id="${escapeHtml(card.id)}" data-craft-control="diff-toggle-fix" data-phase="${phase}" aria-pressed="${applied ? "true" : "false"}">`,
    `<span class="craft-diff__apply-content">`,
    applied
      ? `${CHECK_ICON_SVG}<span>Applied</span>`
      : `<span class="craft-diff__spinner" aria-hidden="true"></span><span>${phase === "applying" ? "Applying" : "Apply fix"}</span>`,
    `</span>`,
    `</button>`,
    `</div>`,
    `<p class="craft-diff__note">${escapeHtml(spec.note || "")}</p>`,
    `</div>`,
    `<div class="craft-diff__ln">`,
    `<span class="craft-diff__num" aria-hidden="true">44</span>`,
    `<span class="craft-diff__num" aria-hidden="true">44</span>`,
    `<code class="craft-diff__code">}</code>`,
    `</div>`,
    `</div>`,
    `</div>`,
    `</div>`
  ].join("");
}

function renderTerminalRunPlate(card, state) {
  const spec = card.interactiveSpec || {};
  const steps = Array.isArray(spec.steps)
    ? spec.steps.filter((s) => s && typeof s === "object")
    : [];
  const total = steps.length;
  const completed = Math.max(0, Math.min(total, Math.floor(Number(state.completedCount) || 0)));
  const progressValue = total > 0 ? Math.round((completed / total) * 100) : 0;
  const doneVisible = total > 0 && completed >= total;
  const replaying = Boolean(state.replaying);

  const rowsHtml = steps
    .map((step, index) => {
      const passed = index < completed;
      return [
        `<span class="craft-term__row" data-step-state="${passed ? "pass" : "wait"}">`,
        `<span class="craft-term__tick" aria-hidden="true">${CHECK_ICON_SVG}</span>`,
        `<span class="craft-term__cmd">${escapeHtml(step.cmd || "")}</span>`,
        `<span class="craft-term__detail">${escapeHtml(step.detail || "")}</span>`,
        `</span>`
      ].join("");
    })
    .join("");

  return [
    `<div class="craft-plate craft-plate--terminal-run">`,
    `<button type="button" class="craft-window craft-window--term" data-craft-action="start-replay" data-craft-id="${escapeHtml(card.id)}" data-craft-control="term-replay" data-term-status="${escapeHtml(state.status || "idle")}" data-term-replaying="${replaying ? "true" : "false"}" data-run-id="${escapeHtml(state.runId || 1)}" aria-label="Replay CLI verification checks">`,
    `<span class="craft-winbar">`,
    `<span class="craft-dots" aria-hidden="true"><span></span><span></span><span></span></span>`,
    `<span class="craft-winbar__title mono">${escapeHtml(spec.cwd || "~")}</span>`,
    `<span class="craft-winbar__meta mono">zsh</span>`,
    `<span class="craft-spacer"></span>`,
    `<span class="craft-winbar__chip mono">redesign/cycle-03</span>`,
    `</span>`,
    `<span class="craft-term__screen mono">`,
    `<span class="craft-term__prompt">`,
    `<span class="craft-term__cwd">${escapeHtml(spec.cwd || "~")}</span>`,
    `<span class="craft-term__sig" aria-hidden="true">$</span>`,
    `<span class="craft-term__typed">${escapeHtml(spec.command || "")}</span>`,
    `</span>`,
    `<span class="craft-term__meter">`,
    `<progress class="craft-term__bar" max="100" value="${progressValue}" aria-label="Verification stages completed"></progress>`,
    `<span class="craft-term__count" aria-live="polite">${completed} of ${total} stages</span>`,
    `</span>`,
    `<span class="craft-term__rows">${rowsHtml}</span>`,
    `<span class="craft-term__done" data-done-visible="${doneVisible ? "true" : "false"}" aria-hidden="${doneVisible ? "false" : "true"}">`,
    `<span class="craft-term__ok" aria-hidden="true">${CHECK_ICON_SVG}</span>`,
    `<span class="craft-term__done-label">Done</span>`,
    `<span class="craft-term__done-meta">0 leaks, bundle ready</span>`,
    `</span>`,
    `<span class="craft-term__prompt craft-term__prompt--next" aria-hidden="true">`,
    `<span class="craft-term__cwd">${escapeHtml(spec.cwd || "~")}</span>`,
    `<span class="craft-term__sig">$</span>`,
    `<span class="craft-term__caret"></span>`,
    `</span>`,
    `</span>`,
    `</button>`,
    `</div>`
  ].join("");
}

function countBoardStages(items) {
  const counts = [0, 0, 0];
  for (const item of items || []) {
    counts[clampStage(item.stage)] += 1;
  }
  return counts;
}

function renderStateBoardPlate(card, state) {
  const spec = card.interactiveSpec || {};
  const columns = getBoardColumns(spec);
  const activeFilter = VALID_FILTERS.has(String(state.activeFilter || "all"))
    ? String(state.activeFilter || "all")
    : "all";
  const allItems = state.items || [];
  const counts = countBoardStages(allItems);
  const visibleItems =
    activeFilter === "all"
      ? allItems
      : allItems.filter((item) => String(clampStage(item.stage)) === activeFilter);

  const navDefs = [
    { key: "all", label: "All", count: allItems.length },
    { key: "0", label: columns[0], count: counts[0] },
    { key: "1", label: columns[1], count: counts[1] },
    { key: "2", label: columns[2], count: counts[2] }
  ];

  const navHtml = navDefs
    .map((nav) => {
      const active = activeFilter === nav.key;
      return [
        `<button type="button" class="craft-board__nav-btn" data-craft-action="set-filter" data-craft-id="${escapeHtml(card.id)}" data-filter="${nav.key}" data-craft-control="board-filter-${nav.key}" aria-pressed="${active ? "true" : "false"}">`,
        `<span class="craft-board__nav-label">${escapeHtml(nav.label)}</span>`,
        `<span class="craft-board__nav-count mono">${nav.count}</span>`,
        `</button>`
      ].join("");
    })
    .join("");

  const rowsHtml =
    visibleItems.length > 0
      ? visibleItems
          .map((item, rowIdx) => {
            const stageIdx = clampStage(item.stage);
            const stageLabel = columns[stageIdx] || STAGE_LABELS[stageIdx];
            const avatarTone = AVATAR_TONES[rowIdx % AVATAR_TONES.length];
            const initials = deriveInitials(item.label);
            return [
              `<li class="craft-board__row" data-item-stage="${stageIdx}">`,
              `<span class="craft-avatar craft-avatar--${avatarTone}" aria-hidden="true">${escapeHtml(initials)}</span>`,
              `<span class="craft-board__info">`,
              `<span class="craft-board__name">${escapeHtml(item.label)}</span>`,
              `<span class="craft-board__guard mono">${escapeHtml(item.guard)}</span>`,
              `</span>`,
              `<button type="button" class="craft-board__pill" data-craft-action="cycle-stage" data-craft-id="${escapeHtml(card.id)}" data-item-id="${escapeHtml(item.id)}" data-stage="${stageIdx}" data-craft-control="board-stage-${escapeHtml(item.id)}" aria-label="${escapeHtml(item.label)}: ${escapeHtml(stageLabel)}. Activate to advance stage." title="Click to advance stage; Shift+click Locked to test guard">`,
              `<span class="craft-board__pill-chip mono"><span class="craft-board__dot" aria-hidden="true"></span>${escapeHtml(stageLabel)}</span>`,
              `</button>`,
              `</li>`
            ].join("");
          })
          .join("")
      : `<li class="craft-board__empty mono">No contracts in this stage.</li>`;

  const hasNotice = Boolean(state.guardNotice);
  const badgeText = hasNotice ? state.guardNotice : "Filter /";
  const badgeMode = state.blocked ? "blocked" : hasNotice ? "notice" : "idle";
  const boardTitle = spec.title || "Contracts / Transition Guards";

  return [
    `<div class="craft-plate craft-plate--state-board">`,
    `<div class="craft-window craft-window--board" data-blocked="${state.blocked ? "true" : "false"}">`,
    `<div class="craft-winbar">`,
    `<span class="craft-dots" aria-hidden="true"><span></span><span></span><span></span></span>`,
    `<span class="craft-winbar__title"><strong>${escapeHtml(boardTitle)}</strong></span>`,
    `<span class="craft-spacer"></span>`,
    `<span class="craft-board__badge mono" data-badge-mode="${badgeMode}" aria-live="polite">${escapeHtml(badgeText)}</span>`,
    `</div>`,
    `<div class="craft-board__body">`,
    `<div class="craft-board__side" role="group" aria-label="Filter contracts by stage">${navHtml}</div>`,
    `<ul class="craft-board__list">${rowsHtml}</ul>`,
    `</div>`,
    `</div>`,
    `</div>`
  ].join("");
}

function renderShipGatesPlate(card, state) {
  const spec = card.interactiveSpec || {};
  const readyCount = Math.max(0, Math.floor(Number(state.readyCount) || 0));
  const totalCount = Math.max(0, Math.floor(Number(state.totalCount) || 0));
  const readyPercent = Math.max(0, Math.min(100, Math.round(Number(state.readyPercent) || 0)));
  const shippable = totalCount > 0 && Boolean(state.shippable);

  const gatesHtml = (state.gates || [])
    .map((gate) => {
      const done = gate.done === true;
      return [
        `<li>`,
        `<button type="button" class="craft-gate__row" data-craft-action="toggle-gate" data-craft-id="${escapeHtml(card.id)}" data-gate-id="${escapeHtml(gate.id)}" data-craft-control="gate-${escapeHtml(gate.id)}" aria-pressed="${done ? "true" : "false"}">`,
        `<span class="craft-gate__check" aria-hidden="true">${done ? CHECK_ICON_SVG : ""}</span>`,
        `<span class="craft-gate__label">${escapeHtml(gate.label)}</span>`,
        `</button>`,
        `</li>`
      ].join("");
    })
    .join("");

  return [
    `<div class="craft-plate craft-plate--ship-gates">`,
    `<div class="craft-window craft-window--gates" data-shippable="${shippable ? "true" : "false"}">`,
    `<div class="craft-gates__head" aria-live="polite">`,
    `<span class="craft-gates__title">${escapeHtml(spec.title || "Cycle 03 Release Gate")}</span>`,
    `<span class="craft-gates__meta mono">${shippable ? `<span class="craft-gates__ready">Ready</span>` : ""}<span>${readyCount} of ${totalCount}</span></span>`,
    `</div>`,
    `<progress class="craft-gates__progress" max="100" value="${readyPercent}" aria-label="Release gate readiness"></progress>`,
    `<ul class="craft-gates__list">${gatesHtml}</ul>`,
    `</div>`,
    `</div>`
  ].join("");
}

function buildCraftCardInner(card, state) {
  let plateHtml = "";
  if (card.fragmentKind === "diff-review") plateHtml = renderDiffReviewPlate(card, state);
  else if (card.fragmentKind === "terminal-run") plateHtml = renderTerminalRunPlate(card, state);
  else if (card.fragmentKind === "state-board") plateHtml = renderStateBoardPlate(card, state);
  else if (card.fragmentKind === "ship-gates") plateHtml = renderShipGatesPlate(card, state);

  let pauseControl = "";
  if (card.loop) {
    const meta = getPauseButtonMeta(state);
    pauseControl = `<button type="button" class="craft-pause" data-craft-action="toggle-pause" data-craft-id="${escapeHtml(card.id)}" data-craft-control="diff-toggle-pause" aria-label="${meta.label}" title="${meta.label}" aria-pressed="${meta.paused ? "true" : "false"}" ${meta.disabledAttr}><span class="craft-pause__disc" aria-hidden="true">${meta.icon}</span></button>`;
  }

  return [
    `<div class="craft-card__head">`,
    `<div class="craft-card__title-row">`,
    `<h3 class="craft-card__headline">${escapeHtml(card.headline || "")}</h3>`,
    pauseControl,
    `</div>`,
    `<p class="craft-card__desc">${escapeHtml(card.description || "")}</p>`,
    `</div>`,
    plateHtml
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

function syncDiffReviewInPlace(el, state) {
  if (typeof el.querySelector !== "function") return false;
  const winEl = el.querySelector(".craft-window--diff");
  if (!winEl) return false;

  const phase = state.phase === "applying" || state.phase === "applied" ? state.phase : "idle";
  const applied = phase === "applied";
  winEl.setAttribute("data-diff-phase", phase);
  winEl.setAttribute("data-diff-state", applied ? "fix" : "bug");

  const addStat = winEl.querySelector(".craft-diff__stat--add");
  const delStat = winEl.querySelector(".craft-diff__stat--del");
  if (addStat) addStat.textContent = applied ? "+6" : "+4";
  if (delStat) delStat.textContent = applied ? "-2" : "-1";

  const targetLn = winEl.querySelector(".craft-diff__ln--target");
  if (targetLn) targetLn.setAttribute("data-diff-target", applied ? "struck" : "active");

  const sug = winEl.querySelector(".craft-diff__sug");
  if (sug) {
    sug.setAttribute("data-diff-sug", applied ? "open" : "closed");
    sug.setAttribute("aria-hidden", applied ? "false" : "true");
  }

  const applyBtn = winEl.querySelector(".craft-diff__apply-btn");
  if (applyBtn) {
    applyBtn.setAttribute("data-phase", phase);
    applyBtn.setAttribute("aria-pressed", applied ? "true" : "false");
    const content = applyBtn.querySelector(".craft-diff__apply-content");
    if (content) {
      content.innerHTML = applied
        ? `${CHECK_ICON_SVG}<span>Applied</span>`
        : `<span class="craft-diff__spinner" aria-hidden="true"></span><span>${phase === "applying" ? "Applying" : "Apply fix"}</span>`;
    }
  }

  const pauseBtn = el.querySelector(".craft-pause");
  if (pauseBtn) {
    const meta = getPauseButtonMeta(state);
    pauseBtn.setAttribute("aria-label", meta.label);
    pauseBtn.setAttribute("title", meta.label);
    pauseBtn.setAttribute("aria-pressed", meta.paused ? "true" : "false");
    pauseBtn.disabled = meta.reducedMotion;
    const disc = pauseBtn.querySelector(".craft-pause__disc");
    if (disc) disc.innerHTML = meta.icon;
  }

  return true;
}

function syncTerminalInPlace(el, card, state) {
  if (typeof el.querySelector !== "function") return false;
  const termBtn = el.querySelector(".craft-window--term");
  if (!termBtn) return false;

  const steps = Array.isArray(card.interactiveSpec?.steps)
    ? card.interactiveSpec.steps.filter((s) => s && typeof s === "object")
    : [];
  const total = steps.length;
  const completed = Math.max(0, Math.min(total, Math.floor(Number(state.completedCount) || 0)));
  const progressValue = total > 0 ? Math.round((completed / total) * 100) : 0;
  const doneVisible = total > 0 && completed >= total;

  termBtn.setAttribute("data-term-status", state.status || "idle");
  termBtn.setAttribute("data-term-replaying", state.replaying ? "true" : "false");
  termBtn.setAttribute("data-run-id", String(state.runId || 1));

  const bar = termBtn.querySelector(".craft-term__bar");
  if (bar) {
    bar.value = progressValue;
    bar.setAttribute("value", String(progressValue));
  }
  const count = termBtn.querySelector(".craft-term__count");
  if (count) count.textContent = `${completed} of ${total} stages`;

  const rows = termBtn.querySelectorAll(".craft-term__row");
  rows.forEach((row, idx) => {
    row.setAttribute("data-step-state", idx < completed ? "pass" : "wait");
  });

  const doneEl = termBtn.querySelector(".craft-term__done");
  if (doneEl) {
    doneEl.setAttribute("data-done-visible", doneVisible ? "true" : "false");
    doneEl.setAttribute("aria-hidden", doneVisible ? "false" : "true");
  }

  return true;
}

function syncShipGatesInPlace(el, state) {
  if (typeof el.querySelector !== "function") return false;
  const winEl = el.querySelector(".craft-window--gates");
  if (!winEl) return false;

  const readyCount = Math.max(0, Math.floor(Number(state.readyCount) || 0));
  const totalCount = Math.max(0, Math.floor(Number(state.totalCount) || 0));
  const readyPercent = Math.max(0, Math.min(100, Math.round(Number(state.readyPercent) || 0)));
  const shippable = totalCount > 0 && Boolean(state.shippable);

  winEl.setAttribute("data-shippable", shippable ? "true" : "false");

  const meta = winEl.querySelector(".craft-gates__meta");
  if (meta) {
    meta.innerHTML = `${shippable ? `<span class="craft-gates__ready">Ready</span>` : ""}<span>${readyCount} of ${totalCount}</span>`;
  }

  const bar = winEl.querySelector(".craft-gates__progress");
  if (bar) {
    bar.value = readyPercent;
    bar.setAttribute("value", String(readyPercent));
  }

  const gateMap = new Map((state.gates || []).map((g) => [g.id, g.done === true]));
  for (const row of winEl.querySelectorAll(".craft-gate__row")) {
    const id = row.getAttribute("data-gate-id");
    const done = gateMap.get(id) === true;
    row.setAttribute("aria-pressed", done ? "true" : "false");
    const check = row.querySelector(".craft-gate__check");
    if (check) check.innerHTML = done ? CHECK_ICON_SVG : "";
  }

  return true;
}

export function renderEngineeringCraft(
  mountId = "craft-mount",
  cards = [],
  { doc = document, win = window, setTimeoutFn, clearTimeoutFn } = {}
) {
  const mount = doc?.getElementById?.(mountId);
  if (!mount) {
    throw new Error(`[engineeringCraft] Missing mount element #${mountId}`);
  }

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

  const startTimeout =
    setTimeoutFn ||
    ((fn, ms) => (win?.setTimeout ? win.setTimeout(fn, ms) : globalThis.setTimeout(fn, ms)));
  const stopTimeout =
    clearTimeoutFn ||
    ((id) => (win?.clearTimeout ? win.clearTimeout(id) : globalThis.clearTimeout(id)));

  const activeTimeouts = new Set();
  let loopTimerId = null;
  const termTimers = new Set();
  const hoverTimers = new Map();

  function trackTimeout(fn, ms, bucketSet = null) {
    let id = null;
    id = startTimeout(() => {
      activeTimeouts.delete(id);
      if (bucketSet) bucketSet.delete(id);
      fn();
    }, ms);
    activeTimeouts.add(id);
    if (bucketSet) bucketSet.add(id);
    return id;
  }

  function cancelTimeout(id, bucketSet = null) {
    if (id === null || id === undefined) return;
    stopTimeout(id);
    activeTimeouts.delete(id);
    if (bucketSet) bucketSet.delete(id);
  }

  function clearTermTimers() {
    for (const id of [...termTimers]) {
      cancelTimeout(id, termTimers);
    }
  }

  function clearHoverTimers(cardId) {
    const set = hoverTimers.get(cardId);
    if (!set) return;
    for (const id of [...set]) {
      cancelTimeout(id, set);
    }
    hoverTimers.delete(cardId);
  }

  function clearAllTimers() {
    cancelTimeout(loopTimerId);
    loopTimerId = null;
    clearTermTimers();
    for (const id of [...hoverTimers.keys()]) {
      clearHoverTimers(id);
    }
    for (const id of [...activeTimeouts]) {
      stopTimeout(id);
      activeTimeouts.delete(id);
    }
  }

  function updateCard(cardId, nextState, restoreControlKey = null) {
    const card = cardMap.get(cardId);
    const el = cardEls.get(cardId);
    if (!card || !el) return;

    states.set(cardId, nextState);

    let syncedInPlace = false;
    if (card.fragmentKind === "diff-review") {
      syncedInPlace = syncDiffReviewInPlace(el, nextState);
    } else if (card.fragmentKind === "terminal-run") {
      syncedInPlace = syncTerminalInPlace(el, card, nextState);
    } else if (card.fragmentKind === "ship-gates") {
      syncedInPlace = syncShipGatesInPlace(el, nextState);
    }

    if (syncedInPlace) return;

    let activeKey = restoreControlKey;
    if (
      !activeKey &&
      doc?.activeElement &&
      typeof el.contains === "function" &&
      el.contains(doc.activeElement)
    ) {
      activeKey = doc.activeElement.getAttribute?.("data-craft-control") || null;
    }

    el.innerHTML = buildCraftCardInner(card, nextState);

    if (activeKey) {
      let target = findControlByKey(el, activeKey);
      // If cycling a filtered state-board row removes it from view, keep focus on the active filter button.
      if (!target && card.fragmentKind === "state-board") {
        target =
          findControlByKey(el, `board-filter-${nextState.activeFilter || "all"}`) ||
          findControlByKey(el, "board-filter-all");
      }
      if (target && !target.disabled && typeof target.focus === "function") {
        target.focus();
      }
    }
  }

  function stopLoopTimer() {
    if (loopTimerId !== null) {
      cancelTimeout(loopTimerId);
      loopTimerId = null;
    }
  }

  function scheduleLoopStep() {
    stopLoopTimer();
    if (!loopCard || reducedMotion || doc?.hidden || !isVisible) return;
    const cur = states.get(loopCard.id);
    if (!cur || cur.paused) return;
    const delay = DIFF_TIMINGS[cur.phase] || DIFF_TIMINGS.idle;
    loopTimerId = trackTimeout(() => {
      loopTimerId = null;
      if (doc?.hidden || !isVisible || reducedMotion) return;
      const latest = states.get(loopCard.id);
      if (!latest || latest.paused) return;
      const next = reduceCraftState(loopCard.fragmentKind, latest, { type: "tick" });
      updateCard(loopCard.id, next, null);
      scheduleLoopStep();
    }, delay);
  }

  function settleInterruptedStates() {
    for (const [cardId, card] of cardMap.entries()) {
      const cur = states.get(cardId);
      if (!cur) continue;
      if (card.fragmentKind === "diff-review" && cur.phase === "applying") {
        updateCard(cardId, { ...cur, phase: "idle", showFix: false }, null);
      } else if (card.fragmentKind === "terminal-run" && cur.replaying) {
        updateCard(cardId, reduceCraftState("terminal-run", cur, { type: "run-all" }), null);
      } else if (card.fragmentKind === "state-board" && !cur.userInteracted && cur.guardNotice) {
        updateCard(cardId, reduceCraftState("state-board", cur, { type: "hover-end" }), null);
      } else if (card.fragmentKind === "ship-gates" && !cur.userInteracted) {
        const reverted = reduceCraftState("ship-gates", cur, { type: "hover-end" });
        if (reverted.readyCount !== cur.readyCount) {
          updateCard(cardId, reverted, null);
        }
      }
    }
  }

  function triggerTerminalReplay(cardId, { fromHover = false } = {}) {
    const card = cardMap.get(cardId);
    const cur = states.get(cardId);
    if (!card || !cur || card.fragmentKind !== "terminal-run") return;

    clearTermTimers();
    const total = Math.max(0, Math.floor(Number(cur.totalSteps) || 0));
    const started = reduceCraftState("terminal-run", cur, { type: "start-replay", fromHover });
    updateCard(cardId, started, null);

    if (reducedMotion || total === 0) {
      if (total > 0) {
        updateCard(cardId, reduceCraftState("terminal-run", started, { type: "run-all" }), null);
      }
      return;
    }

    const scheduleNext = () => {
      trackTimeout(
        () => {
          const latest = states.get(cardId);
          if (!latest || !latest.replaying) return;
          const stepped = reduceCraftState("terminal-run", latest, { type: "step" });
          updateCard(cardId, stepped, null);
          if (stepped.replaying && stepped.completedCount < total) {
            scheduleNext();
          }
        },
        TERM_STEP_MS,
        termTimers
      );
    };

    scheduleNext();
  }

  function onClick(ev) {
    const btn = ev?.target?.closest?.("[data-craft-action]");
    if (!btn) return;

    const actionType = btn.getAttribute("data-craft-action");
    const cardId = btn.getAttribute("data-craft-id");
    const card = cardMap.get(cardId);
    const curState = states.get(cardId);
    if (!card || !curState) return;

    clearHoverTimers(cardId);

    if (card.fragmentKind === "terminal-run" && actionType === "start-replay") {
      triggerTerminalReplay(cardId, { fromHover: false });
      return;
    }

    const controlKey = btn.getAttribute("data-craft-control");
    let effectiveAction = {
      type: actionType,
      itemId: btn.getAttribute("data-item-id") || undefined,
      gateId: btn.getAttribute("data-gate-id") || undefined,
      filter: btn.getAttribute("data-filter") || undefined
    };

    if (card.fragmentKind === "state-board" && actionType === "cycle-stage" && ev.shiftKey) {
      effectiveAction = { ...effectiveAction, type: "attempt-skip" };
    }

    const nextState = reduceCraftState(card.fragmentKind, curState, effectiveAction);
    if (nextState === curState) return;
    updateCard(cardId, nextState, controlKey);

    if (loopCard && cardId === loopCard.id) {
      scheduleLoopStep();
    }
  }

  function onPointerEnter(cardId, ev) {
    if (reducedMotion || doc?.hidden) return;
    if (ev?.pointerType && ev.pointerType !== "mouse") return;
    const card = cardMap.get(cardId);
    const cur = states.get(cardId);
    if (!card || !cur) return;

    if (card.fragmentKind === "terminal-run") {
      if (cur.replaying || cur.userInteracted) return;
      triggerTerminalReplay(cardId, { fromHover: true });
      return;
    }

    if (card.fragmentKind === "state-board") {
      if (cur.userInteracted) return;
      clearHoverTimers(cardId);
      const bucket = new Set();
      hoverTimers.set(cardId, bucket);
      trackTimeout(
        () => {
          const latest = states.get(cardId);
          if (!latest || latest.userInteracted) return;
          updateCard(cardId, reduceCraftState("state-board", latest, { type: "hover-preview" }), null);
        },
        BOARD_HOVER_DELAY_MS,
        bucket
      );
      return;
    }

    if (card.fragmentKind === "ship-gates") {
      if (cur.userInteracted) return;
      clearHoverTimers(cardId);
      const bucket = new Set();
      hoverTimers.set(cardId, bucket);
      const scheduleSweep = () => {
        trackTimeout(
          () => {
            const latest = states.get(cardId);
            if (!latest || latest.userInteracted || latest.shippable) return;
            const next = reduceCraftState("ship-gates", latest, { type: "preview-step" });
            if (next === latest) return;
            updateCard(cardId, next, null);
            if (!next.shippable) scheduleSweep();
          },
          GATES_HOVER_STEP_MS,
          bucket
        );
      };
      scheduleSweep();
    }
  }

  function onPointerLeave(cardId) {
    const card = cardMap.get(cardId);
    const cur = states.get(cardId);
    clearHoverTimers(cardId);
    if (!card || !cur) return;

    if (card.fragmentKind === "state-board" && !cur.userInteracted) {
      updateCard(cardId, reduceCraftState("state-board", cur, { type: "hover-end" }), null);
    } else if (card.fragmentKind === "ship-gates" && !cur.userInteracted) {
      updateCard(cardId, reduceCraftState("ship-gates", cur, { type: "hover-end" }), null);
    }
  }

  const cardHoverListeners = [];
  for (const [cardId, el] of cardEls.entries()) {
    const card = cardMap.get(cardId);
    if (!card || card.fragmentKind === "diff-review") continue;
    const enterFn = (ev) => onPointerEnter(cardId, ev);
    const leaveFn = () => onPointerLeave(cardId);
    el.addEventListener?.("pointerenter", enterFn);
    el.addEventListener?.("pointerleave", leaveFn);
    cardHoverListeners.push([el, enterFn, leaveFn]);
  }

  function onVisibilityChange() {
    if (doc?.hidden) {
      clearAllTimers();
      settleInterruptedStates();
      return;
    }
    scheduleLoopStep();
  }

  function onReducedMotionChange(ev) {
    reducedMotion = Boolean(ev?.matches);
    if (reducedMotion) {
      clearAllTimers();
      settleInterruptedStates();
    }
    if (loopCard) {
      const cur = states.get(loopCard.id);
      if (cur) {
        updateCard(
          loopCard.id,
          {
            ...cur,
            reducedMotion,
            paused: reducedMotion ? true : cur.paused,
            phase: reducedMotion && cur.phase === "applying" ? "idle" : cur.phase,
            showFix: reducedMotion && cur.phase === "applying" ? false : cur.showFix
          },
          null
        );
      }
    }
    scheduleLoopStep();
  }

  let observer = null;
  if (hasIO && loopCard) {
    observer = new win.IntersectionObserver(
      (entries) => {
        const latest =
          Array.isArray(entries) && entries.length > 0 ? entries[entries.length - 1] : null;
        if (!latest) return;
        isVisible = Boolean(latest.isIntersecting);
        if (!isVisible) stopLoopTimer();
        else scheduleLoopStep();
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

  scheduleLoopStep();

  const teardown = () => {
    clearAllTimers();
    mount.removeEventListener("click", onClick);
    for (const [el, enterFn, leaveFn] of cardHoverListeners) {
      el.removeEventListener?.("pointerenter", enterFn);
      el.removeEventListener?.("pointerleave", leaveFn);
    }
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
