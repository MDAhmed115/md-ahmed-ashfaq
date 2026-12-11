import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { C } from "../theme";

/* Fixed full-page dot matrix: dots push away from the cursor/finger,
   and a click or tap sends a ring that spreads them out even more. */
export default function DotBackground() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const cv = ref.current, ctx = cv.getContext("2d");
    const pt = { x: -999, y: -999 };
    const waves = [];
    let w = 0, h = 0, gap = 22, raf;
    const fit = () => {
      const d = window.devicePixelRatio || 1;
      w = window.innerWidth; h = window.innerHeight;
      cv.width = w * d; cv.height = h * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
      gap = w < 640 ? 18 : 22;
    };
    const move = (e) => { const t = e.touches ? e.touches[0] : e; pt.x = t.clientX; pt.y = t.clientY; };
    const leave = () => { pt.x = pt.y = -999; };
    const down = (e) => { const t = e.touches ? e.touches[0] : e; waves.push({ x: t.clientX, y: t.clientY, t: performance.now() }); };
    const LIFE = 1500, SPEED = 0.65, BAND = 80;
    const draw = () => {
      const now = performance.now();
      for (let i = waves.length - 1; i >= 0; i--) if (now - waves[i].t > LIFE) waves.splice(i, 1);
      ctx.clearRect(0, 0, w, h);
      const R = 130;
      for (let y = gap / 2; y < h; y += gap)
        for (let x = gap / 2; x < w; x += gap) {
          let px = x, py = y, size = 1.1, hot = 0;
          const dx = x - pt.x, dy = y - pt.y, d = Math.hypot(dx, dy);
          if (d < R && d > 0) { const k = 1 - d / R, push = k * k * 9; px += (dx / d) * push; py += (dy / d) * push; size += k * 2.6; hot = Math.max(hot, k); }
          for (const wv of waves) {
            const age = now - wv.t, r = age * SPEED, amp = 1 - age / LIFE;
            const wx = x - wv.x, wy = y - wv.y, wd = Math.hypot(wx, wy), off = Math.abs(wd - r);
            if (off < BAND && wd > 0) {
              const f = (1 - off / BAND) * amp;
              px += (wx / wd) * f * 26; py += (wy / wd) * f * 26; size += f * 2.8; hot = Math.max(hot, f);
            }
          }
          ctx.fillStyle = hot > 0.05 ? C.accent : C.line;
          ctx.beginPath(); ctx.arc(px, py, size, 0, 6.2832); ctx.fill();
        }
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    fit(); draw();
    window.addEventListener("resize", fit);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("touchmove", move, { passive: true });
    window.addEventListener("pointerdown", down, { passive: true });
    window.addEventListener("touchend", leave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", fit);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("touchmove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("touchend", leave);
    };
  }, [reduce]);
  return <canvas ref={ref} aria-hidden="true" className="no-print pointer-events-none fixed inset-0 z-0 h-full w-full" />;
}
