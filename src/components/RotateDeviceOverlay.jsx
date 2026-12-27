import React from "react";
import { motion } from "framer-motion";
import { RotateCw } from "lucide-react";

/**
 * Shown strictly on portrait mobile devices via CSS media query
 * (.rotate-device-overlay in index.css) so desktop & landscape screens
 * render Room 115 completely uninterrupted.
 */
export default function RotateDeviceOverlay() {
  return (
    <div
      className="rotate-device-overlay no-print fixed inset-0 z-[200] flex-col items-center justify-center bg-[#06080b] px-8 text-center select-none"
      role="dialog"
      aria-label="Rotate your device to landscape mode"
    >
      {/* Subtle warm radial ambient glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(235, 118, 66, 0.14) 0%, rgba(12, 16, 22, 0.12) 45%, rgba(6, 8, 11, 1) 80%)",
        }}
      />

      <div className="relative z-10 flex max-w-xs flex-col items-center">
        {/* AA Logo */}
        <img
          src="/assets/logo-aa.jpg"
          alt="Room 115 Logo"
          className="splash-logo-mask h-24 w-24 object-contain"
          draggable="false"
        />

        {/* Animated rotating phone silhouette */}
        <motion.div
          className="mt-6 flex h-16 w-10 items-center justify-center rounded-[8px] border-2 border-amber-300/80 bg-black/60 shadow-[0_0_24px_rgba(245,190,85,0.22)]"
          animate={{ rotate: [0, 0, -90, -90, 0] }}
          transition={{
            duration: 2.8,
            repeat: Infinity,
            ease: "easeInOut",
            times: [0, 0.25, 0.55, 0.85, 1],
          }}
        >
          <RotateCw className="h-4 w-4 text-amber-300" />
        </motion.div>

        <h2
          className="mt-6 text-3xl tracking-[0.14em] text-amber-200 uppercase"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Rotate Your Phone
        </h2>

        <p
          className="mt-2.5 text-xs leading-relaxed text-slate-300"
          style={{ fontFamily: "var(--font-body)" }}
        >
          Room 115 is designed for landscape mode on mobile. Turn your device sideways to unlock the door and explore the room.
        </p>
      </div>
    </div>
  );
}
