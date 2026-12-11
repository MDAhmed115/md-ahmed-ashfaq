import React from "react";
import { motion } from "framer-motion";
import { C, body } from "../theme";

export const VIEWS = [
  { id: "overview", label: "Overview" },
  { id: "work", label: "Work" },
  { id: "stack", label: "Stack & Experience" },
  { id: "cv", label: "CV" },
];

export default function Dock({ view, setView }) {
  return (
    <nav aria-label="Sections" className="no-print fixed inset-x-0 bottom-4 z-30 flex justify-center px-3">
      <motion.div initial={{ y: 80 }} animate={{ y: 0 }} transition={{ type: "spring", stiffness: 240, damping: 20, delay: 0.4 }}
        className="cursor-link flex max-w-full gap-1 rounded-full border p-1.5" style={{ background: C.paper, borderColor: C.ink, boxShadow: `0 3px 0 ${C.ink}` }}>
        {VIEWS.map((v) => {
          const on = view === v.id;
          return (
            <button key={v.id} onClick={() => setView(v.id)} aria-current={on ? "page" : undefined}
              className={`relative whitespace-nowrap rounded-full px-3 py-2.5 text-[12.5px] font-semibold md:px-5 md:text-sm ${on ? "dk-link" : "cursor-link"}`}
              style={{ ...body, color: on ? C.paper : C.ink }}>
              {on && <motion.span layoutId="dock-pill" transition={{ type: "spring", stiffness: 500, damping: 34 }} className="absolute inset-0 rounded-full" style={{ background: C.ink }} />}
              <span className="relative">{v.label}</span>
            </button>
          );
        })}
      </motion.div>
    </nav>
  );
}
