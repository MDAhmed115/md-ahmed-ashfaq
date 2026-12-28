import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  ExternalLink,
  Github,
  Globe,
  FileText,
  Layers,
} from "lucide-react";
import portfolioData from "../data/portfolioData.json";
import { playPaperRustle, playFolderOpen, playFolderClose } from "../utils/sound";

const projects = portfolioData.projects || [];
// Page sequence:
//   0                     -> Closed Front Cover ("WORK")
//   1 .. projects.length  -> Open Book Spread (left = inside cover / prev back-sheet, right = current project)
//   projects.length + 1   -> Closed Back Cover ("END OF FILE", no forward arrow!)
const LAST_PAGE = projects.length + 1;

/** Exact rendered Left Page content (Index inside front cover on page 1, or previous project's turned back-sheet on page 2+) */
function WorkLeftSheet({ pageNum, onJump }) {
  if (pageNum === 1) {
    return (
      <div className="flex h-full flex-col justify-between p-5 sm:p-6">
        <div>
          <p
            className="text-3xl tracking-[0.1em] text-[#22170b] uppercase"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            WORK ARCHIVE
          </p>
          <div className="mt-1.5 h-[2px] w-20 bg-[#3a2611]/45" />
          <p
            className="mt-4 text-xs leading-relaxed font-bold text-[#3b2814]"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Selected desktop applications, systems programming, AI tools & automation workflows by Muhammed Ahmed Ashfaq.
          </p>
        </div>

        <div className="space-y-1.5 border-t border-[#4a3214]/30 pt-3">
          <p
            className="text-sm tracking-[0.14em] text-[#2b1d0d] uppercase"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Index
          </p>
          {projects.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onJump?.(i + 1)}
              className={`flex w-full items-center justify-between rounded px-2 py-1 text-left text-[11px] font-bold transition ${
                i + 1 === pageNum
                  ? "bg-[#2a1d0d]/85 text-[#f5e6c8]"
                  : "text-[#2d1f0f] hover:bg-[#2a1d0d]/15"
              }`}
              style={{ fontFamily: "var(--font-body)" }}
            >
              <span className="truncate">
                {String(i + 1).padStart(2, "0")}. {p.title}
              </span>
              <span className="ml-2 opacity-70">{p.year}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const prevProject = projects[pageNum - 2];
  if (!prevProject) return <div className="h-full w-full" />;

  return (
    <div className="flex h-full flex-col justify-between p-5 sm:p-6">
      <div>
        <p
          className="text-xs font-bold tracking-[0.14em] text-[#6d5d47] uppercase"
          style={{ fontFamily: "var(--font-body)" }}
        >
          Case {String(pageNum - 1).padStart(2, "0")} · Summary
        </p>
        <h3
          className="mt-2 text-2xl tracking-[0.06em] text-[#2c241b] uppercase"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {prevProject.title}
        </h3>
        <p
          className="mt-2 text-xs font-bold leading-relaxed text-[#463b2d]"
          style={{ fontFamily: "var(--font-body)" }}
        >
          {prevProject.oneLiner}
        </p>
        <p
          className="mt-3 text-[11.5px] leading-relaxed text-[#574939]"
          style={{ fontFamily: "var(--font-body)" }}
        >
          {prevProject.impact}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {prevProject.stack?.map((item) => (
            <span
              key={item}
              className="rounded border border-[#8f7e63]/40 bg-[#e5d9c3]/75 px-1.5 py-0.5 text-[10px] font-bold text-[#3f3325]"
              style={{ fontFamily: "var(--font-body)" }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      <div
        className="flex items-center justify-between border-t border-[#c2b296] pt-2 text-[11px] font-bold text-[#6e5d46]"
        style={{ fontFamily: "var(--font-body)" }}
      >
        <span>{prevProject.category}</span>
        <span>p. {pageNum - 1}</span>
      </div>
    </div>
  );
}

/** Exact rendered Right Page content (Full Project Dossier Sheet or Back Cover) */
function WorkRightSheet({ pageNum }) {
  if (pageNum === LAST_PAGE) {
    return (
      <div
        className="flex h-full flex-col items-center justify-center p-6 text-center"
        style={{
          background: "linear-gradient(205deg, #c7a069 0%, #a67e4a 55%, #845e31 100%)",
        }}
      >
        <span
          className="text-4xl tracking-[0.12em] text-[#1c1610] uppercase"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          END OF FILE
        </span>
        <p
          className="mt-2 text-xs font-bold tracking-[0.14em] text-[#3a2813] uppercase"
          style={{ fontFamily: "var(--font-body)" }}
        >
          All {projects.length} projects reviewed
        </p>
      </div>
    );
  }

  const project = projects[pageNum - 1];
  if (!project) return <div className="h-full w-full" />;

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden">
      {/* Subtle red binder margin line */}
      <div className="pointer-events-none absolute inset-y-0 left-6 w-[1px] bg-[#c96e63]/30" />

      <div className="flex-1 overflow-y-auto p-5 pl-9 text-[#1e1913] sm:p-6 sm:pl-10">
        {/* Header stamp */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#bfae91] pb-2">
          <span
            className="inline-flex items-center gap-1 rounded border border-[#7d4929]/40 bg-[#e6d8bd] px-2 py-0.5 text-[10.5px] font-bold tracking-[0.1em] text-[#6d381e] uppercase"
            style={{ fontFamily: "var(--font-body)" }}
          >
            <FileText className="h-3 w-3" />
            {project.category}
          </span>
          <span
            className="text-[11px] font-bold tracking-[0.12em] text-[#5e5141] uppercase"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Case {String(pageNum).padStart(2, "0")} · {project.year}
          </span>
        </div>

        {/* Title & one-liner */}
        <h2
          className="mt-3 text-3xl leading-none tracking-[0.06em] text-[#17120e] uppercase"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {project.title}
        </h2>
        <p
          className="mt-2 text-[13px] font-bold leading-relaxed text-[#332a20]"
          style={{ fontFamily: "var(--font-body)" }}
        >
          {project.oneLiner}
        </p>

        {project.note && (
          <p
            className="mt-2 rounded border-l-2 border-[#a84d2d] bg-[#e9dec7] px-2.5 py-1.5 text-[11.5px] italic text-[#4d3c2a]"
            style={{ fontFamily: "var(--font-body)" }}
          >
            “{project.note}”
          </p>
        )}

        {/* Detailed Dossier Fields */}
        <div className="mt-3.5 space-y-2.5">
          <div>
            <h3
              className="text-base tracking-[0.09em] text-[#7a3520] uppercase"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Problem
            </h3>
            <p
              className="text-[12px] leading-relaxed text-[#241e17]"
              style={{ fontFamily: "var(--font-body)" }}
            >
              {project.problem}
            </p>
          </div>

          <div>
            <h3
              className="text-base tracking-[0.09em] text-[#7a3520] uppercase"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Architecture
            </h3>
            <p
              className="text-[12px] leading-relaxed text-[#241e17]"
              style={{ fontFamily: "var(--font-body)" }}
            >
              {project.architecture}
            </p>
          </div>

          <div>
            <h3
              className="text-base tracking-[0.09em] text-[#7a3520] uppercase"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Impact
            </h3>
            <p
              className="text-[12px] leading-relaxed text-[#241e17]"
              style={{ fontFamily: "var(--font-body)" }}
            >
              {project.impact}
            </p>
          </div>

          {Array.isArray(project.flow) && project.flow.length > 0 && (
            <div>
              <h3
                className="text-base tracking-[0.09em] text-[#7a3520] uppercase"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Workflow
              </h3>
              <ol
                className="list-decimal space-y-0.5 pl-4 text-[11.5px] text-[#2a2219]"
                style={{ fontFamily: "var(--font-body)" }}
              >
                {project.flow.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </div>
          )}

          <div>
            <h3
              className="text-base tracking-[0.09em] text-[#7a3520] uppercase"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Stack
            </h3>
            <div className="mt-1 flex flex-wrap gap-1.5">
              {project.stack?.map((item) => (
                <span
                  key={item}
                  className="rounded border border-[#8f7e63]/50 bg-[#e5d9c3] px-1.5 py-0.5 text-[10.5px] font-bold text-[#2b231b]"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Page corner number */}
      <div
        className="flex items-center justify-between border-t border-[#c6b599] px-5 py-1.5 text-[10.5px] font-bold text-[#6e5d46]"
        style={{ fontFamily: "var(--font-body)" }}
      >
        <span>Turn page →</span>
        <span>p. {pageNum}</span>
      </div>
    </div>
  );
}

export default function WorkFolderModal({ onClose }) {
  const [page, setPage] = useState(1);
  // flipState: null | { dir: 1 | -1, fromPage: number, toPage: number, key: number }
  const [flipState, setFlipState] = useState(null);
  const [activeImage, setActiveImage] = useState(null);
  const dragStartRef = useRef(null);

  const handleClose = useCallback(() => {
    playFolderClose(false);
    onClose?.();
  }, [onClose]);

  // Display pane tracks the target page immediately for responsive feedback
  const displayPage = flipState ? flipState.toPage : page;
  const isFrontCover = displayPage === 0;
  const isBackCover = displayPage === LAST_PAGE;
  const projectIndex = !isFrontCover && !isBackCover ? displayPage - 1 : -1;
  const project = projectIndex >= 0 ? projects[projectIndex] : null;

  const mediaList = project
    ? [
        ...(project.logo ? [project.logo] : []),
        ...(Array.isArray(project.images) ? project.images : []),
      ]
    : [];

  useEffect(() => {
    setActiveImage(mediaList[0] || null);
  }, [displayPage]);

  // Play folder-open sound when opening WORK (no paper rustle on open!)
  useEffect(() => {
    playFolderOpen(false);
  }, []);

  const triggerFlipTo = useCallback(
    (target) => {
      if (flipState) return;
      if (target < 0 || target > LAST_PAGE || target === page) return;
      const dir = target > page ? 1 : -1;

      // On covers or narrow single-page mobile screens, turn cleanly immediately
      if (
        page === 0 ||
        target === 0 ||
        page === LAST_PAGE ||
        target === LAST_PAGE ||
        window.innerWidth < 640
      ) {
        playPaperRustle(false);
        setPage(target);
        return;
      }

      playPaperRustle(false);
      setFlipState({ dir, fromPage: page, toPage: target, key: Date.now() });
    },
    [page, flipState]
  );

  const triggerFlip = useCallback(
    (dir) => triggerFlipTo(page + dir),
    [page, triggerFlipTo]
  );

  // Mouse & touch drag/swipe directly on the book spread to turn pages naturally
  const onSpreadPointerDown = (e) => {
    if (e.target.closest("a, button")) return;
    dragStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const onSpreadPointerUp = (e) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    dragStartRef.current = null;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.15) {
      if (dx < 0) triggerFlip(1); // swipe/drag left -> next page
      else triggerFlip(-1);       // swipe/drag right -> previous page
    }
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") triggerFlip(1);
      else if (e.key === "ArrowLeft") triggerFlip(-1);
      else if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [triggerFlip, handleClose]);

  // Compute exact stationary UNDERLAY pages while the 3D sheet flips:
  //   Forward (from P to P+1): left stays P, right IMMEDIATELY shows P+1 underneath!
  //   Backward (from P to P-1): left IMMEDIATELY shows P-1, right stays P underneath!
  const leftUnderlayPage = flipState
    ? flipState.dir === 1
      ? flipState.fromPage
      : flipState.toPage
    : page;
  const rightUnderlayPage = flipState
    ? flipState.dir === 1
      ? flipState.toPage
      : flipState.fromPage
    : page;

  // Turning leaf ALWAYS carries the exact content of the page moving across the spine
  const turningFrontPage = flipState
    ? flipState.dir === 1
      ? flipState.fromPage
      : flipState.toPage
    : null;
  const turningBackPage = flipState
    ? flipState.dir === 1
      ? flipState.toPage
      : flipState.fromPage
    : null;

  const canGoBack = displayPage > 0;
  const canGoForward = displayPage < LAST_PAGE;

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col bg-[#06070a]/88 p-3 sm:p-5 md:p-6 backdrop-blur-md select-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28 }}
    >
      {/* Top Bar */}
      <div className="mx-auto flex w-full max-w-[1380px] items-center justify-between gap-3 pb-3">
        <button
          type="button"
          onClick={handleClose}
          className="font-heading flex items-center gap-2 rounded-full border border-amber-300/45 bg-black/80 px-4 py-2 text-sm sm:text-base tracking-[0.1em] text-amber-200 uppercase shadow-lg transition hover:border-amber-200 hover:bg-amber-400/15 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Desk</span>
        </button>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => triggerFlip(-1)}
            disabled={!canGoBack}
            aria-label="Previous page"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/80 text-amber-200 transition hover:border-amber-300/70 hover:bg-amber-400/20 disabled:opacity-30"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div
            className="min-w-[110px] text-center text-xs sm:text-sm font-bold tracking-[0.1em] text-amber-100 uppercase"
            style={{ fontFamily: "var(--font-body)" }}
          >
            {isFrontCover
              ? "Cover"
              : isBackCover
              ? "Back Cover"
              : `Page ${displayPage} / ${projects.length}`}
          </div>

          {canGoForward ? (
            <button
              type="button"
              onClick={() => triggerFlip(1)}
              aria-label="Next page"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/80 text-amber-200 transition hover:border-amber-300/70 hover:bg-amber-400/20"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          ) : (
            <div className="h-10 w-10" aria-hidden="true" />
          )}
        </div>
      </div>

      {/* Main Layout: Physical Book Held in Hand (LEFT) + Separate Dark Display Pane (RIGHT) */}
      <div className="mx-auto flex min-h-0 w-full max-w-[1380px] flex-1 flex-col items-center gap-5 overflow-y-auto lg:flex-row lg:items-stretch lg:justify-center lg:gap-7 lg:overflow-hidden">
        {/* 1. NATURAL OPEN BOOK FOLDER (crisp single page on phones, full 2-page 3D book on sm+) */}
        <div
          className="relative flex w-full flex-shrink-0 items-center justify-center lg:h-full lg:w-[60%]"
          style={{ perspective: "1800px" }}
        >
          <motion.div
            className="relative flex h-[540px] w-full max-w-[780px] sm:h-[560px] lg:h-[94%]"
            initial={{ scale: 0.9, rotateX: 8, y: 26, opacity: 0 }}
            animate={{ scale: 1, rotateX: 0, rotateZ: -0.5, y: 0, opacity: 1 }}
            exit={{ scale: 0.92, y: 20, opacity: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 22 }}
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Closed Front Cover */}
            {page === 0 && !flipState && (
              <motion.div
                className="relative mx-auto flex h-full w-full max-w-[440px] flex-col items-center justify-center rounded-r-lg rounded-l-[4px] border-2 border-[#6e522d] p-8 shadow-[0_28px_70px_rgba(0,0,0,0.88)]"
                style={{
                  background:
                    "linear-gradient(155deg, #d8b581 0%, #c1975f 48%, #a67c47 100%)",
                }}
                initial={{ rotateY: -22, opacity: 0.9 }}
                animate={{ rotateY: 0, opacity: 1 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="pointer-events-none absolute inset-y-0 left-5 w-[2px] bg-[#4a3214]/40" />
                <span
                  className="text-6xl sm:text-7xl tracking-[0.12em] text-[#1c1610] uppercase"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  WORK
                </span>
                <p
                  className="mt-3 text-sm font-bold tracking-[0.16em] text-[#3f2d18] uppercase"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  Room 115 · {projects.length} Cases
                </p>
                <button
                  type="button"
                  onClick={() => triggerFlip(1)}
                  className="font-heading mt-8 flex items-center gap-2 rounded-full border border-[#4f3618] bg-[#2a1d0d]/90 px-6 py-2.5 text-lg tracking-[0.1em] text-[#f2dfbc] uppercase shadow-lg transition hover:scale-105 hover:bg-[#1b1208]"
                >
                  <span>Open Folder</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </motion.div>
            )}

            {/* Closed Back Cover */}
            {page === LAST_PAGE && !flipState && (
              <motion.div
                className="relative mx-auto flex h-full w-full max-w-[440px] flex-col items-center justify-center rounded-l-lg rounded-r-[4px] border-2 border-[#6e522d] p-8 shadow-[0_28px_70px_rgba(0,0,0,0.88)]"
                style={{
                  background:
                    "linear-gradient(205deg, #c7a069 0%, #a67e4a 55%, #845e31 100%)",
                }}
                initial={{ rotateY: 22, opacity: 0.9 }}
                animate={{ rotateY: 0, opacity: 1 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="pointer-events-none absolute inset-y-0 right-5 w-[2px] bg-[#4a3214]/45" />
                <span
                  className="text-4xl sm:text-5xl tracking-[0.12em] text-[#1c1610] uppercase"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  END OF FILE
                </span>
                <p
                  className="mt-3 text-center text-xs sm:text-sm font-bold tracking-[0.14em] text-[#3a2813] uppercase"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  All {projects.length} projects reviewed · Room 115
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => triggerFlip(-1)}
                    className="font-heading flex items-center gap-1.5 rounded-full border border-[#4f3618] bg-[#2a1d0d]/90 px-5 py-2 text-base tracking-[0.1em] text-[#f2dfbc] uppercase shadow-lg transition hover:bg-[#1b1208]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>Flip Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="font-heading rounded-full border border-[#4f3618]/70 bg-[#f2e7d2]/90 px-5 py-2 text-base tracking-[0.1em] text-[#2a1d0d] uppercase shadow transition hover:bg-white"
                  >
                    Close Folder
                  </button>
                </div>
              </motion.div>
            )}

            {/* Open Two-Page Book Spread — BOTH pages visible on mobile & desktop, drag/swipe to flip! */}
            {page >= 1 && page <= projects.length && (
              <div
                onPointerDown={onSpreadPointerDown}
                onPointerUp={onSpreadPointerUp}
                onPointerCancel={() => { dragStartRef.current = null; }}
                className="relative flex h-full w-full touch-pan-y overflow-hidden rounded-lg border-[3px] border-[#6e522d] bg-[#9c7645] p-1 sm:p-2 shadow-[0_28px_72px_rgba(0,0,0,0.9)]"
                style={{ perspective: "1800px" }}
              >
                {/* Stationary Left Underlay Page (two-page book on sm+, single crisp readable page on phones) */}
                <div
                  className="relative hidden h-full w-1/2 overflow-y-auto overflow-x-hidden rounded-l-md border-r border-[#8d795b] sm:block"
                  style={{
                    background:
                      leftUnderlayPage === 1
                        ? "linear-gradient(110deg, #b8915c 0%, #c8a26d 78%, #9c7542 100%)"
                        : "linear-gradient(90deg, #ebe2cf 0%, #f3ebda 84%, #ddd1b8 100%)",
                    boxShadow: "inset -10px 0 20px rgba(58, 38, 14, 0.28)",
                  }}
                >
                  <WorkLeftSheet pageNum={leftUnderlayPage} onJump={triggerFlipTo} />
                </div>

                {/* Stationary Right Underlay Page (full width on phones, right page on sm+) */}
                <div
                  className="relative h-full w-full overflow-hidden rounded-md sm:w-1/2 sm:rounded-l-none sm:rounded-r-md"
                  style={{
                    background:
                      "linear-gradient(270deg, #ede3cf 0%, #f5efe0 86%, #dfd2b8 100%)",
                    boxShadow: "inset 10px 0 20px rgba(68, 48, 22, 0.16)",
                  }}
                >
                  <WorkRightSheet pageNum={rightUnderlayPage} />
                </div>

                {/* Center Spine Shadow */}
                <div
                  className="pointer-events-none absolute inset-y-0 left-1/2 z-30 hidden w-[18px] -translate-x-1/2 sm:block"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent 0%, rgba(35,22,8,0.22) 42%, rgba(20,12,4,0.42) 50%, rgba(35,22,8,0.22) 58%, transparent 100%)",
                  }}
                />

                {/* TRUE PRE-RENDERED TWO-SIDED 3D TURNING PAGE (on sm+ two-page spread) */}
                {flipState && (
                  <motion.div
                    key={flipState.key}
                    className="pointer-events-none absolute inset-y-1.5 right-1.5 z-40 hidden w-[calc(50%-8px)] sm:block"
                    style={{
                      transformOrigin: "left center",
                      transformStyle: "preserve-3d",
                    }}
                    initial={{ rotateY: flipState.dir === 1 ? 0 : -180 }}
                    animate={{ rotateY: flipState.dir === 1 ? -180 : 0 }}
                    transition={{ duration: 0.62, ease: [0.36, 0.06, 0.24, 1] }}
                    onAnimationComplete={() => {
                      const target = flipState.toPage;
                      setPage(target);
                      setFlipState(null);
                    }}
                  >
                    {/* FRONT FACE — exact full right-side page content already printed! */}
                    <div
                      className="absolute inset-0 overflow-hidden rounded-r-md border border-[#b9aa8f]"
                      style={{
                        backfaceVisibility: "hidden",
                        background:
                          "linear-gradient(270deg, #ede3cf 0%, #f5efe0 86%, #d8cbb0 100%)",
                        boxShadow: "-12px 0 30px rgba(0,0,0,0.38)",
                      }}
                    >
                      <WorkRightSheet pageNum={turningFrontPage} />
                    </div>

                    {/* BACK FACE — exact full left-side page content already printed! */}
                    <div
                      className="absolute inset-0 overflow-hidden rounded-l-md border border-[#b9aa8f]"
                      style={{
                        transform: "rotateY(180deg)",
                        backfaceVisibility: "hidden",
                        background:
                          turningBackPage === 1
                            ? "linear-gradient(110deg, #b8915c 0%, #c8a26d 78%, #9c7542 100%)"
                            : "linear-gradient(90deg, #ebe2cf 0%, #f3ebda 84%, #d6c8ad 100%)",
                        boxShadow: "12px 0 30px rgba(0,0,0,0.38)",
                      }}
                    >
                      <WorkLeftSheet pageNum={turningBackPage} />
                    </div>
                  </motion.div>
                )}
              </div>
            )}
          </motion.div>
        </div>

        {/* 2. SEPARATE DARK DISPLAY PANE (RIGHT SIDE) */}
        <motion.aside
          className="relative flex w-full flex-shrink-0 flex-col overflow-hidden rounded-2xl border-2 border-amber-300/45 bg-[#050608] text-[#f8f9fb] shadow-[0_24px_64px_rgba(0,0,0,0.95),0_0_28px_rgba(245,190,85,0.12)] lg:h-[94%] lg:w-[37%] lg:self-center"
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 24 }}
          transition={{ duration: 0.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
            <span
              className="inline-flex items-center gap-2 text-sm tracking-[0.14em] text-amber-300 uppercase"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              <Layers className="h-4 w-4" />
              Display Pane
            </span>
            <span
              className="text-[11px] font-bold text-slate-400 uppercase"
              style={{ fontFamily: "var(--font-body)" }}
            >
              {project ? `Case ${String(displayPage).padStart(2, "0")} / ${projects.length}` : "Archive"}
            </span>
          </div>

          <div className="flex-1 overflow-y-auto p-5">
            <AnimatePresence mode="wait">
              {project ? (
                <motion.div
                  key={`pane-${project.id}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  {activeImage ? (
                    <div className="space-y-2.5">
                      <a
                        href={activeImage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative block aspect-video w-full overflow-hidden rounded-lg border border-white/15 bg-black/70"
                      >
                        <img
                          src={activeImage}
                          alt={project.title}
                          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <span className="font-heading absolute right-2.5 bottom-2.5 flex items-center gap-1 rounded-full bg-black/80 px-3 py-1 text-xs tracking-[0.1em] text-amber-200 uppercase">
                          <ExternalLink className="h-3 w-3" />
                          View
                        </span>
                      </a>

                      {mediaList.length > 1 && (
                        <div className="flex flex-wrap gap-2">
                          {mediaList.map((src, i) => (
                            <button
                              key={src}
                              type="button"
                              onClick={() => setActiveImage(src)}
                              className={`h-12 w-16 overflow-hidden rounded border transition ${
                                activeImage === src
                                  ? "border-amber-300 ring-1 ring-amber-300/60"
                                  : "border-white/15 opacity-70 hover:opacity-100"
                              }`}
                            >
                              <img
                                src={src}
                                alt={`${project.title} ${i + 1}`}
                                className="h-full w-full object-cover"
                              />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="flex aspect-[16/7] w-full flex-col items-center justify-center rounded-lg border border-dashed border-white/15 bg-white/[0.03] px-4 text-center">
                      <p
                        className="text-2xl tracking-[0.1em] text-amber-200/85 uppercase"
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        {project.title}
                      </p>
                      <p
                        className="mt-1 text-xs text-slate-400"
                        style={{ fontFamily: "var(--font-body)" }}
                      >
                        {project.category} · {project.year}
                      </p>
                    </div>
                  )}

                  {(project.liveUrl || project.repoUrl) && (
                    <div className="flex flex-wrap gap-2.5">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-heading flex items-center gap-2 rounded-lg border border-amber-300/75 bg-amber-400/20 px-4 py-2 text-base tracking-[0.1em] text-amber-200 uppercase transition hover:bg-amber-400/30 hover:text-white"
                        >
                          <Globe className="h-4 w-4" />
                          <span>Live Demo</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-heading flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-2 text-base tracking-[0.1em] text-white uppercase transition hover:border-amber-300/60 hover:bg-white/15"
                        >
                          <Github className="h-4 w-4" />
                          <span>GitHub Repo</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  )}

                  <div className="space-y-2 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                    <h3
                      className="text-2xl leading-none tracking-[0.08em] text-amber-200 uppercase"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {project.title}
                    </h3>
                    <p
                      className="text-[13px] leading-relaxed text-slate-100"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {project.oneLiner}
                    </p>
                    <p
                      className="text-xs leading-relaxed text-slate-300"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      <strong className="text-amber-200">Impact:</strong> {project.impact}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.stack?.map((item) => (
                        <span
                          key={item}
                          className="rounded border border-amber-300/25 bg-amber-300/10 px-2 py-0.5 text-[11px] font-bold text-amber-100"
                          style={{ fontFamily: "var(--font-body)" }}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="pane-cover"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex h-full min-h-[180px] flex-col items-center justify-center text-center"
                >
                  <p
                    className="text-3xl tracking-[0.12em] text-amber-200 uppercase"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {isFrontCover ? "Ready to Inspect" : "Archive Complete"}
                  </p>
                  <p
                    className="mt-2 max-w-[240px] text-xs leading-relaxed text-slate-300"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {isFrontCover
                      ? "Open the WORK folder to flip through all projects and inspect links, media & architecture."
                      : "You reached the back cover of Room 115's project archive. Flip left to revisit any project."}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.aside>
      </div>
    </motion.div>
  );
}
