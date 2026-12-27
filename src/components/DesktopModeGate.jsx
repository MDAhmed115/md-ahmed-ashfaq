import React, { useEffect, useState } from "react";
import { Monitor } from "lucide-react";

function isMobileBrowserWithoutDesktopMode() {
  if (typeof window === "undefined") return false;
  const ua = navigator.userAgent || "";
  const isMobileUA = /Android|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
  const isCoarsePointer = window.matchMedia?.("(pointer: coarse)")?.matches;
  const isNarrow = window.innerWidth < 900;
  return (isMobileUA || isCoarsePointer) && isNarrow;
}

/**
 * Prompts mobile users to enable Desktop mode if they turned it off
 * or if their browser ignored the 1280px viewport meta tag.
 * Hidden automatically on desktops, laptops, and mobile Desktop mode.
 */
export default function DesktopModeGate() {
  const [needsDesktop, setNeedsDesktop] = useState(false);

  useEffect(() => {
    const check = () => setNeedsDesktop(isMobileBrowserWithoutDesktopMode());
    check();
    window.addEventListener("resize", check);
    window.addEventListener("orientationchange", check);
    return () => {
      window.removeEventListener("resize", check);
      window.removeEventListener("orientationchange", check);
    };
  }, []);

  if (!needsDesktop) return null;

  return (
    <div
      className="no-print fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#06080b] px-7 text-center select-none"
      role="dialog"
      aria-label="Enable Desktop Mode"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(235, 118, 66, 0.14) 0%, rgba(12, 16, 22, 0.12) 45%, rgba(6, 8, 11, 1) 80%)",
        }}
      />

      <div className="relative z-10 flex max-w-sm flex-col items-center">
        <img
          src="/assets/logo-aa.jpg"
          alt="Room 115 Logo"
          className="splash-logo-mask h-24 w-24 object-contain"
          draggable="false"
        />

        <div className="mt-6 flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-amber-300/75 bg-black/70 shadow-[0_0_24px_rgba(245,190,85,0.2)]">
          <Monitor className="h-7 w-7 text-amber-300" />
        </div>

        <h2
          className="mt-5 text-3xl tracking-[0.12em] text-amber-200 uppercase"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Enable Desktop Mode
        </h2>

        <p
          className="mt-2.5 text-sm leading-relaxed text-slate-200"
          style={{ fontFamily: "var(--font-body)" }}
        >
          Please enable <strong className="text-amber-200">Desktop site / Desktop mode</strong> in your browser menu to use the interactive Room 115 portfolio properly.
        </p>

        <div
          className="mt-5 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-left text-xs leading-relaxed text-slate-300"
          style={{ fontFamily: "var(--font-body)" }}
        >
          <p>1. Tap your browser menu (⋮ or AA)</p>
          <p>2. Turn on <strong className="text-amber-100">Desktop site</strong></p>
          <p>3. Wait for Room 115 to reload</p>
        </div>
      </div>
    </div>
  );
}
