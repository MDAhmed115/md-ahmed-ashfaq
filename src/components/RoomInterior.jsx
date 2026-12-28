import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DoorClosed, ExternalLink, LayoutGrid } from "lucide-react";
import portfolioData from "../data/portfolioData.json";
import PinnedCardArt from "./PinnedCardArt";
import FolderArt from "./FolderArt";
import WorkFolderModal from "./WorkFolderModal";
import ExperienceFolderModal from "./ExperienceFolderModal";
import CVFolderModal from "./CVFolderModal";
import MobileRoomView from "./MobileRoomView";

const { profile } = portfolioData;

/**
 * 6 thumbpinned contact cards aligned to public/assets/room-115.jpg (1024 x 576).
 * On hover, a CLEAN detached Polaroid card (no pin, no lamp overlapping WhatsApp!)
 * lifts off the wall in front of everything else (z-50), zooms slightly,
 * rotates slowly, and follows the cursor while the red pin stays pinned on the wall!
 */
const PINNED_CONTACTS = [
  {
    id: "github",
    label: "GitHub",
    handle: "@MDAhmed115",
    description: "Source code, C++/Qt desktop apps, x86 assembly & automation tools.",
    url: profile.github,
    external: true,
    left: 31.6,
    top: 20.0,
    width: 5.4,
    height: 10.6,
    pinX: 50,
    pinY: 4,
    baseRotate: 2,
    side: "right",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "Muhammed Ahmed Ashfaq",
    description: "Education, experience, certifications & professional profile.",
    url: profile.linkedin,
    external: true,
    left: 25.4,
    top: 33.4,
    width: 5.6,
    height: 10.6,
    pinX: 48,
    pinY: 4,
    baseRotate: -2,
    side: "right",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    handle: "+92 305 2440642",
    description: "Direct chat for quick questions, collaborations, or freelance work.",
    url: profile.whatsapp,
    external: true,
    left: 26.2,
    top: 48.8,
    width: 5.4,
    height: 10.6,
    pinX: 50,
    pinY: 4,
    baseRotate: -1,
    side: "right",
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@md_ahmed115",
    description: "Behind-the-scenes snapshots, design edits & personal updates.",
    url: profile.instagram,
    external: true,
    left: 63.2,
    top: 19.6,
    width: 5.4,
    height: 10.6,
    pinX: 50,
    pinY: 4,
    baseRotate: -4,
    side: "left",
  },
  {
    id: "discord",
    label: "Discord",
    handle: "Connect on Discord",
    description: "Add or message me on Discord for tech talk & gaming.",
    url: profile.discord,
    external: true,
    left: 69.2,
    top: 33.6,
    width: 5.6,
    height: 10.6,
    pinX: 50,
    pinY: 4,
    baseRotate: 2,
    side: "left",
  },
  {
    id: "gmail",
    label: "Gmail",
    handle: profile.email,
    description: "Send an email for inquiries, roles, or project discussions.",
    url: `mailto:${profile.email}`,
    external: false,
    left: 68.6,
    top: 49.0,
    width: 5.6,
    height: 10.8,
    pinX: 50,
    pinY: 4,
    baseRotate: -1,
    side: "left",
  },
];

/**
 * Standing desk folders aligned to the new public/assets/room-115.jpg (1024 x 576).
 * Generous hitboxes around each standing folder & wooden stand for easy clicking.
 */
const DESK_FOLDERS = [
  {
    id: "work",
    label: "WORK",
    subtitle: "6 Featured Projects",
    description: "Desktop apps, AI chat tools, n8n workflows, Qt scheduler & x86 assembly games.",
    left: 34.0,
    top: 53.0,
    width: 7.4,
    height: 14.2,
  },
  {
    id: "experience",
    label: "EXPERIENCE",
    subtitle: "Roles & Coursework",
    description: "FAST-NUCES BSCS, QuickBooks automation engineering & team software projects.",
    left: 46.2,
    top: 53.0,
    width: 7.2,
    height: 14.2,
  },
  {
    id: "cv",
    label: "CV",
    subtitle: "Curriculum Vitae",
    description: "Complete education history, technical skills, activities & certifications.",
    left: 58.6,
    top: 52.8,
    width: 7.4,
    height: 14.2,
  },
];

