import React, { useRef } from "react";
import { motion } from "framer-motion";
import { C, mono, display, body } from "../theme";
import Btn from "./Btn";
import data from "../data/portfolioData.json";

const BADGES = [
  { t: "C++17 / Qt 6", r: -7, x: "4%", y: "8%", fill: C.ink, fg: C.paper },
  { t: "x86 ASM", r: 6, x: "30%", y: "4%", fill: C.accent, fg: C.paper },
  { t: "QuickBooks x 14", r: -3, x: "58%", y: "10%", fill: C.stone, fg: C.ink },
  { t: "FAST-NUCES '29", r: 8, x: "10%", y: "52%", fill: C.paper, fg: C.ink },
  { t: "n8n + Gemini", r: -6, x: "40%", y: "50%", fill: C.ink, fg: C.paper },
];

function Actions({ go, className = "" }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <Btn solid onClick={() => go("work")}>See the work</Btn>
      <Btn onClick={() => go("cv")}>Open CV</Btn>
    </div>
  );
}

export default function Hero({ go }) {
  const zone = useRef(null);
  const p = data.profile;
  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden border-b px-5 pb-32 pt-16 md:px-12" style={{ borderColor: C.line }}>
      {/* Badge stage: its own zone above the name, so badges can never cover the text */}
      <div ref={zone} className="no-print relative mb-6 h-36 shrink-0 sm:h-40 md:h-44">
        {BADGES.map((b, i) => (
          <motion.div
            key={b.t} drag dragConstraints={zone} dragElastic={0.2}
            dragTransition={{ bounceStiffness: 260, bounceDamping: 18 }}
            whileDrag={{ scale: 1.1, rotate: 0, zIndex: 20 }}
            whileHover={{ scale: 1.05 }}
            initial={{ rotate: b.r, y: -30, opacity: 0 }}
            animate={{ rotate: b.r, y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.15 + i * 0.07 }}
            className={`absolute max-w-[46%] cursor-grab touch-none ${b.fill === C.ink ? "dk-move" : ""} select-none whitespace-nowrap rounded-full border px-3 py-1.5 text-[11px] sm:px-4 sm:py-2 sm:text-sm`}
            style={{ ...mono, left: b.x, top: b.y, background: b.fill, color: b.fg, borderColor: C.ink }}
          >{b.t}</motion.div>
        ))}
      </div>

      <div className="relative mt-auto grid items-end gap-8 md:grid-cols-[minmax(0,1fr)_clamp(15rem,25vw,21rem)] md:gap-10">
        <div className="min-w-0">
          <p className="mb-4 text-sm md:text-base" style={{ ...mono, color: C.accent }}>{p.handle}</p>
          <h1 className="hero-name font-bold leading-[0.9] tracking-tight" style={{ ...display, color: C.ink }}>
            MUHAMMED<br />AHMED<br />ASHFAQ
          </h1>
          <p className="mt-6 max-w-md text-base md:text-lg" style={body}>{p.headline}</p>
          <Actions go={go} className="mt-6 md:hidden" />
        </div>

        <div className="order-first flex flex-col items-start gap-6 md:order-none md:items-end">
          <motion.figure
            initial={{ opacity: 0, y: 24, rotate: 4 }} animate={{ opacity: 1, y: 0, rotate: 2 }}
            whileHover={{ rotate: 0, scale: 1.02 }} transition={{ type: "spring", stiffness: 200, damping: 18, delay: 0.25 }}
            className="no-print m-0 w-28 sm:w-36 md:w-full"
          >
            <img
              src="/portfolio-pic.jpg" alt="Portrait of Muhammed Ahmed Ashfaq"
              className="aspect-square w-full rounded-3xl object-cover"
              style={{ border: `3px solid ${C.accent}`, boxShadow: `6px 6px 0 ${C.ink}` }}
              width="288" height="288" draggable="false"
            />
          </motion.figure>
          <Actions go={go} className="hidden md:flex" />
        </div>
      </div>
    </section>
  );
}
