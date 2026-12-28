import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  DoorClosed,
  ExternalLink,
  FolderOpen,
  Briefcase,
  FileText,
  Eye,
} from "lucide-react";
import portfolioData from "../data/portfolioData.json";
import PinnedCardArt from "./PinnedCardArt";

const { profile } = portfolioData;

const MOBILE_CONTACTS = [
  { id: "github", label: "GitHub", sub: "@MDAhmed115", url: profile.github, external: true },
  { id: "linkedin", label: "LinkedIn", sub: "Profile", url: profile.linkedin, external: true },
  { id: "whatsapp", label: "WhatsApp", sub: "+92 305 2440642", url: profile.whatsapp, external: true },
  { id: "instagram", label: "Instagram", sub: "@md_ahmed115", url: profile.instagram, external: true },
  { id: "discord", label: "Discord", sub: "Connect", url: profile.discord, external: true },
  { id: "gmail", label: "Gmail", sub: "Email me", url: `mailto:${profile.email}`, external: false },
];

const MOBILE_FOLDERS = [
  {
    id: "work",
    label: "WORK",
    sub: `${portfolioData.projects?.length || 6} Featured Projects`,
    desc: "Desktop apps, AI tools, n8n workflows & x86 assembly games.",
    Icon: FolderOpen,
  },
  {
    id: "experience",
    label: "EXPERIENCE",
    sub: "Roles & Credentials",
    desc: "FAST-NUCES BSCS, automation engineering & leadership.",
    Icon: Briefcase,
  },
  {
    id: "cv",
    label: "CV",
    sub: "Clean A4 Resume",
    desc: "Complete resume with print / save as PDF support.",
    Icon: FileText,
  },
];

/**
 * Dedicated crisp, readable mobile layout for Room 115 (< 1024px)
 * so iPhone, Google Pixel, and Android users get large, effortless
 * tap targets and readable typography without needing Desktop mode.
 */
