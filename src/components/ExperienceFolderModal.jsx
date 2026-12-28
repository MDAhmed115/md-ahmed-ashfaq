import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  Briefcase,
  Award,
  ExternalLink,
} from "lucide-react";
import portfolioData from "../data/portfolioData.json";
import { playPaperRustle, playFolderOpen, playFolderClose } from "../utils/sound";

const expEntries = (portfolioData.experience || []).map((e, i) => ({
  id: `exp-${i}`,
  type: "Experience",
  title: e.role,
  org: e.organization || "Independent / Client Work",
  period: e.period,
  summary: e.summary,
  evidence: e.evidence || [],
}));

const pages = [
  ...expEntries,
  {
    id: "activities-certs",
    type: "Leadership & Certifications",
    title: "Activities & Credentials",
    org: "FAST-NUCES · Cedar College · St. Patrick's",
    period: "2022 – 2026",
    activities: portfolioData.activities || [],
    certifications: portfolioData.certifications || [],
  },
];

const LAST_PAGE = pages.length + 1;

function ExpLeftSheet({ pageNum, onJump }) {
  if (pageNum === 1) {
    return (
      <div className="flex h-full flex-col justify-between p-6">
        <div>
          <p
            className="text-3xl tracking-[0.1em] text-[#22170b] uppercase"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            EXPERIENCE FILE
          </p>
          <div className="mt-1.5 h-[2px] w-20 bg-[#3a2611]/45" />
          <p
            className="mt-4 text-xs leading-relaxed font-bold text-[#3b2814]"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Academic milestones, automation engineering work, software development projects, leadership roles, and certifications.
          </p>
        </div>
        <div className="space-y-1.5 border-t border-[#4a3214]/30 pt-3">
          <p
            className="text-sm tracking-[0.14em] text-[#2b1d0d] uppercase"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Index
          </p>
          {pages.map((entry, i) => (
            <button
              key={entry.id}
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
                {String(i + 1).padStart(2, "0")}. {entry.title}
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const prevItem = pages[pageNum - 2];
  if (!prevItem) return <div className="h-full w-full" />;

  return (
    <div className="flex h-full flex-col justify-between p-6">
      <div>
        <p
          className="text-xs font-bold tracking-[0.14em] text-[#6d5d47] uppercase"
          style={{ fontFamily: "var(--font-body)" }}
        >
          Record {String(pageNum - 1).padStart(2, "0")} · Summary
        </p>
        <h3
          className="mt-2 text-2xl tracking-[0.06em] text-[#2c241b] uppercase"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {prevItem.title}
        </h3>
        <p
          className="mt-1 text-xs font-bold text-[#5e4d39]"
          style={{ fontFamily: "var(--font-body)" }}
        >
          {prevItem.org}
        </p>
        {prevItem.summary && (
          <p
            className="mt-3 text-xs leading-relaxed text-[#463b2d]"
            style={{ fontFamily: "var(--font-body)" }}
          >
            {prevItem.summary}
          </p>
        )}
      </div>
      <div
        className="flex items-center justify-between border-t border-[#c2b296] pt-2 text-[11px] font-bold text-[#6e5d46]"
        style={{ fontFamily: "var(--font-body)" }}
      >
        <span>{prevItem.period}</span>
        <span>p. {pageNum - 1}</span>
      </div>
    </div>
  );
}

function ExpRightSheet({ pageNum }) {
  const item = pages[pageNum - 1];
  if (!item) return <div className="h-full w-full" />;

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-6 w-[1px] bg-[#c96e63]/30" />

      <div className="flex-1 overflow-y-auto p-5 pl-9 text-[#1e1913] sm:p-6 sm:pl-10">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#bfae91] pb-2">
          <span
            className="inline-flex items-center gap-1.5 rounded border border-[#7d4929]/40 bg-[#e6d8bd] px-2 py-0.5 text-[10.5px] font-bold tracking-[0.1em] text-[#6d381e] uppercase"
            style={{ fontFamily: "var(--font-body)" }}
          >
            {item.activities ? <Award className="h-3 w-3" /> : <Briefcase className="h-3 w-3" />}
            {item.type}
          </span>
          <span
            className="text-[11px] font-bold tracking-[0.1em] text-[#5e5141] uppercase"
            style={{ fontFamily: "var(--font-body)" }}
          >
            {item.period}
          </span>
        </div>

        <h2
          className="mt-3 text-3xl leading-tight tracking-[0.05em] text-[#17120e] uppercase"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {item.title}
        </h2>
        <p
          className="mt-1 text-xs font-bold tracking-[0.08em] text-[#6b4426] uppercase"
          style={{ fontFamily: "var(--font-body)" }}
        >
          {item.org}
        </p>

        {item.summary && (
          <p
            className="mt-4 text-[13.5px] leading-relaxed text-[#241e17]"
            style={{ fontFamily: "var(--font-body)" }}
          >
            {item.summary}
          </p>
        )}

        {Array.isArray(item.evidence) && item.evidence.length > 0 && (
          <div className="mt-5">
            <h3
              className="text-base tracking-[0.1em] text-[#7a3520] uppercase"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Links / Evidence
            </h3>
            <div className="mt-2 flex flex-col gap-2">
              {item.evidence.map((url) => (
                <a
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded border border-[#8f7e63]/60 bg-[#e9dfcb] px-3 py-1.5 text-xs font-bold text-[#2b2016] transition hover:bg-[#ded0b4]"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#7a3520]" />
                  <span className="truncate">{url.replace("https://", "")}</span>
                </a>
              ))}
            </div>
          </div>
        )}

        {item.activities && (
          <div className="mt-4 space-y-4">
            <div>
              <h3
                className="text-base tracking-[0.1em] text-[#7a3520] uppercase"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Leadership & Activities
              </h3>
              <div className="mt-1.5 space-y-2">
                {item.activities.map((a) => (
                  <div key={a.role} className="border-b border-[#d4c5aa] pb-1.5">
                    <p
                      className="text-xs font-bold text-[#1e1812]"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {a.role}
                    </p>
                    <p
                      className="text-[11px] text-[#5e5141]"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {a.org} · {a.period}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3
                className="text-base tracking-[0.1em] text-[#7a3520] uppercase"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Certifications & Hackathons
              </h3>
              <div className="mt-1.5 space-y-2">
                {item.certifications.map((c) => (
                  <div key={c.title} className="border-b border-[#d4c5aa] pb-1.5">
                    <p
                      className="text-xs font-bold text-[#1e1812]"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {c.title}
                    </p>
                    <p
                      className="text-[11px] text-[#5e5141]"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {c.org} · {c.period}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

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

export default function ExperienceFolderModal({ onClose }) {
  const [page, setPage] = useState(1);
  const [flipState, setFlipState] = useState(null);
  const dragStartRef = useRef(null);

  const handleClose = useCallback(() => {
    playFolderClose(false);
    onClose?.();
  }, [onClose]);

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
      if (dx < 0) triggerFlip(1);
      else triggerFlip(-1);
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

  const displayPage = flipState ? flipState.toPage : page;
  const isFrontCover = displayPage === 0;
  const isBackCover = displayPage === LAST_PAGE;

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
      className="fixed inset-0 z-[100] flex flex-col bg-[#050608]/92 p-3 sm:p-5 md:p-6 backdrop-blur-md select-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28 }}
    >
      {/* Top Toolbar */}
      <div className="mx-auto flex w-full max-w-[920px] items-center justify-between gap-3 pb-3">
        <button
          type="button"
          onClick={handleClose}
          className="font-heading flex items-center gap-2 rounded-full border border-amber-300/45 bg-black/85 px-4 py-2 text-sm sm:text-base tracking-[0.1em] text-amber-200 uppercase shadow-lg transition hover:border-amber-200 hover:bg-amber-400/15 hover:text-white"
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
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/85 text-amber-200 transition hover:border-amber-300/70 hover:bg-amber-400/20 disabled:opacity-30"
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
              : `Page ${displayPage} / ${pages.length}`}
          </div>

          {canGoForward ? (
            <button
              type="button"
              onClick={() => triggerFlip(1)}
              aria-label="Next page"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/85 text-amber-200 transition hover:border-amber-300/70 hover:bg-amber-400/20"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          ) : (
            <div className="h-10 w-10" aria-hidden="true" />
          )}
        </div>
      </div>

      {/* Centered Book Folder (crisp single page on phones, full 2-page 3D book on sm+) */}
      <div
        className="mx-auto flex min-h-0 w-full max-w-[920px] flex-1 items-center justify-center"
        style={{ perspective: "1800px" }}
      >
        <motion.div
          className="relative flex h-[540px] w-full sm:h-[580px] lg:h-[92%]"
          initial={{ scale: 0.9, rotateX: 8, y: 26, opacity: 0 }}
          animate={{ scale: 1, rotateX: 0, rotateZ: 0.4, y: 0, opacity: 1 }}
          exit={{ scale: 0.92, y: 20, opacity: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 22 }}
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* FRONT COVER */}
          {page === 0 && !flipState && (
            <motion.div
              className="relative mx-auto flex h-full w-full max-w-[460px] flex-col items-center justify-center rounded-r-lg rounded-l-[4px] border-2 border-[#6e522d] p-8 shadow-[0_28px_70px_rgba(0,0,0,0.9)]"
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
                className="text-5xl sm:text-6xl tracking-[0.1em] text-[#1c1610] uppercase"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                EXPERIENCE
              </span>
              <p
                className="mt-3 text-sm font-bold tracking-[0.16em] text-[#3f2d18] uppercase"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Room 115 · {pages.length} Records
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

          {/* BACK COVER */}
          {page === LAST_PAGE && !flipState && (
            <motion.div
              className="relative mx-auto flex h-full w-full max-w-[460px] flex-col items-center justify-center rounded-l-lg rounded-r-[4px] border-2 border-[#6e522d] p-8 shadow-[0_28px_70px_rgba(0,0,0,0.9)]"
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
                Experience & credentials complete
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

          {/* OPEN TWO-PAGE BOOK SPREAD — BOTH pages visible on mobile & desktop, drag/swipe to flip! */}
          {page >= 1 && page <= pages.length && (
            <div
              onPointerDown={onSpreadPointerDown}
              onPointerUp={onSpreadPointerUp}
              onPointerCancel={() => { dragStartRef.current = null; }}
              className="relative flex h-full w-full touch-pan-y overflow-hidden rounded-lg border-[3px] border-[#6e522d] bg-[#9c7645] p-1 sm:p-2 shadow-[0_28px_72px_rgba(0,0,0,0.92)]"
              style={{ perspective: "1800px" }}
            >
              {/* Stationary Left Underlay (two-page book on sm+, single crisp readable page on phones) */}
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
                <ExpLeftSheet pageNum={leftUnderlayPage} onJump={triggerFlipTo} />
              </div>

              {/* Stationary Right Underlay (full width on phones, right page on sm+) */}
              <div
                className="relative h-full w-full overflow-hidden rounded-md sm:w-1/2 sm:rounded-l-none sm:rounded-r-md"
                style={{
                  background:
                    "linear-gradient(270deg, #ede3cf 0%, #f5efe0 86%, #dfd2b8 100%)",
                  boxShadow: "inset 10px 0 20px rgba(68, 48, 22, 0.16)",
                }}
              >
                <ExpRightSheet pageNum={rightUnderlayPage} />
              </div>

              {/* Spine Shadow */}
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
                  {/* FRONT FACE — exact right-side content */}
                  <div
                    className="absolute inset-0 overflow-hidden rounded-r-md border border-[#b9aa8f]"
                    style={{
                      backfaceVisibility: "hidden",
                      background:
                        "linear-gradient(270deg, #ede3cf 0%, #f5efe0 86%, #d8cbb0 100%)",
                      boxShadow: "-12px 0 30px rgba(0,0,0,0.38)",
                    }}
                  >
                    <ExpRightSheet pageNum={turningFrontPage} />
                  </div>

                  {/* BACK FACE — exact left-side content */}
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
                    <ExpLeftSheet pageNum={turningBackPage} />
                  </div>
                </motion.div>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}
