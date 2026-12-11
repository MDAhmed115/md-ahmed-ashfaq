import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from "framer-motion";
import { C, SPRING, mono, display, body } from "../theme";
import data from "../data/portfolioData.json";
import Btn from "./Btn";
import { ArrowUpRightIcon, GitHubIcon, Code2Icon, ExternalLinkIcon } from "./Icons";

/*
  Each project in src/data/portfolioData.json can set:
    logo      path to a logo image, e.g. "/projects/<id>/logo.jpg"
    images    up to two screenshots, e.g. ["/projects/<id>/1.jpg"]
    flow      optional list of steps, shown instead of a screenshot
    featured  false hides it from this section (it stays in the CV)
  Missing assets fall back to a monogram logo and a styled preview frame.
*/
const initials = (t) => t.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

function Logo({ p, size = 56 }) {
  const [ok, setOk] = useState(Boolean(p.logo));
  const box = { width: size, height: size, borderRadius: 14, border: `1.5px solid ${C.ink}` };
  return ok ? (
    <img src={p.logo} alt={`${p.title} logo`} onError={() => setOk(false)} style={{ ...box, objectFit: "cover", background: C.paper }} />
  ) : (
    <div aria-hidden="true" className="flex items-center justify-center font-bold" style={{ ...box, ...display, background: C.ink, color: C.paper, fontSize: size * 0.38, boxShadow: `3px 3px 0 ${C.accent}` }}>
      {initials(p.title)}
    </div>
  );
}

