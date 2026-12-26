# Frontend Motion SOP (Cycle 03: Tactile Bookbinder's Press)

Single motion contract for Cycle 03 (`redesign/cycle-03`). Every interactive surface honors `prefers-reduced-motion: reduce` and keeps layouts free of scattered scroll-reveal fades.

## 1. Spotlight Reveal Hero (`src/components/heroSpotlight.js`)
- **Full-Bleed Canvas (`#hero-spotlight-canvas`):** Composited directly over `--ground-void` (`#080d0e`) so the natural left/bottom shadow edges of `/images/front.jpg` and `/images/back.jpg` melt seamlessly edge-to-edge into the hero band with zero bordered box frame.
- **Feathered Flashlight Lerp:**
  - `requestAnimationFrame` lerps `currentX += (targetX - currentX) * 0.14` and `currentY += (targetY - currentY) * 0.14`.
  - Soft radial penumbra (`275px` desktop / `165px` mobile radius scaled by `devicePixelRatio` capped at `1.5`).
  - Gentle orbital idle drift before the first pointer interaction; yields immediately to pointer or touch movement.
  - Under `prefers-reduced-motion: reduce`, disables the continuous animation loop and renders crisp instant updates only on direct pointer input.
- **Cleanup:** Exposes a teardown function that cancels `requestAnimationFrame` and detaches pointer, touch, load, and resize listeners.

## 2. Tactile Scenario Bookshelf & 2-Page Open Book (`#stories`, Slice 3)
- **Physical Shelf:** Two ledges (`5 x 2` desktop, `3`-col tablet, `2`-col mobile) holding 10 front-facing clothbound volumes with crisp hover elevation (`translateY(-4px)`) and instant `:focus-visible` outlines.
- **Open 2-Page Spread Transition:**
  - Opening a book sets `data-book-open="true"` on the shelf container to blur/dim the background bookcase softly.
  - Hardware-accelerated CSS `transform: rotateY(...)` page-flip animation runs `<= 480ms` using an exponential ease-out curve.
  - Under `prefers-reduced-motion: reduce`, 3D rotation is disabled in favor of a `<= 120ms` opacity crossfade.
  - `< 768px` viewports collapse cleanly to single-page mode (`1` leaf per turn, `1..N`) with zero horizontal overflow.
- **Keyboard & Focus Trap:** `role="dialog"` + `aria-modal="true"`, `Tab` stays inside the open book, `ArrowLeft` / `ArrowRight` flip pages within bounds, and `Escape` or backdrop/close click restores focus to the triggering `.book-card`.

## 3. Interactive Engineering Craft (`#craft`, Slice 4b)
- **Loop Governance:** At most `1` card (`diff-review`) auto-loops (`~3.8s` cycle: `idle -> applying -> applied -> idle`), paired with a single subtle circular `II`/`▶` pause button tucked beside the card's `<h3>` headline (minimum `44x44px` hit box wrapping a `32x32px` circle, disabled with honest `"Auto-loop off (reduced motion)"` label under `prefers-reduced-motion: reduce`). Direct clicks on `Apply fix` / `Applied` toggle immediately and pause the auto-loop until resumed.
- **Sibling Stillness & Direct Interaction:** The 3 sibling cards (`terminal-run`, `state-board`, `ship-gates`) rest calmly in their finished or initial floating window pictures with zero background loops and zero external button toolbars. Hovering on desktop gently previews their micro-interaction (cancelled permanently once the user clicks inside that card, and disabled under `prefers-reduced-motion: reduce`), while clicking or activating via keyboard directly replays the terminal, filters or transitions contract rows (with a compact inline guard notice on blocked skips), or toggles release gates.

## 4. Authentic Interactive n8n Workflow Canvas (`#workflows`, Slice 5)
- **Schematic Motion:** Smooth cubic-bezier SVG wires carry a subtle animated execution pulse indicating data flow from trigger to action nodes, paired with a native `Pause pulse` / `Resume pulse` toggle and reduced-motion stillness.
- **Node Inspection:** Clicking or focusing a node updates the inspector drawer immediately without shifting canvas geometry (`0px` layout shift).