/**
 * Village-game style bobbing pointer arrow + optional timed name pill
 * floating above every clickable object in Room 115.
 */
function ObjectMarker({ label, showName, isHovered, isAnyHovered, delay = 0 }) {
  // Hide marker on the currently hovered object so the lifted card/tooltip stays crisp
  if (isHovered) return null;

  return (
    <div className="pointer-events-none absolute -top-3 left-1/2 z-30 flex -translate-x-1/2 -translate-y-full flex-col items-center">
      {/* Timed floating name label — shows on room enter / folder close / click, hides on hover or timeout */}
      <AnimatePresence>
        {showName && !isAnyHovered && (
          <motion.span
            initial={{ opacity: 0, y: 6, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.92 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="mb-1 whitespace-nowrap rounded-md border border-amber-300/75 bg-[#050608]/95 px-2.5 py-0.5 text-xs sm:text-[13px] leading-tight tracking-[0.12em] text-amber-200 uppercase shadow-[0_6px_18px_rgba(0,0,0,0.9),0_0_12px_rgba(252,211,77,0.28)]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>

      {/* Bobbing golden pointer arrow — always stays visible! */}
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{
          duration: 1.45,
          repeat: Infinity,
          ease: "easeInOut",
          delay,
        }}
        className="flex flex-col items-center drop-shadow-[0_3px_8px_rgba(0,0,0,0.95)]"
      >
        <svg
          width="20"
          height="18"
          viewBox="0 0 20 18"
          fill="none"
          aria-hidden="true"
          className="drop-shadow-[0_0_8px_rgba(252,211,77,0.85)]"
        >
          <path
            d="M10 16.5L1.8 4.2C1.2 3.3 1.85 2 2.95 2H17.05C18.15 2 18.8 3.3 18.2 4.2L10 16.5Z"
            fill="#fcd34d"
            stroke="#0b0906"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M10 11.5L5.8 4.6H14.2L10 11.5Z"
            fill="#fff4c4"
            opacity="0.7"
          />
        </svg>
      </motion.div>
    </div>
  );
}

/** High-contrast, large, mobile-readable game-style dossier tooltip */
function ItemTooltip({ label, handle, description, hasLink, actionHint, side = "right" }) {
  const posClasses =
    side === "right"
      ? "left-[calc(100%+28px)] top-1/2 -translate-y-1/2"
      : side === "left"
      ? "right-[calc(100%+28px)] top-1/2 -translate-y-1/2"
      : side === "top"
      ? "bottom-[calc(100%+22px)] left-1/2 -translate-x-1/2"
      : "top-[calc(100%+22px)] left-1/2 -translate-x-1/2";

  const initialOffset =
    side === "right"
      ? { x: -12, y: 0 }
      : side === "left"
      ? { x: 12, y: 0 }
      : side === "top"
      ? { x: 0, y: 12 }
      : { x: 0, y: -12 };

  const arrowClasses =
    side === "right"
      ? "-left-[8px] top-1/2 -translate-y-1/2 border-b-2 border-l-2"
      : side === "left"
      ? "-right-[8px] top-1/2 -translate-y-1/2 border-t-2 border-r-2"
      : side === "top"
      ? "-bottom-[8px] left-1/2 -translate-x-1/2 border-b-2 border-r-2"
      : "-top-[8px] left-1/2 -translate-x-1/2 border-t-2 border-l-2";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, ...initialOffset }}
      animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, ...initialOffset }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className={`pointer-events-none absolute z-[70] w-[265px] sm:w-[320px] rounded-xl border-2 border-amber-300/75 bg-[#040507] px-4 py-3.5 text-left shadow-[0_20px_52px_rgba(0,0,0,0.98),0_0_28px_rgba(245,190,85,0.2)] ${posClasses}`}
    >
      {/* Pointer diamond */}
      <span
        className={`absolute h-3.5 w-3.5 rotate-45 border-amber-300/75 bg-[#040507] ${arrowClasses}`}
      />

      {/* Heading in American Captain */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.95)]" />
          <span
            className="text-xl sm:text-2xl leading-none tracking-[0.08em] text-amber-200 uppercase"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {label}
          </span>
        </div>
        {hasLink && <ExternalLink className="h-4 w-4 shrink-0 text-amber-300/90" />}
      </div>

      {/* Handle in JMH Typewriter */}
      <p
        className="mt-1.5 text-xs sm:text-[13px] font-bold text-amber-100/85 break-all"
        style={{ fontFamily: "var(--font-body)" }}
      >
        {handle}
      </p>

      {/* Body description in JMH Typewriter — large & readable! */}
      <p
        className="mt-2 text-[13px] sm:text-[14px] leading-relaxed text-[#f0f2f5]"
        style={{ fontFamily: "var(--font-body)" }}
      >
        {description}
      </p>

      {actionHint && (
        <p
          className="mt-2.5 text-xs tracking-[0.14em] text-amber-300 uppercase"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {actionHint}
        </p>
      )}
    </motion.div>
  );
}