function Frame({ p, n, className = "", style }) {
  const src = (p.images || [])[n - 1];
  const [ok, setOk] = useState(Boolean(src));
  if (!ok && n > 1) return null;
  return (
    <div className={`overflow-hidden rounded-2xl border bg-paper ${className}`} style={{ borderColor: C.ink, boxShadow: `6px 6px 0 ${C.ink}`, ...style }}>
      <div className="flex items-center gap-1.5 border-b px-3 py-2" style={{ borderColor: C.ink, background: C.stone }}>
        {[0, 1, 2].map((d) => <span key={d} className="h-2 w-2 rounded-full border" style={{ borderColor: C.ink, background: d === 0 ? C.accent : "transparent" }} />)}
        <span className="ml-2 truncate text-[10px]" style={mono}>{p.liveUrl ? p.liveUrl.replace(/^https?:\/\//, "") : p.title}</span>
      </div>
      {ok ? (
        <img src={src} alt={`${p.title} screenshot ${n}`} onError={() => setOk(false)} className="aspect-[19/10] w-full object-cover object-left-top" loading="lazy" />
      ) : (
        p.flow ? (
          <ol className="flex aspect-[19/10] flex-col justify-center gap-1.5 p-5 text-[11px] sm:text-xs" style={mono}>
            {p.flow.map((s, k) => (
              <li key={s} className="flex items-center gap-3">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border" style={{ borderColor: C.ink, background: k === 0 || k === p.flow.length - 1 ? C.accent : C.paper, color: k === 0 || k === p.flow.length - 1 ? C.paper : C.ink }}>{k + 1}</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        ) : (
        <div className="relative flex aspect-[19/10] flex-col items-center justify-center gap-4 p-6 text-center"
          style={{ backgroundImage: `radial-gradient(${C.line} 1.2px, transparent 1.2px)`, backgroundSize: "16px 16px" }}>
          <Logo p={p} size={72} />
          <p className="text-xl font-bold" style={display}>{p.title}</p>
          <div className="flex flex-wrap justify-center gap-1.5">
            {p.stack.slice(0, 4).map((s) => <span key={s} className="border px-2 py-0.5 text-[10px]" style={{ ...mono, borderColor: C.ink, background: C.paper }}>{s}</span>)}
          </div>
        </div>
        )
      )}
    </div>
  );
}

const item = { hidden: { opacity: 0, y: 36 }, show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 180, damping: 22 } } };

function Chapter({ p, i, total, open }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [70, -70]);
  const y2 = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [130, -130]);
  const rot = useTransform(scrollYProgress, [0, 0.5, 1], reduce ? [0, 0, 0] : [i % 2 ? 3 : -3, 0, i % 2 ? -2 : 2]);
  const flip = i % 2 === 1;
  return (
    <article ref={ref} className="relative grid min-h-[90svh] items-center gap-10 border-t py-16 md:grid-cols-12 md:gap-8" style={{ borderColor: C.ink }}>
      <motion.div
        variants={{ show: { transition: { staggerChildren: 0.09 } } }} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-18% 0px" }}
        className={`md:col-span-5 ${flip ? "md:order-2 md:col-start-8" : ""}`}
      >
        <motion.p variants={item} className="mb-4 flex items-baseline gap-3" style={mono}>
          <span className="text-5xl font-bold md:text-7xl" style={{ ...display, color: "transparent", WebkitTextStroke: `1.5px ${C.accent}` }}>{String(i + 1).padStart(2, "0")}</span>
          <span className="text-xs">/ {String(total).padStart(2, "0")} &nbsp; {p.category}, {p.year}</span>
        </motion.p>
        <motion.div variants={item} className="mb-4 flex items-center gap-4">
          <Logo p={p} />
          <h3 className="text-3xl font-bold leading-[1.02] md:text-4xl" style={display}>{p.title}</h3>
        </motion.div>
        <motion.p variants={item} className="mb-3 max-w-md text-base leading-relaxed" style={body}>{p.oneLiner}</motion.p>
        {p.note && <motion.p variants={item} className="mb-3 max-w-md border-l-2 pl-3 text-xs leading-relaxed" style={{ ...mono, borderColor: C.accent }}>{p.note}</motion.p>}
        <motion.div variants={item} className="mb-6 flex flex-wrap gap-1.5">
          {p.stack.map((s) => <span key={s} className="border px-2 py-1 text-[11px]" style={{ ...mono, borderColor: C.line, background: C.stone }}>{s}</span>)}
        </motion.div>
        <motion.div variants={item} className="flex flex-wrap gap-3">
          {p.repoUrl && <Btn solid href={p.repoUrl}><Code2Icon /> Repository</Btn>}
          {p.liveUrl && <Btn href={p.liveUrl}><ExternalLinkIcon /> Live build</Btn>}
          <Btn onClick={() => open(p)}>Architecture <ArrowUpRightIcon /></Btn>
        </motion.div>
      </motion.div>

      <div className={`relative md:col-span-6 ${flip ? "md:order-1 md:col-start-1" : "md:col-start-7"}`}>
        <motion.div style={{ y: y1, rotate: rot }} initial={{ opacity: 0, scale: 0.94 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: "-15% 0px" }} transition={{ type: "spring", stiffness: 140, damping: 20 }}>
          <Frame p={p} n={1} />
        </motion.div>
        <motion.div style={{ y: y2 }} className={`absolute -bottom-10 hidden w-[46%] md:block ${flip ? "-right-6" : "-left-6"}`}>
          <Frame p={p} n={2} />
        </motion.div>
      </div>
    </article>
  );
}

export default function Work({ open }) {
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 140, damping: 26 });
  const list = data.projects.filter((p) => p.featured !== false).slice(0, data.site?.maxFeatured ?? 99);
  return (
    <section className="px-5 pb-36 pt-16 md:px-12">
      <motion.div className="no-print fixed left-0 right-0 top-0 z-30 h-1 origin-left" style={{ scaleX: bar, background: C.accent }} />
      <h2 className="mb-2 text-5xl font-bold md:text-7xl" style={display}>Best Work</h2>
      <p className="mb-3 max-w-lg text-base" style={body}>
        Selected highlights — some of the best projects I have built so far. Tap any card to inspect the problem and architecture.
      </p>
      <p className="mb-10 max-w-lg text-sm" style={mono}>Still studying, so this list grows every semester.</p>
      {list.map((p, i) => <Chapter key={p.id} p={p} i={i} total={list.length} open={open} />)}
      <div className="mt-6 flex flex-col gap-5 border-t pt-8 md:flex-row md:items-center md:justify-between" style={{ borderColor: C.ink }}>
        <p className="max-w-md text-base" style={body}>These are my top picks, not everything I have built. The rest, including experiments and course work, lives on my GitHub profile.</p>
        <Btn solid href={data.profile.github}><GitHubIcon /> View all projects on GitHub <ArrowUpRightIcon /></Btn>
      </div>
    </section>
  );
}
