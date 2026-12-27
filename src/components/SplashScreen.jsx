import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function SplashScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Preload key visual assets in parallel with the loading animation
    const assetsToPreload = ["/assets/logo-aa.jpg", "/assets/room-115.jpg"];
    assetsToPreload.forEach((src) => {
      const img = new Image();
      img.src = src;
    });

    const start = performance.now();
    const duration = 2200; // smooth 2.2s reveal
    let rafId;

    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      // Ease out cubic with a brief tactile pause near 82%
      const eased =
        t < 0.75
          ? (t / 0.75) * 0.84
          : 0.84 + ((t - 0.75) / 0.25) * 0.16;
      const pct = Math.min(100, Math.round(eased * 100));
      setProgress(pct);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => onComplete(), 380);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#06080b] px-6 select-none"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } }}
    >
      {/* Subtle radial ambient glow behind logo */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 44%, rgba(235, 118, 66, 0.14) 0%, rgba(15, 22, 32, 0.08) 38%, rgba(6, 8, 11, 1) 74%)",
        }}
      />

      {/* Logo container */}
      <motion.div
        className="relative flex flex-col items-center"
        initial={{ opacity: 0, scale: 0.92, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="relative h-36 w-36 sm:h-44 sm:w-44 md:h-48 md:w-48">
          <img
            src="/assets/logo-aa.jpg"
            alt="AA Logo"
            className="h-full w-full object-contain splash-logo-mask"
            draggable="false"
          />
          {/* Breathing warm halo */}
          <motion.div
            className="pointer-events-none absolute -inset-4 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(242, 128, 72, 0.18) 0%, transparent 70%)",
            }}
            animate={{ opacity: [0.45, 0.85, 0.45], scale: [0.96, 1.04, 0.96] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        {/* Title & subtitle */}
        <motion.div
          className="mt-5 text-center"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
        >
          <p
            className="text-2xl sm:text-3xl tracking-[0.22em] text-[#f2ece4] uppercase"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Room 115
          </p>
          <p
            className="mt-1.5 text-xs sm:text-sm tracking-[0.16em] text-[#a5b0bd] uppercase"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Muhammed Ahmed Ashfaq
          </p>
        </motion.div>

        {/* Loading bar */}
        <motion.div
          className="mt-9 w-64 sm:w-72 md:w-80"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.3 }}
        >
          <div className="relative h-[4px] w-full overflow-hidden rounded-full bg-[#1a2029] shadow-[inset_0_1px_2px_rgba(0,0,0,0.8)]">
            <div
              className="h-full rounded-full transition-[width] duration-75 ease-out"
              style={{
                width: `${progress}%`,
                background:
                  "linear-gradient(90deg, #b8522e 0%, #f0884f 55%, #ffd29d 100%)",
                boxShadow: "0 0 14px rgba(240, 136, 79, 0.65)",
              }}
            />
          </div>

          <div
            className="mt-3 flex items-center justify-between text-xs tracking-[0.12em] text-[#8b98a8] uppercase"
            style={{ fontFamily: "var(--font-body)" }}
          >
            <span>
              {progress < 40
                ? "Initializing..."
                : progress < 85
                ? "Loading Room 115..."
                : "Ready"}
            </span>
            <span className="text-[#d9a477] tabular-nums">{progress}%</span>
          </div>

          <p
            className="mt-5 text-center text-[11px] tracking-[0.08em] text-[#8b98a8] uppercase"
            style={{ fontFamily: "var(--font-body)" }}
          >
            On mobile? Please use Desktop mode for the best experience
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
