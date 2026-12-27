import React, { useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Printer,
  Mail,
  MapPin,
  Github,
  Linkedin,
  ExternalLink,
  FileText,
} from "lucide-react";
import data from "../data/portfolioData.json";
import { playFolderOpen, playFolderClose } from "../utils/sound";

const host = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "") + new URL(url).pathname.replace(/\/$/, "");
  } catch {
    return url;
  }
};

const SectionHeading = ({ children }) => (
  <h2
    className="mb-2 mt-4 border-b border-[#0a0a0b] pb-1 text-[13px] font-bold tracking-[0.04em] text-[#0a0a0b]"
    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
  >
    {children}
  </h2>
);

const Row = ({ left, right, children }) => (
  <div className="cv-item mb-2">
    <div className="flex justify-between gap-4">
      <p className="font-bold text-[#0a0a0b]">{left}</p>
      <p className="shrink-0 text-right font-mono text-[11px] text-[#2b2b2b]">{right}</p>
    </div>
    {children}
  </div>
);

function CleanCVDocument() {
  const p = data.profile;
  const S = data.skills;
  const projects = (data.projects || []).filter((x) => x.featured !== false);

  return (
    <article
      className="w-full bg-white text-[12.6px] leading-[1.48] text-[#0a0a0b]"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      {/* Header */}
      <header className="flex items-start justify-between gap-5">
        <div className="min-w-0">
          <h1
            className="text-3xl font-bold leading-none tracking-[-0.01em] text-[#0a0a0b] sm:text-4xl"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {p.name}
          </h1>
          <p className="mt-1.5 font-mono text-[11.5px] font-medium tracking-[0.04em] text-[#262626]">
            {p.handle.replace(/[</>]/g, "")}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-[#1a1a1a]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3 w-3 shrink-0" /> {p.location}
            </span>
            <a href={`mailto:${p.email}`} className="inline-flex items-center gap-1.5 hover:underline">
              <Mail className="h-3 w-3 shrink-0" /> {p.email}
            </a>
            <a href={p.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:underline">
              <Linkedin className="h-3 w-3 shrink-0" /> {host(p.linkedin)}
            </a>
            <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:underline">
              <Github className="h-3 w-3 shrink-0" /> {host(p.github)}
            </a>
          </div>
        </div>
        <img
          src="/cv-pic.jpg"
          alt={`Portrait of ${p.name}`}
          className="h-20 w-20 shrink-0 rounded-xl border border-[#0a0a0b] object-cover"
        />
      </header>

      {/* Summary */}
      <section>
        <SectionHeading>Summary</SectionHeading>
        <p className="text-[#141414]">{p.bio}</p>
      </section>

      {/* Education */}
      <section>
        <SectionHeading>Education</SectionHeading>
        {data.education.map((e) => (
          <Row key={e.school} left={e.school} right={e.period}>
            <p className="text-[#141414]">{e.degree}</p>
            <p className="text-[#262626]">{e.details}</p>
          </Row>
        ))}
      </section>

      {/* Experience */}
      <section>
        <SectionHeading>Experience</SectionHeading>
        {data.experience.map((e) => (
          <Row
            key={e.role}
            left={`${e.role}${e.organization ? `, ${e.organization}` : ""}`}
            right={e.period}
          >
            <p className="text-[#1c1c1c]">{e.summary}</p>
          </Row>
        ))}
      </section>

      {/* Best Projects */}
      <section>
        <SectionHeading>Best Projects</SectionHeading>
        {projects.map((x) => (
          <div key={x.id} className="cv-item mb-2.5">
            <p className="text-[#141414]">
              <span className="font-bold text-[#0a0a0b]">{x.title}</span> ({x.year}). {x.oneLiner}{" "}
              {x.impact}
            </p>
            <p className="font-mono text-[10.5px] text-[#333]">
              {x.stack.join(", ")} | {x.repoUrl ? host(x.repoUrl) : "n8n workflow"}
              {x.liveUrl ? ` | ${host(x.liveUrl)}` : ""}
            </p>
          </div>
        ))}
      </section>

      {/* Skills */}
      <section className="cv-item">
        <SectionHeading>Skills</SectionHeading>
        <p><b>Languages:</b> {S.languages.join(", ")}</p>
        <p><b>Frameworks:</b> {S.frameworks.join(", ")}</p>
        <p><b>Tools:</b> {S.systemsAndTools.join(", ")}</p>
        {S.design && <p><b>Design:</b> {S.design.join(", ")}</p>}
      </section>

      {/* Leadership */}
      <section>
        <SectionHeading>Leadership</SectionHeading>
        {data.activities.map((a) => (
          <Row key={a.role} left={`${a.role}, ${a.org}`} right={a.period} />
        ))}
      </section>

      {/* Workshops & Courses */}
      <section>
        <SectionHeading>Workshops & Courses</SectionHeading>
        {data.certifications.map((x) => (
          <Row key={x.title} left={`${x.title}, ${x.org}`} right={x.period} />
        ))}
      </section>

      {/* Hobbies */}
      <section className="cv-item">
        <SectionHeading>Hobbies</SectionHeading>
        {data.hobbies.map((h) => (
          <p key={h.name}><b>{h.name}:</b> {h.detail}</p>
        ))}
      </section>
    </article>
  );
}

/**
 * Interactive CV Folder:
 * - Plays folder-open sound on open & folder-close sound on close (no paper rustle on open!)
 * - Shows the exact old website A4 CV cleanly inside the folder alongside a dark Display Pane
 * - Prints ONLY the spotless headerless/footerless A4 CV via dedicated `.cv-print-only` sheet!
 */
export default function CVFolderModal({ onClose }) {
  const p = data.profile;

  const handleClose = useCallback(() => {
    playFolderClose(false);
    onClose?.();
  }, [onClose]);

  useEffect(() => {
    playFolderOpen(false);
    const onKey = (e) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handleClose]);

  return (
    <>
      {/* Dedicated spotless multi-page A4 print sheet — hidden on screen, ONLY visible when printing / saving PDF */}
      <div className="cv-print-only">
        <table className="cv-print-table">
          <thead>
            <tr>
              <td style={{ height: "11mm" }} />
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: "0 13mm" }}>
                <CleanCVDocument />
              </td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <td style={{ height: "11mm" }} />
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Screen interactive modal (completely hidden during printing!) */}
      <motion.div
        className="no-print fixed inset-0 z-[100] flex flex-col bg-[#050608]/94 p-3 sm:p-5 md:p-6 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.28 }}
      >
        {/* Top Toolbar */}
        <div className="mx-auto flex w-full max-w-[1380px] flex-wrap items-center justify-between gap-3 pb-3">
          <button
            type="button"
            onClick={handleClose}
            className="font-heading flex items-center gap-2 rounded-full border border-amber-300/45 bg-black/85 px-4 py-2 text-sm sm:text-base tracking-[0.1em] text-amber-200 uppercase shadow-lg transition hover:border-amber-200 hover:bg-amber-400/15 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Desk</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="font-heading flex items-center gap-2 rounded-full border border-amber-300/75 bg-amber-400/20 px-5 py-2 text-sm sm:text-base tracking-[0.1em] text-amber-200 uppercase shadow-lg transition hover:bg-amber-400/30 hover:text-white"
          >
            <Printer className="h-4 w-4" />
            <span>Print / Save as PDF</span>
          </button>
        </div>

        {/* Main Spread: Exact A4 White CV Sheet (LEFT) + Dark Floating Display Pane (RIGHT) */}
        <div className="mx-auto flex min-h-0 w-full max-w-[1380px] flex-1 flex-col gap-5 overflow-y-auto lg:flex-row lg:items-stretch lg:gap-7 lg:overflow-hidden">
          <motion.div
            className="flex min-h-0 flex-1 overflow-hidden rounded-xl border-2 border-[#6e522d] bg-[#9c7645] p-2 sm:p-3 shadow-[0_28px_72px_rgba(0,0,0,0.92)] lg:h-full"
            initial={{ scale: 0.94, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 14, opacity: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 22 }}
          >
            <div className="h-full w-full overflow-y-auto rounded-lg bg-white p-6 shadow-inner sm:p-9 md:p-10">
              <CleanCVDocument />
            </div>
          </motion.div>

          {/* RIGHT: Separate DARK Display Pane */}
          <motion.aside
            className="flex w-full flex-shrink-0 flex-col overflow-hidden rounded-2xl border-2 border-amber-300/45 bg-[#050608] text-[#f8f9fb] shadow-[0_24px_64px_rgba(0,0,0,0.95),0_0_28px_rgba(245,190,85,0.12)] lg:h-full lg:w-[32%]"
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 24 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
              <span
                className="inline-flex items-center gap-2 text-sm tracking-[0.14em] text-amber-300 uppercase"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                <FileText className="h-4 w-4" />
                CV Display Pane
              </span>
              <span
                className="text-[11px] font-bold text-slate-400 uppercase"
                style={{ fontFamily: "var(--font-body)" }}
              >
                A4 · Clean PDF
              </span>
            </div>

            <div className="flex flex-1 flex-col gap-5 overflow-y-auto p-5">
              <div className="flex items-center gap-4">
                <img
                  src="/cv-pic.jpg"
                  alt={p.name}
                  className="h-16 w-16 shrink-0 rounded-xl border border-amber-300/40 object-cover"
                />
                <div>
                  <h3
                    className="text-2xl leading-none tracking-[0.06em] text-amber-200 uppercase"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {p.name}
                  </h3>
                  <p
                    className="mt-1 text-xs text-slate-300"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {p.location}
                  </p>
                </div>
              </div>

              <p
                className="text-xs leading-relaxed text-slate-200"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Clean, ATS-friendly A4 resume matching your original portfolio. Browser headers, timestamps, URLs, and page footers are suppressed automatically on print.
              </p>

              <button
                type="button"
                onClick={() => window.print()}
                className="font-heading flex w-full items-center justify-center gap-2 rounded-lg border-2 border-amber-300/75 bg-amber-400/20 px-4 py-3 text-lg tracking-[0.1em] text-amber-200 uppercase transition hover:bg-amber-400/30 hover:text-white"
              >
                <Printer className="h-5 w-5" />
                <span>Print / Save PDF</span>
              </button>

              <div className="space-y-2 border-t border-white/10 pt-4">
                <p
                  className="text-sm tracking-[0.12em] text-amber-300 uppercase"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Quick Links
                </p>
                <a
                  href={`mailto:${p.email}`}
                  className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-slate-200 transition hover:border-amber-300/45 hover:text-amber-200"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  <span className="truncate">{p.email}</span>
                  <Mail className="h-3.5 w-3.5 shrink-0 text-amber-300" />
                </a>
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-slate-200 transition hover:border-amber-300/45 hover:text-amber-200"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  <span>GitHub · @MDAhmed115</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-amber-300" />
                </a>
                <a
                  href={p.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-slate-200 transition hover:border-amber-300/45 hover:text-amber-200"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  <span>LinkedIn Profile</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-amber-300" />
                </a>
              </div>
            </div>
          </motion.aside>
        </div>
      </motion.div>
    </>
  );
}