/** Detached pinned card: pin stays on the wall while the clean Polaroid lifts ABOVE lamp & everything! */
function PinnedCard({
  pin,
  index,
  isActive,
  showNames,
  isAnyHovered,
  onEnter,
  onLeave,
  onInteract,
}) {
  const [cursorOffset, setCursorOffset] = useState({ x: 0, y: 0, rx: 0, ry: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setCursorOffset({
      x: nx * 20,
      y: ny * 20,
      rx: -ny * 20,
      ry: nx * 20,
    });
  };

  const handleLeave = () => {
    setCursorOffset({ x: 0, y: 0, rx: 0, ry: 0 });
    onLeave();
  };

  return (
    <div
      data-hover-id={pin.id}
      onMouseEnter={onEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleLeave}
      className={`absolute ${isActive ? "z-[60]" : "z-20"}`}
      style={{
        left: `${pin.left}%`,
        top: `${pin.top}%`,
        width: `${pin.width}%`,
        height: `${pin.height}%`,
        perspective: "650px",
      }}
    >
      {/* Bobbing game marker + timed name label */}
      <ObjectMarker
        label={pin.label}
        showName={showNames}
        isHovered={isActive}
        isAnyHovered={isAnyHovered}
        delay={index * 0.14}
      />

      {/* Wall cavity + persistent red thumbpin staying right on the board while detached */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="pointer-events-none absolute inset-0"
          >
            {/* Dark recessed wall shadow behind removed photo */}
            <div className="absolute inset-0 rounded-[2px] bg-[#0e0c0a]/80 shadow-[inset_0_2px_10px_rgba(0,0,0,0.95)]" />
            {/* Tiny red thumbpin remaining stuck in the wall! */}
            <div
              className="absolute z-10 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#591313] shadow-[0_2px_5px_rgba(0,0,0,0.9)]"
              style={{
                left: `${pin.pinX}%`,
                top: `${pin.pinY}%`,
                background: "radial-gradient(circle at 35% 30%, #ff6b6b 0%, #c92a2a 55%, #691010 100%)",
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Detached clean Polaroid card — lifts IN FRONT of the desk lamp & everything else! */}
      <a
        href={pin.url}
        target={pin.external ? "_blank" : undefined}
        rel={pin.external ? "noopener noreferrer" : undefined}
        onClick={onInteract}
        onFocus={onEnter}
        onBlur={handleLeave}
        aria-label={`${pin.label}: ${pin.handle}`}
        className="relative z-20 block h-full w-full focus:outline-none"
        style={{ transformStyle: "preserve-3d" }}
      >
        <motion.div
          className="relative h-full w-full rounded-[2px]"
          style={{
            transformOrigin: "center center",
            transformStyle: "preserve-3d",
            boxShadow: isActive
              ? "0 22px 42px rgba(0, 0, 0, 0.9), 0 0 24px rgba(252, 211, 77, 0.35)"
              : "none",
          }}
          animate={
            isActive
              ? {
                  scale: 1.28,
                  x: cursorOffset.x,
                  y: cursorOffset.y - 8,
                  rotateX: cursorOffset.rx,
                  rotateY: cursorOffset.ry,
                  rotateZ: [pin.baseRotate - 4, pin.baseRotate + 4, pin.baseRotate - 4],
                  opacity: 1,
                }
              : {
                  scale: 1,
                  x: 0,
                  y: 0,
                  rotateX: 0,
                  rotateY: 0,
                  rotateZ: 0,
                  opacity: 0,
                }
          }
          transition={
            isActive
              ? {
                  scale: { type: "spring", stiffness: 280, damping: 20 },
                  x: { type: "spring", stiffness: 220, damping: 18 },
                  y: { type: "spring", stiffness: 220, damping: 18 },
                  rotateX: { type: "spring", stiffness: 220, damping: 18 },
                  rotateY: { type: "spring", stiffness: 220, damping: 18 },
                  rotateZ: { duration: 3.4, repeat: Infinity, ease: "easeInOut" },
                  opacity: { duration: 0.12 },
                }
              : {
                  type: "spring",
                  stiffness: 240,
                  damping: 22,
                  opacity: { duration: 0.18 },
                }
          }
        >
          <PinnedCardArt id={pin.id} />
        </motion.div>
      </a>

      {/* Large readable tooltip anchored right next to the lifted card */}
      <AnimatePresence>
        {isActive && (
          <ItemTooltip
            label={pin.label}
            handle={pin.handle}
            description={pin.description}
            hasLink={true}
            actionHint="Click photo to open →"
            side={pin.side}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

/** Interactive desk folder: standalone portrait book-style folder lifted above the table */
function DeskFolder({
  folder,
  index,
  isActive,
  showNames,
  isAnyHovered,
  onEnter,
  onLeave,
  onClick,
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, rz: 0 });
  const isClickable = Boolean(onClick);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -ny * 14,
      ry: nx * 16,
      rz: nx * 6,
    });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, rz: 0 });
    onLeave();
  };

  return (
    <div
      data-hover-id={folder.id}
      onMouseEnter={onEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleLeave}
      onClick={isClickable ? onClick : undefined}
      role={isClickable ? "button" : undefined}
      tabIndex={isClickable ? 0 : undefined}
      onKeyDown={
        isClickable
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      data-interactive={isClickable ? "true" : undefined}
      className={`absolute ${isActive ? "z-[65]" : "z-20"} ${
        isClickable ? "cursor-pointer" : ""
      }`}
      style={{
        left: `${folder.left}%`,
        top: `${folder.top}%`,
        width: `${folder.width}%`,
        height: `${folder.height}%`,
        perspective: "700px",
      }}
    >
      {/* Bobbing game marker + timed name label */}
      <ObjectMarker
        label={folder.label}
        showName={showNames}
        isHovered={isActive}
        isAnyHovered={isAnyHovered}
        delay={0.35 + index * 0.16}
      />

      {/* Subtle dark shadow left on the wooden table underneath */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 0.72, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.22 }}
            className="pointer-events-none absolute inset-x-[8%] bottom-[4%] z-10 h-[34%] rounded-full bg-black/85 blur-[10px]"
          />
        )}
      </AnimatePresence>

      {/* Standalone upright folder lifted smoothly up off its wooden stand (NO zoom!) */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            className="pointer-events-none absolute left-1/2 bottom-[6%] z-20"
            style={{
              width: "100%",
              aspectRatio: "3 / 4",
              marginLeft: "-50%",
              transformOrigin: "center bottom",
              transformStyle: "preserve-3d",
            }}
            initial={{ opacity: 0, y: 8, rotateX: 0, rotateY: 0, rotateZ: 0 }}
            animate={{
              opacity: 1,
              y: -30,
              rotateX: tilt.rx,
              rotateY: tilt.ry,
              rotateZ: tilt.rz,
            }}
            exit={{ opacity: 0, y: 8, rotateX: 0, rotateY: 0, rotateZ: 0 }}
            transition={{
              opacity: { duration: 0.14 },
              y: { type: "spring", stiffness: 260, damping: 22 },
              rotateX: { type: "spring", stiffness: 220, damping: 20 },
              rotateY: { type: "spring", stiffness: 220, damping: 20 },
              rotateZ: { type: "spring", stiffness: 220, damping: 20 },
            }}
          >
            <FolderArt label={folder.label} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Large readable tooltip popping cleanly ABOVE the lifted standing folder */}
      <AnimatePresence>
        {isActive && (
          <div className="pointer-events-none absolute inset-x-0 -top-[165%] z-30 flex justify-center">
            <ItemTooltip
              label={folder.label}
              handle={folder.subtitle}
              description={folder.description}
              hasLink={isClickable}
              actionHint={isClickable ? "Click to open folder →" : "Locked for next phase"}
              side="top"
            />
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function shouldOpenRoomByDefault() {
  if (typeof window === "undefined") return true;
  // Opens Room View on desktops, laptops, and mobile browsers in Desktop mode (>= 900px).
  // Opens Card View on normal mobile portrait/small screens (< 900px).
  return window.innerWidth >= 900;
}

export default function RoomInterior({ onBackToDoor }) {
  const [hoveredId, setHoveredId] = useState(null);
  const [activeFolder, setActiveFolder] = useState(null); // null | "work" | "experience" | "cv"
  const [showNames, setShowNames] = useState(false);
  const [showViewHint, setShowViewHint] = useState(true);
  const [viewMode, setViewMode] = useState(() =>
    shouldOpenRoomByDefault() ? "room" : "card"
  );
  const [portraitOffset, setPortraitOffset] = useState({ x: 0, y: 0, rx: 0, ry: 0 });
  const scrollRef = useRef(null);
  const touchHoldTimer = useRef(null);
  const touchHoldActive = useRef(false);
  const namesTimerRef = useRef(null);

  // Auto-hide the Room View toggle discovery popup after 4.5s
  useEffect(() => {
    if (!showViewHint) return;
    const t = setTimeout(() => setShowViewHint(false), 4500);
    return () => clearTimeout(t);
  }, [showViewHint, viewMode]);

  // Show interactive object names alongside bobbing markers for 4.5s, then fade names away
  const triggerShowNames = (delayMs = 0) => {
    clearTimeout(namesTimerRef.current);
    const start = () => {
      setShowNames(true);
      namesTimerRef.current = setTimeout(() => {
        setShowNames(false);
      }, 4500);
    };
    if (delayMs > 0) {
      namesTimerRef.current = setTimeout(start, delayMs);
    } else {
      start();
    }
  };

  // Trigger names right after entering the room (iris reveal completes)
  useEffect(() => {
    triggerShowNames(700);
    return () => clearTimeout(namesTimerRef.current);
  }, []);

  // Immediately hide floating names as soon as the user hovers any interactive object
  const handleHoverEnter = (id) => {
    setHoveredId(id);
    if (showNames) {
      clearTimeout(namesTimerRef.current);
      setShowNames(false);
    }
  };

  const handleCloseFolder = () => {
    setActiveFolder(null);
    triggerShowNames(180);
  };

  // Preload exact no-folder room images so swapping on hover is instant with zero flicker
  useEffect(() => {
    [
      "/assets/room-115-no-work.jpg",
      "/assets/room-115-no-exp.jpg",
      "/assets/room-115-no-cv.jpg",
    ].forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  // On mobile/portrait, auto-center the horizontal scroll right on the portrait & pinned cards
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const center = () => {
      if (el.scrollWidth > el.clientWidth) {
        el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
      }
    };
    center();
    const t = setTimeout(center, 180);
    return () => clearTimeout(t);
  }, []);

  // Mobile touch-hold hover activation: hold briefly and drag finger across items to preview hover!
  const inspectAtPoint = (clientX, clientY) => {
    const el = document.elementFromPoint(clientX, clientY);
    const hit = el?.closest?.("[data-hover-id]");
    const nextId = hit?.getAttribute("data-hover-id") || null;
    setHoveredId(nextId);
  };

  const handleTouchStart = (e) => {
    if (activeFolder || e.touches.length !== 1) return;
    const t = e.touches[0];
    const startX = t.clientX;
    const startY = t.clientY;
    clearTimeout(touchHoldTimer.current);
    touchHoldTimer.current = setTimeout(() => {
      touchHoldActive.current = true;
      inspectAtPoint(startX, startY);
    }, 180);
  };

  const handleTouchMove = (e) => {
    if (activeFolder || e.touches.length !== 1) return;
    if (touchHoldActive.current) {
      // While touch-holding, prevent horizontal pan so finger glides smoothly across items
      e.preventDefault();
      const t = e.touches[0];
      inspectAtPoint(t.clientX, t.clientY);
    } else {
      // If user immediately swipes to scroll, cancel the touch-hold timer
      clearTimeout(touchHoldTimer.current);
    }
  };

  const handleTouchEnd = () => {
    clearTimeout(touchHoldTimer.current);
    if (touchHoldActive.current) {
      touchHoldActive.current = false;
      setHoveredId(null);
    }
  };

  const handlePortraitMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPortraitOffset({ x: nx * 10, y: ny * 10, rx: -ny * 8, ry: nx * 8 });
  };

  return (
    <motion.div
      className="print-flow-root fixed inset-0 z-30 flex items-center justify-center overflow-hidden bg-[#060709] select-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Card View (default on normal mobile; available on desktop/laptop via toggle!) */}
      {viewMode === "card" && (
        <div className="no-print h-full w-full">
          <MobileRoomView
            onBackToDoor={onBackToDoor}
            onOpenFolder={(id) => setActiveFolder(id)}
            showRoomHint={showViewHint}
            onSwitchToBoard={() => {
              setViewMode("room");
              setShowViewHint(true);
              triggerShowNames(250);
            }}
          />
        </div>
      )}

      {/* Seamless revealing iris into Room 115 interactive board (default on desktop & mobile Desktop mode) */}
      <motion.div
        ref={scrollRef}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        className={`no-print room-scroll-container h-full w-full items-center justify-start lg:justify-center lg:overflow-hidden ${
          viewMode === "room" ? "flex" : "hidden"
        }`}
        initial={{
          clipPath: "circle(6% at 50% 48%)",
          scale: 1.14,
          filter: "brightness(0.42)",
        }}
        animate={{
          clipPath: "circle(145% at 50% 48%)",
          scale: 1,
          filter: "brightness(1)",
        }}
        exit={{
          opacity: 0,
          scale: 0.96,
          transition: { duration: 0.45, ease: "easeIn" },
        }}
        transition={{
          clipPath: { duration: 1.15, ease: [0.22, 1, 0.36, 1] },
          scale: { duration: 1.25, ease: [0.22, 1, 0.36, 1] },
          filter: { duration: 1.05, ease: "easeOut" },
        }}
      >
        {/* Exact 16:9 aspect-locked Room 115 image stage */}
        <div className="room-photo-stage relative">
          {/* Base untouched Room 115 image */}
          <img
            src="/assets/room-115.jpg"
            alt="Inside Room 115 — Muhammed Ahmed Ashfaq"
            className="pointer-events-none block h-full w-full object-fill"
            draggable="false"
          />

          {/* Exact user-provided no-folder room variants — swapped seamlessly on folder hover! */}
          <img
            src="/assets/room-115-no-work.jpg"
            alt=""
            aria-hidden="true"
            draggable="false"
            className={`pointer-events-none absolute inset-0 h-full w-full object-fill transition-opacity duration-150 ${
              hoveredId === "work" ? "opacity-100" : "opacity-0"
            }`}
          />
          <img
            src="/assets/room-115-no-exp.jpg"
            alt=""
            aria-hidden="true"
            draggable="false"
            className={`pointer-events-none absolute inset-0 h-full w-full object-fill transition-opacity duration-150 ${
              hoveredId === "experience" ? "opacity-100" : "opacity-0"
            }`}
          />
          <img
            src="/assets/room-115-no-cv.jpg"
            alt=""
            aria-hidden="true"
            draggable="false"
            className={`pointer-events-none absolute inset-0 h-full w-full object-fill transition-opacity duration-150 ${
              hoveredId === "cv" ? "opacity-100" : "opacity-0"
            }`}
          />

          {/* Center portrait subtle lift & readable bio card */}
          <div
            data-hover-id="portrait"
            onMouseEnter={() => handleHoverEnter("portrait")}
            onMouseMove={handlePortraitMove}
            onMouseLeave={() => {
              setHoveredId(null);
              setPortraitOffset({ x: 0, y: 0, rx: 0, ry: 0 });
            }}
            className={`absolute ${hoveredId === "portrait" ? "z-30" : "z-10"}`}
            style={{
              left: "43.2%",
              top: "26.6%",
              width: "13.6%",
              height: "27.6%",
              perspective: "800px",
            }}
          >
            <motion.div
              className="relative h-full w-full overflow-hidden rounded-[2px]"
              animate={
                hoveredId === "portrait"
                  ? {
                      scale: 1.05,
                      x: portraitOffset.x,
                      y: portraitOffset.y,
                      rotateX: portraitOffset.rx,
                      rotateY: portraitOffset.ry,
                    }
                  : { scale: 1, x: 0, y: 0, rotateX: 0, rotateY: 0 }
              }
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              style={{
                boxShadow:
                  hoveredId === "portrait"
                    ? "0 18px 34px rgba(0,0,0,0.82), 0 0 0 1px rgba(252,211,77,0.45)"
                    : "none",
              }}
            >
              <img
                src="/assets/room-115.jpg"
                alt=""
                aria-hidden="true"
                draggable="false"
                className={`pointer-events-none absolute max-w-none transition-opacity duration-150 ${
                  hoveredId === "portrait" ? "opacity-100" : "opacity-0"
                }`}
                style={{
                  width: `${(100 / 13.6) * 100}%`,
                  height: `${(100 / 27.6) * 100}%`,
                  left: `${(-43.2 / 13.6) * 100}%`,
                  top: `${(-26.6 / 27.6) * 100}%`,
                }}
              />
            </motion.div>

            <AnimatePresence>
              {hoveredId === "portrait" && (
                <ItemTooltip
                  label={profile.name}
                  handle={`${profile.location} · FAST-NUCES`}
                  description={profile.headline}
                  hasLink={false}
                  side="bottom"
                />
              )}
            </AnimatePresence>
          </div>

          {/* 6 Interactive Detached Pinned Contact Pictures */}
          {PINNED_CONTACTS.map((pin, idx) => (
            <PinnedCard
              key={pin.id}
              pin={pin}
              index={idx}
              isActive={hoveredId === pin.id}
              showNames={showNames}
              isAnyHovered={hoveredId !== null}
              onEnter={() => handleHoverEnter(pin.id)}
              onLeave={() => setHoveredId(null)}
              onInteract={() => triggerShowNames(150)}
            />
          ))}

          {/* 3 Interactive Desk Folders — WORK, EXPERIENCE & CV are all clickable! */}
          {DESK_FOLDERS.map((folder, idx) => (
            <DeskFolder
              key={folder.id}
              folder={folder}
              index={idx}
              isActive={hoveredId === folder.id}
              showNames={showNames}
              isAnyHovered={hoveredId !== null}
              onEnter={() => handleHoverEnter(folder.id)}
              onLeave={() => setHoveredId(null)}
              onClick={() => {
                setHoveredId(null);
                clearTimeout(namesTimerRef.current);
                setShowNames(false);
                setActiveFolder(folder.id);
              }}
            />
          ))}
        </div>
      </motion.div>

      {/* Subtle warm ambient vignette */}
      <div
        className="no-print pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 78% 78% at 50% 48%, transparent 50%, rgba(5, 6, 8, 0.46) 100%)",
        }}
      />

      {/* Back to Door control (shown in Room View) */}
      {viewMode === "room" && (
        <motion.button
          type="button"
          onClick={onBackToDoor}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.4 }}
          className="no-print font-heading fixed top-4 left-4 z-40 flex items-center gap-2 rounded-full border border-white/20 bg-black/70 px-5 py-2.5 text-sm sm:text-base tracking-[0.12em] text-amber-100 uppercase backdrop-blur-md transition hover:border-amber-300/60 hover:bg-black/90 hover:text-amber-200"
        >
          <DoorClosed className="h-4 w-4" />
          <span>Back to Door</span>
        </motion.button>
      )}

      {/* Switch to Card View button + timed discovery popup — available on all devices */}
      {viewMode === "room" && (
        <div className="no-print fixed top-4 right-4 z-40">
          <motion.button
            type="button"
            onClick={() => {
              setHoveredId(null);
              setViewMode("card");
              setShowViewHint(true);
            }}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.4 }}
            className="font-heading flex items-center gap-2 rounded-full border border-amber-300/45 bg-black/75 px-4 py-2.5 text-sm sm:text-base tracking-[0.1em] text-amber-200 uppercase backdrop-blur-md transition hover:border-amber-200 hover:bg-black/90 hover:text-white"
          >
            <LayoutGrid className="h-4 w-4" />
            <span>Card View</span>
          </motion.button>

          <AnimatePresence>
            {showViewHint && (
              <motion.button
                type="button"
                onClick={() => {
                  setHoveredId(null);
                  setShowViewHint(false);
                  setViewMode("card");
                }}
                initial={{ opacity: 0, y: -6, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.94 }}
                transition={{ delay: 0.85, duration: 0.25 }}
                className="absolute right-0 top-[calc(100%+10px)] z-50 w-[195px] rounded-lg border border-amber-300/75 bg-[#050608]/95 px-3 py-2 text-left shadow-[0_12px_28px_rgba(0,0,0,0.9),0_0_16px_rgba(252,211,77,0.22)]"
              >
                <span className="pointer-events-none absolute -top-[6px] right-6 h-2.5 w-2.5 rotate-45 border-t border-l border-amber-300/75 bg-[#050608]" />
                <p
                  className="text-[11px] font-bold leading-snug text-amber-100"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  Switch to Card View
                </p>
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Open Desk Folder Modals — closing any folder re-shows names + markers! */}
      <AnimatePresence>
        {activeFolder === "work" && (
          <WorkFolderModal onClose={handleCloseFolder} />
        )}
        {activeFolder === "experience" && (
          <ExperienceFolderModal onClose={handleCloseFolder} />
        )}
        {activeFolder === "cv" && (
          <CVFolderModal onClose={handleCloseFolder} />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
