/**
 * Spotlight Reveal Physics on a single full-bleed <canvas> inside the hero section.
 * Composites `/images/front.jpg` (studio portrait) with `/images/back.jpg` (S-07 Tactical Unit HUD)
 * inside a feathered radial flashlight buffer tracked with smooth exponential interpolation (lerp).
 */
export function initHeroSpotlight(heroConfig = {}) {
  const hero = document.querySelector(".hero--spotlight");
  const canvas = document.getElementById("hero-spotlight-canvas");
  if (!hero || !canvas) return () => {};

  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  const motionQuery =
    typeof window !== "undefined" && window.matchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;
  let prefersReduced = Boolean(motionQuery && motionQuery.matches);
  let isHeroVisible = true;
  let isPageHidden = typeof document !== "undefined" && document.hidden;

  const frontImg = new Image();
  const backImg = new Image();
  frontImg.src = heroConfig.frontImage || "/images/front.jpg";
  backImg.src = heroConfig.backImage || "/images/back.jpg";

  const spotCanvas = document.createElement("canvas");
  const spotCtx = spotCanvas.getContext("2d");

  let targetX = 0.42;
  let targetY = 0.33;
  let currentX = 0.42;
  let currentY = 0.33;
  let hasInteracted = false;
  let rafId = null;

  function computeCoverRect(imgW, imgH, boxW, boxH, posX = 0.68, posY = 0.22) {
    if (!imgW || !imgH || !boxW || !boxH) return { dx: 0, dy: 0, dw: 0, dh: 0 };
    const imgRatio = imgW / imgH;
    const boxRatio = boxW / boxH;
    let drawW;
    let drawH;
    if (boxRatio > imgRatio) {
      drawW = boxW;
      drawH = boxW / imgRatio;
    } else {
      drawH = boxH;
      drawW = boxH * imgRatio;
    }
    const dx = (boxW - drawW) * posX;
    const dy = (boxH - drawH) * posY;
    return { dx, dy, dw: drawW, dh: drawH };
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.max(1, Math.round(rect.width * dpr));
    const h = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      spotCanvas.width = w;
      spotCanvas.height = h;
    }
    renderFrame();
  }

  function renderFrame() {
    const w = canvas.width;
    const h = canvas.height;
    if (!w || !h) return;

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#080d0e";
    ctx.fillRect(0, 0, w, h);

    const isMobile = window.innerWidth < 1024;
    const posX = isMobile ? 0.5 : 0.68;
    const posY = isMobile ? 0.08 : 0.22;

    if (frontImg.complete && frontImg.naturalWidth > 0) {
      const fr = computeCoverRect(frontImg.naturalWidth, frontImg.naturalHeight, w, h, posX, posY);
      ctx.drawImage(frontImg, fr.dx, fr.dy, fr.dw, fr.dh);
    }

    if (backImg.complete && backImg.naturalWidth > 0 && spotCtx) {
      const br = computeCoverRect(backImg.naturalWidth, backImg.naturalHeight, w, h, posX, posY);
      spotCtx.globalCompositeOperation = "source-over";
      spotCtx.clearRect(0, 0, w, h);
      spotCtx.drawImage(backImg, br.dx, br.dy, br.dw, br.dh);

      const cx = currentX * w;
      const cy = currentY * h;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const radius = (isMobile ? 165 : 275) * dpr;

      const grad = spotCtx.createRadialGradient(cx, cy, 0, cx, cy, radius);
      grad.addColorStop(0, "rgba(0,0,0,1)");
      grad.addColorStop(0.35, "rgba(0,0,0,0.92)");
      grad.addColorStop(0.7, "rgba(0,0,0,0.34)");
      grad.addColorStop(1, "rgba(0,0,0,0)");

      spotCtx.globalCompositeOperation = "destination-in";
      spotCtx.fillStyle = grad;
      spotCtx.fillRect(0, 0, w, h);

      ctx.drawImage(spotCanvas, 0, 0);
    }
  }

  function shouldAnimate() {
    return !prefersReduced && isHeroVisible && !isPageHidden;
  }

  function startLoop() {
    if (!rafId && shouldAnimate()) {
      rafId = window.requestAnimationFrame(step);
    }
  }

  function stopLoop() {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  const step = (time) => {
    rafId = null;
    if (!shouldAnimate()) return;

    if (!hasInteracted) {
      targetX = 0.42 + Math.sin(time * 0.0011) * 0.038;
      targetY = 0.33 + Math.cos(time * 0.00085) * 0.028;
    }

    currentX += (targetX - currentX) * 0.14;
    currentY += (targetY - currentY) * 0.14;
    renderFrame();

    rafId = window.requestAnimationFrame(step);
  };

  const updatePointer = (clientX, clientY) => {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    hasInteracted = true;
    targetX = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    targetY = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
    if (prefersReduced) {
      currentX = targetX;
      currentY = targetY;
      renderFrame();
    }
  };

  const handlePointerMove = (e) => updatePointer(e.clientX, e.clientY);
  const handlePointerLeave = () => {
    hasInteracted = false;
    targetX = 0.42;
    targetY = 0.33;
  };
  const handleTouchMove = (e) => {
    if (e.touches.length) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
  };

  const handleVisibilityChange = () => {
    isPageHidden = document.hidden;
    if (shouldAnimate()) startLoop();
    else stopLoop();
  };

  const handleMotionChange = (e) => {
    prefersReduced = e.matches;
    if (shouldAnimate()) startLoop();
    else stopLoop();
  };

  let observer = null;
  if (typeof IntersectionObserver !== "undefined") {
    observer = new IntersectionObserver(
      (entries) => {
        isHeroVisible = entries.some((entry) => entry.isIntersecting);
        if (shouldAnimate()) startLoop();
        else stopLoop();
      },
      { threshold: 0.01 }
    );
    observer.observe(hero);
  }

  hero.addEventListener("pointermove", handlePointerMove, { passive: true });
  hero.addEventListener("pointerleave", handlePointerLeave, { passive: true });
  hero.addEventListener("touchmove", handleTouchMove, { passive: true });
  frontImg.addEventListener("load", resize);
  backImg.addEventListener("load", renderFrame);
  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", handleVisibilityChange);
  if (motionQuery && motionQuery.addEventListener) {
    motionQuery.addEventListener("change", handleMotionChange);
  }

  resize();
  startLoop();

  return () => {
    stopLoop();
    if (observer) observer.disconnect();
    hero.removeEventListener("pointermove", handlePointerMove);
    hero.removeEventListener("pointerleave", handlePointerLeave);
    hero.removeEventListener("touchmove", handleTouchMove);
    frontImg.removeEventListener("load", resize);
    backImg.removeEventListener("load", renderFrame);
    window.removeEventListener("resize", resize);
    document.removeEventListener("visibilitychange", handleVisibilityChange);
    if (motionQuery && motionQuery.removeEventListener) {
      motionQuery.removeEventListener("change", handleMotionChange);
    }
  };
}
