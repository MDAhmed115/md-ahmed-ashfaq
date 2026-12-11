import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { C, mono, display, body } from "../theme";
import Btn from "./Btn";
import { XIcon, Code2Icon, ExternalLinkIcon } from "./Icons";

const Block = ({ k, children }) => (
  <div>
    <p className="mb-2 text-xs" style={{ ...mono, color: C.accent }}>{k}</p>
    <p className="text-[15px] leading-relaxed">{children}</p>
  </div>
);

export default function Drawer({ project, close }) {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(min-width: 768px)");
    const f = () => setWide(m.matches); f();
    m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, []);
  useEffect(() => {
    if (!project) return;
    const k = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [project, close]);
  const hidden = wide ? { x: "100%" } : { y: "100%" };
  const shown = wide ? { x: 0 } : { y: 0 };
  return (
    <AnimatePresence>
      {project && (
        <>
          <motion.div className="no-print fixed inset-0 z-40" style={{ background: "rgba(10,10,11,0.45)" }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} />
          <motion.aside
            role="dialog" aria-modal="true" aria-label={project.title}
            className="no-print fixed bottom-0 right-0 z-50 flex max-h-[88svh] w-full flex-col overflow-y-auto border-t md:top-0 md:max-h-none md:w-[34rem] md:border-l md:border-t-0"
            style={{ background: C.paper, borderColor: C.ink }}
            initial={hidden} animate={shown} exit={hidden} transition={{ type: "spring", stiffness: 330, damping: 36 }}
            drag={wide ? false : "y"} dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0, bottom: 0.6 }}
            onDragEnd={(_, i) => i.offset.y > 110 && close()}
          >
            <div className="mx-auto mt-3 h-1 w-10 rounded-full md:hidden" style={{ background: C.line }} />
            <div className="flex items-start justify-between gap-4 p-6 pb-4 md:p-8">
              <div>
                <p className="mb-2 text-xs" style={{ ...mono, color: C.accent }}>{project.category}, {project.year}</p>
                <h3 className="text-3xl font-bold leading-tight" style={display}>{project.title}</h3>
              </div>
              <button onClick={close} aria-label="Close" className="border p-2 transition-colors hover:bg-ink hover:text-paper" style={{ borderColor: C.ink }}><XIcon /></button>
            </div>
            <div className="space-y-6 px-6 pb-8 md:px-8" style={body}>
              {project.note && <Block k="Why it matters to me">{project.note}</Block>}
              <Block k="Problem">{project.problem}</Block>
              <Block k="System architecture">{project.architecture}</Block>
              <Block k="Result">{project.impact}</Block>
              <div>
                <p className="mb-2 text-xs" style={{ ...mono, color: C.accent }}>Tech stack</p>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((s) => <span key={s} className="border px-2 py-1 text-xs" style={{ ...mono, borderColor: C.line, background: C.stone }}>{s}</span>)}
                </div>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                {project.repoUrl && <Btn solid href={project.repoUrl}><Code2Icon /> Source Code</Btn>}
                {project.liveUrl && <Btn href={project.liveUrl}><ExternalLinkIcon /> Live Demo</Btn>}
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
