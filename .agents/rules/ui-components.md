---
trigger: glob
globs: "src/**/*.js, src/styles/**/*.css, index.html"
description: Visual standards, accessibility, and DESIGN.md token adherence for Cycle 03 portfolio UI components.
---

# UI Component Standards (Cycle 03 — Tactile Bookbinder's Press)
- Follow locked `DESIGN.md` tokens (`seed:739556f286bf8e9c`): display `Bricolage Grotesque`, body `Schibsted Grotesk`, mono `JetBrains Mono`.
- Alternate full-bleed dark bands (`--ground-void: #080d0e`, `--ground-press: #111714`, `--surface-press: #18211d`) with warm archival paper bands (`--ground-paper: #f3efe6`, `--surface-paper: #faf7f0`, `--book-ivory: #f7f4ec`).
- Use locked accents (`--accent-vermilion: #c84b31`, `--accent-cyan: #38b6c9`, `--accent-cobalt: #1d4ed8`) and the 10 `[data-book-tone]` woven-cloth book cover tokens (`forest`, `cobalt`, `oxblood`, `ochre`, `slate`, `indigo`, `plum`, `teal`, `sage`, `obsidian`). Never hardcode raw hex colors inside JS data modules.
- Ensure every interactive element (shelf books, page turners, category filters, craft micro-demos, n8n nodes, links, buttons) exposes `:focus-visible`, supports keyboard navigation (`ArrowLeft`/`ArrowRight`/`Escape` and focus trap in open book), meets `>= 44x44px` tap targets outside running prose, and escapes interpolated strings via `escapeHtml()`.
- Keep zero em-dashes (`\u2014`), zero placeholder copy, and zero local filesystem paths (`C:\`, `D:\`, `/Users/`) in user-facing copy (`src/` and `index.html`).
