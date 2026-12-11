import React from "react";
import { motion } from "framer-motion";
import { C, SPRING, mono, display, body, host } from "../theme";
import data from "../data/portfolioData.json";

export default function Stack() {
  const S = data.skills;
  const groups = [["Languages", S.languages], ["Frameworks", S.frameworks], ["Systems & tools", S.systemsAndTools]];
  return (
    <section className="px-5 pb-36 pt-16 md:px-12">
      <h2 className="mb-3 text-5xl font-bold md:text-7xl" style={display}>Stack & Experience</h2>
      <p className="mb-10 max-w-lg text-sm" style={mono}>Selected highlights, still growing: I am currently studying.</p>
      <div className="mb-14 grid gap-px border md:grid-cols-3" style={{ background: C.line, borderColor: C.line }}>
        {groups.map(([k, list]) => (
          <div key={k} className="p-6" style={{ background: C.stone }}>
            <p className="mb-4 text-lg font-bold" style={display}>{k}</p>
            <div className="flex flex-wrap gap-1.5">
              {list.map((s) => (
                <motion.span key={s} whileHover={{ y: -3, background: C.accent, color: C.paper }} whileTap={{ scale: 0.92 }} transition={SPRING}
                  className="cursor-default border px-2 py-1 text-xs" style={{ ...mono, borderColor: C.line, background: C.paper }}>{s}</motion.span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <ol className="border-t" style={{ borderColor: C.ink }}>
        {data.experience.map((e) => (
          <li key={e.role} className="grid gap-3 border-b py-7 md:grid-cols-[10rem_1fr_auto] md:gap-8" style={{ borderColor: C.line }}>
            <p className="text-sm" style={{ ...mono, color: C.accent }}>{e.period}</p>
            <div style={body}>
              <h3 className="text-xl font-bold leading-snug" style={display}>{e.role}</h3>
              {e.organization && <p className="mb-2 text-sm font-semibold">{e.organization}</p>}
              <p className="mt-2 max-w-xl text-[15px] leading-relaxed">{e.summary}</p>
            </div>
            <div className="flex flex-col gap-1 text-xs md:items-end" style={mono}>
              {e.evidence.map((u) => <a key={u} href={u} target="_blank" rel="noreferrer" className="underline decoration-1 underline-offset-4">{host(u).split("/").slice(-1)[0]}</a>)}
            </div>
          </li>
        ))}
      </ol>

      <h3 className="mb-4 mt-16 text-3xl font-bold" style={display}>Education</h3>
      <ol className="border-t" style={{ borderColor: C.ink }}>
        {data.education.map((e) => (
          <li key={e.school} className="grid gap-3 border-b py-7 md:grid-cols-[10rem_1fr] md:gap-8" style={{ borderColor: C.line }}>
            <p className="text-sm" style={{ ...mono, color: C.accent }}>{e.period}</p>
            <div style={body}>
              <h4 className="text-xl font-bold leading-snug" style={display}>{e.school}</h4>
              <p className="text-sm font-semibold">{e.degree}</p>
              <p className="mt-2 max-w-xl text-[15px] leading-relaxed">{e.details}</p>
            </div>
          </li>
        ))}
      </ol>

      <h3 className="mb-4 mt-16 text-3xl font-bold" style={display}>Leadership</h3>
      <ol className="border-t" style={{ borderColor: C.ink }}>
        {data.activities.map((a) => (
          <li key={a.role} className="grid gap-2 border-b py-5 md:grid-cols-[10rem_1fr] md:gap-8" style={{ borderColor: C.line }}>
            <p className="text-sm" style={{ ...mono, color: C.accent }}>{a.period}</p>
            <p style={body}><span className="font-semibold">{a.role}</span>, {a.org}</p>
          </li>
        ))}
      </ol>

      <h3 className="mb-4 mt-16 text-3xl font-bold" style={display}>Workshops & courses</h3>
      <ol className="border-t" style={{ borderColor: C.ink }}>
        {data.certifications.map((c) => (
          <li key={c.title} className="grid gap-2 border-b py-5 md:grid-cols-[10rem_1fr] md:gap-8" style={{ borderColor: C.line }}>
            <p className="text-sm" style={{ ...mono, color: C.accent }}>{c.period}</p>
            <p style={body}><span className="font-semibold">{c.title}</span>, {c.org}</p>
          </li>
        ))}
      </ol>

      <h3 className="mb-4 mt-16 text-3xl font-bold" style={display}>Hobbies</h3>
      <ul className="grid gap-px border md:grid-cols-2" style={{ background: C.line, borderColor: C.line }}>
        {data.hobbies.map((h) => (
          <li key={h.name} className="p-6" style={{ background: C.stone }}>
            <p className="mb-2 text-lg font-bold" style={display}>{h.name}</p>
            <p className="text-[15px] leading-relaxed" style={body}>{h.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