export default function MobileRoomView({
  onBackToDoor,
  onOpenFolder,
  onSwitchToBoard,
  showRoomHint = false,
}) {
  const [hintVisible, setHintVisible] = useState(showRoomHint);

  useEffect(() => {
    setHintVisible(showRoomHint);
    if (!showRoomHint) return;
    const t = setTimeout(() => setHintVisible(false), 4500);
    return () => clearTimeout(t);
  }, [showRoomHint]);

  return (
    <div className="no-print relative flex h-full w-full flex-col overflow-y-auto bg-[#07090c] text-[#f2ece4]">
      {/* Subtle blurred Room 115 backdrop */}
      <div
        className="pointer-events-none fixed inset-0 opacity-20"
        style={{
          backgroundImage: "url('/assets/room-115.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(10px) brightness(0.65)",
        }}
      />
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,8,11,0.82) 0%, rgba(7,9,12,0.92) 45%, rgba(5,6,8,0.98) 100%)",
        }}
      />

      {/* Sticky Top Bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between gap-2 border-b border-amber-300/15 bg-[#07090c]/88 px-4 py-3 backdrop-blur-md">
        <button
          type="button"
          onClick={onBackToDoor}
          className="font-heading flex items-center gap-1.5 rounded-full border border-white/20 bg-black/70 px-3.5 py-2 text-sm tracking-[0.1em] text-amber-100 uppercase transition active:scale-95"
        >
          <DoorClosed className="h-4 w-4 text-amber-300" />
          <span>Door</span>
        </button>

        <span
          className="text-lg tracking-[0.16em] text-amber-200 uppercase"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Room 115
        </span>

        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setHintVisible(false);
              onSwitchToBoard();
            }}
            className="font-heading flex items-center gap-1.5 rounded-full border border-amber-300/50 bg-amber-400/15 px-3.5 py-2 text-xs sm:text-sm tracking-[0.1em] text-amber-200 uppercase transition hover:bg-amber-400/25 active:scale-95"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>Room View</span>
          </button>

          {/* Timed discovery popup pointing straight at the Room View button */}
          <AnimatePresence>
            {hintVisible && (
              <motion.button
                type="button"
                onClick={() => {
                  setHintVisible(false);
                  onSwitchToBoard();
                }}
                initial={{ opacity: 0, y: -6, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.94 }}
                transition={{ delay: 0.3, duration: 0.25 }}
                className="absolute right-0 top-[calc(100%+10px)] z-50 w-[195px] rounded-lg border border-amber-300/75 bg-[#050608]/95 px-3 py-2 text-left shadow-[0_12px_28px_rgba(0,0,0,0.9),0_0_16px_rgba(252,211,77,0.22)]"
              >
                <span className="pointer-events-none absolute -top-[6px] right-6 h-2.5 w-2.5 rotate-45 border-t border-l border-amber-300/75 bg-[#050608]" />
                <p
                  className="text-[11px] font-bold leading-snug text-amber-100"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  Switch to Room View
                </p>
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Scrollable Content */}
      <div className="relative z-10 mx-auto w-full max-w-lg space-y-6 px-4 pb-12 pt-5">
        {/* Profile Card */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="flex items-center gap-4 rounded-2xl border border-amber-300/25 bg-[#0c0f14]/90 p-4 shadow-[0_14px_38px_rgba(0,0,0,0.65)]"
        >
          <img
            src="/cv-pic.jpg"
            alt={profile.name}
            className="h-20 w-20 shrink-0 rounded-xl border-2 border-amber-300/45 object-cover shadow-md"
          />
          <div className="min-w-0">
            <h1
              className="text-2xl leading-tight tracking-[0.06em] text-amber-200 uppercase"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {profile.name}
            </h1>
            <p
              className="mt-0.5 text-xs text-amber-100/80"
              style={{ fontFamily: "var(--font-body)" }}
            >
              {profile.location} · FAST-NUCES
            </p>
            <p
              className="mt-1.5 text-[12px] leading-snug text-slate-300"
              style={{ fontFamily: "var(--font-body)" }}
            >
              {profile.headline}
            </p>
          </div>
        </motion.section>

        {/* Desk Folders Section */}
        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-amber-300 shadow-[0_0_8px_rgba(252,211,77,0.9)]" />
            <h2
              className="text-xl tracking-[0.12em] text-amber-200 uppercase"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Case Folders
            </h2>
          </div>

          <div className="space-y-3">
            {MOBILE_FOLDERS.map((folder, i) => {
              const Icon = folder.Icon;
              return (
                <motion.button
                  key={folder.id}
                  type="button"
                  onClick={() => onOpenFolder(folder.id)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.3 }}
                  className="flex w-full items-center gap-4 rounded-xl border-2 border-[#7b5d36] bg-gradient-to-br from-[#d8b581] via-[#c1975f] to-[#a67c47] p-4 text-left text-[#1c1610] shadow-[0_10px_26px_rgba(0,0,0,0.55)] transition active:scale-[0.98]"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#5f4421]/40 bg-[#2a1d0d]/15">
                    <Icon className="h-6 w-6 text-[#24190c]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span
                        className="text-2xl leading-none tracking-[0.08em] uppercase"
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        {folder.label}
                      </span>
                      <span
                        className="shrink-0 text-[11px] font-bold text-[#3f2c15]"
                        style={{ fontFamily: "var(--font-body)" }}
                      >
                        {folder.sub}
                      </span>
                    </div>
                    <p
                      className="mt-1 text-[12px] leading-snug text-[#2f2213]"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {folder.desc}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </section>

        {/* Pinned Contacts Grid */}
        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.9)]" />
            <h2
              className="text-xl tracking-[0.12em] text-amber-200 uppercase"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Pinned Contacts
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {MOBILE_CONTACTS.map((c, i) => (
              <motion.a
                key={c.id}
                href={c.url}
                target={c.external ? "_blank" : undefined}
                rel={c.external ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.16 + i * 0.04, duration: 0.28 }}
                className="flex items-center gap-3 rounded-xl border border-white/15 bg-[#0c0f14]/92 p-3 shadow-md transition active:scale-[0.97] active:border-amber-300/60"
              >
                <div className="h-12 w-10 shrink-0 overflow-hidden rounded-[2px] shadow">
                  <PinnedCardArt id={c.id} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className="truncate text-lg leading-none tracking-[0.06em] text-amber-100 uppercase"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {c.label}
                    </span>
                    <ExternalLink className="h-3 w-3 shrink-0 text-amber-300/75" />
                  </div>
                  <p
                    className="mt-1 truncate text-[10.5px] text-slate-300"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {c.sub}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
