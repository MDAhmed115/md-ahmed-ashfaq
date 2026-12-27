import React, { useRef, useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX, RotateCcw, ArrowRight } from "lucide-react";
import BrassKey from "./BrassKey";
import {
  playKeyPickup,
  playKeyInsert,
  playUnlockTurn,
  playHandleDown,
  playDoorOpen,
  startWindAmbience,
  setWindMuted,
  stopWindAmbience,
} from "../utils/sound";

/**
 * Exact pixel-aligned coordinates from public/assets/door-ref.jpg (1024 x 576):
 *   Inner door leaf: x = 392..626 (38.28%..61.13%), y = 70..576 (12.15%..100%)
 *   Keyhole slit center: x = 590.5 (57.67%), y = 266.5 (46.27%)
 *   Handle rosette pivot: x = 602 (58.79%), y = 335 (58.16%)
 *   Handle lever bar: x = 562..608 (54.88%..59.38%), y = 329..342 (57.12%..59.38%)
 *   Hanging key patch: x = 682..712 (66.60%..69.53%), y = 267..329 (46.35%..57.12%)
 */
const DOOR_RECT = {
  left: 38.28,
  top: 12.15,
  width: 22.85,
  height: 87.85,
};

export default function DoorScene({ onEnterRoom }) {
  const [stage, setStage] = useState("hanging"); // hanging | held | inserting | unlocked | opening | open | entering
  const [muted, setMuted] = useState(false);
  const [dragPos, setDragPos] = useState({ x: 0, y: 0 });
  const [isDraggingKey, setIsDraggingKey] = useState(false);
  const [overKeyhole, setOverKeyhole] = useState(false);
  const [handleAngle, setHandleAngle] = useState(0);
  const [isDraggingHandle, setIsDraggingHandle] = useState(false);
  const [lockedShake, setLockedShake] = useState(false);

  const keyholeRef = useRef(null);
  const doorScrollRef = useRef(null);
  const handleStartY = useRef(0);
  const stageRef = useRef(stage);
  stageRef.current = stage;

  // On mobile/portrait, auto-center horizontal scroll on the door + right key holder (53% width)
  useEffect(() => {
    const el = doorScrollRef.current;
    if (!el) return;
    const center = () => {
      if (el.scrollWidth > el.clientWidth) {
        el.scrollLeft = el.scrollWidth * 0.53 - el.clientWidth / 2;
      }
    };
    center();
    const t = setTimeout(center, 150);
    return () => clearTimeout(t);
  }, []);

  // Start ambient wind loop while outside the door; unlock smoothly on first gesture if autoplay blocked
  useEffect(() => {
    startWindAmbience(muted);
    const unlock = () => {
      if (!muted) startWindAmbience(false);
    };
    window.addEventListener("pointerdown", unlock, { once: true });
    return () => {
      window.removeEventListener("pointerdown", unlock);
      stopWindAmbience();
    };
  }, []);

  // Sync mute state with looping wind audio
  useEffect(() => {
    setWindMuted(muted);
  }, [muted]);

  const triggerLockedShake = useCallback(() => {
    setLockedShake(true);
    setTimeout(() => setLockedShake(false), 380);
  }, []);

  const isNearKeyhole = useCallback((clientX, clientY) => {
    if (!keyholeRef.current) return false;
    const rect = keyholeRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    return Math.hypot(clientX - cx, clientY - cy) < 62;
  }, []);

  // Insert key straight INTO the keyhole and rotate to unlock
  const performInsertAndUnlock = useCallback(() => {
    if (stageRef.current !== "held" && stageRef.current !== "hanging") return;
    setIsDraggingKey(false);
    setOverKeyhole(false);
    setStage("inserting");
    playKeyInsert(muted);

    setTimeout(() => {
      playUnlockTurn(muted);
      setStage("unlocked");
    }, 640);
  }, [muted]);

  // Move lever handle down and swing exact photo door leaf open
  const triggerOpenDoor = useCallback(() => {
    if (stageRef.current !== "unlocked") return;
    setHandleAngle(34);
    playHandleDown(muted);
    setStage("opening");

    setTimeout(() => {
      playDoorOpen(muted);
    }, 180);

    setTimeout(() => {
      setStage("open");
    }, 1450);
  }, [muted]);

  // Step through the dark open doorway -> seamless zoom & reveal directly into Room 115
  const handleEnterRoom = useCallback(() => {
    if (stageRef.current !== "open") return;
    setStage("entering");
    stopWindAmbience();
    // Trigger RoomInterior reveal right as the camera crosses the doorway threshold
    setTimeout(() => {
      onEnterRoom?.();
    }, 340);
  }, [onEnterRoom]);

  // Pick up key from right-side holder
  const onKeyPointerDown = (e) => {
    if (stage !== "hanging" && stage !== "held") return;
    e.preventDefault();
    e.stopPropagation();
    if (stage === "hanging") playKeyPickup(muted);
    setStage("held");
    setIsDraggingKey(true);
    setDragPos({ x: e.clientX, y: e.clientY });
    setOverKeyhole(isNearKeyhole(e.clientX, e.clientY));
  };

  // Global pointer tracking for key drag/carry
  useEffect(() => {
    if (stage !== "held") return;

    const onMove = (e) => {
      setDragPos({ x: e.clientX, y: e.clientY });
      setOverKeyhole(isNearKeyhole(e.clientX, e.clientY));
    };

    const onUp = (e) => {
      if (isDraggingKey) {
        if (isNearKeyhole(e.clientX, e.clientY)) {
          performInsertAndUnlock();
        } else {
          // Keep held so tap-to-insert works effortlessly on touchscreens
          setIsDraggingKey(false);
        }
      }
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [stage, isDraggingKey, isNearKeyhole, performInsertAndUnlock]);

  // Pull lever handle down (drag or tap/click)
  const onHandlePointerDown = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (stage === "hanging" || stage === "held") {
      triggerLockedShake();
      return;
    }
    if (stage !== "unlocked") return;

    setIsDraggingHandle(true);
    handleStartY.current = e.clientY;
  };

  useEffect(() => {
    if (!isDraggingHandle) return;

    const onMove = (e) => {
      const dy = Math.max(0, e.clientY - handleStartY.current);
      const angle = Math.min(34, dy * 0.65);
      setHandleAngle(angle);
      if (angle >= 22) {
        setIsDraggingHandle(false);
        triggerOpenDoor();
      }
    };

    const onUp = (e) => {
      const dy = e.clientY - handleStartY.current;
      setIsDraggingHandle(false);
      if (dy < 16) {
        triggerOpenDoor();
      } else if (dy * 0.65 < 22) {
        setHandleAngle(0);
      }
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [isDraggingHandle, triggerOpenDoor]);

  // Return key to holder if user clicks empty holder while holding key
  const onHolderClick = () => {
    if (stage === "held") {
      playKeyPickup(muted);
      setStage("hanging");
      setIsDraggingKey(false);
      setOverKeyhole(false);
    }
  };

  const handleReset = () => {
    setStage("hanging");
    setIsDraggingKey(false);
    setOverKeyhole(false);
    setHandleAngle(0);
    setIsDraggingHandle(false);
  };

  const keyTaken = stage !== "hanging";
  const keyInserted =
    stage === "inserting" ||
    stage === "unlocked" ||
    stage === "opening" ||
    stage === "open" ||
    stage === "entering";
  const keyTurned =
    stage === "unlocked" ||
    stage === "opening" ||
    stage === "open" ||
    stage === "entering";
  const isDoorOpen = stage === "opening" || stage === "open" || stage === "entering";
  const handleMoving = handleAngle > 0.5 || isDoorOpen;

  const hintText =
    stage === "hanging"
      ? "Take the key from the holder"
      : stage === "held"
      ? "Insert the key into the keyhole"
      : stage === "inserting"
      ? "Unlocking..."
      : stage === "unlocked"
      ? "Move the door handle down"
      : stage === "opening"
      ? "Opening..."
      : stage === "open"
      ? "Enter Room 115"
      : "";

  return (
    <motion.div
      className="relative h-full w-full overflow-hidden select-none bg-[#05080c]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.75, ease: "easeOut" }}
    >
      {/* Top-right controls */}
      <div className="fixed top-4 right-4 z-40 flex items-center gap-2">
        {(stage === "opening" || stage === "open") && (
          <button
            type="button"
            onClick={handleReset}
            className="flex h-10 items-center gap-1.5 rounded-full border border-white/20 bg-black/65 px-4 text-sm tracking-[0.12em] text-slate-100 backdrop-blur-md transition hover:border-amber-300/60 hover:text-amber-200 uppercase"
            style={{ fontFamily: "var(--font-heading)" }}
            aria-label="Close and lock door"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Lock</span>
          </button>
        )}
        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/55 text-slate-200 backdrop-blur-md transition hover:border-amber-300/50 hover:text-amber-200"
          aria-label={muted ? "Unmute sound effects" : "Mute sound effects"}
        >
          {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>
      </div>

      {/* Camera zoom wrapper — full-height horizontal scroll on mobile, zero black bars! */}
      <motion.div
        ref={doorScrollRef}
        className="room-scroll-container flex h-full w-full items-center justify-start lg:justify-center lg:overflow-hidden"
        animate={{
          scale: stage === "entering" ? 2.45 : 1,
          opacity: stage === "entering" ? 0.15 : 1,
        }}
        transition={{
          scale: { duration: 1.05, ease: [0.22, 0.72, 0.25, 1] },
          opacity: { duration: 0.75, delay: 0.18, ease: "easeInOut" },
        }}
        style={{ transformOrigin: "50% 52%" }}
      >
        {/* Exact 16:9 aspect-locked photo stage (responsive on desktop & mobile!) */}
        <div className="door-photo-stage relative">
          {/* 1. EXACT untouched door image — dark blue wall, overhead light, frame, key holder */}
          <img
            src="/assets/door-ref.jpg"
            alt="Room 115 door"
            className="pointer-events-none block h-full w-full object-fill"
            draggable="false"
          />

          {/* 2. Real brick patch seamlessly covering the hanging key once taken */}
          <AnimatePresence>
            {keyTaken && (
              <motion.img
                src="/assets/empty-key-patch.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute z-10"
                style={{
                  left: "66.6%",
                  top: "46.35%",
                  width: "2.93%",
                  height: "10.76%",
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.14 }}
                draggable="false"
              />
            )}
          </AnimatePresence>

          {/* 3. Subtle pulsing glint on the hanging key (zero shape replacement!) */}
          {stage === "hanging" && (
            <button
              type="button"
              onPointerDown={onKeyPointerDown}
              aria-label="Take the yellow key"
              className="group absolute z-20 cursor-grab touch-none bg-transparent focus:outline-none active:cursor-grabbing"
              style={{
                left: "65.2%",
                top: "44.5%",
                width: "5.8%",
                height: "14.2%",
              }}
            >
              <motion.span
                className="pointer-events-none absolute inset-1 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255, 214, 96, 0.28) 0%, rgba(255, 214, 96, 0) 70%)",
                }}
                animate={{ opacity: [0.35, 0.9, 0.35], scale: [0.92, 1.15, 0.92] }}
                transition={{ duration: 2.0, repeat: Infinity, ease: "easeInOut" }}
              />
            </button>
          )}

          {/* Empty key holder click area to return the key */}
          {stage === "held" && (
            <button
              type="button"
              onClick={onHolderClick}
              aria-label="Put key back on holder"
              className="absolute z-20 cursor-pointer bg-transparent focus:outline-none"
              style={{
                left: "65.0%",
                top: "44.0%",
                width: "6.2%",
                height: "14.5%",
              }}
            />
          )}

          {/* 4. Dark doorway interior behind the door (NO room-115.jpg revealed yet!) */}
          <div
            className="absolute z-10 overflow-hidden bg-[#030508]"
            style={{
              left: `${DOOR_RECT.left}%`,
              top: `${DOOR_RECT.top}%`,
              width: `${DOOR_RECT.width}%`,
              height: `${DOOR_RECT.height}%`,
              boxShadow:
                "inset 0 0 42px rgba(0,0,0,1), inset 0 12px 28px rgba(0,0,0,0.98)",
              perspective: "1400px",
            }}
          >
            {/* Pitch-dark interior room depth gradient */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 70% 60% at 50% 42%, rgba(16, 20, 26, 0.38) 0%, rgba(5, 7, 10, 0.92) 60%, rgba(0, 0, 0, 1) 100%)",
              }}
            />

            {/* Subtle silhouette floor threshold shadow */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[14%]"
              style={{
                background:
                  "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.95) 100%)",
              }}
            />

            {/* "Enter Room" button inside the dark open doorway */}
            <AnimatePresence>
              {stage === "open" && (
                <motion.div
                  className="absolute inset-0 z-10 flex items-center justify-center px-2"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45 }}
                >
                  <button
                    type="button"
                    onClick={handleEnterRoom}
                    className="group flex items-center gap-2 rounded-full border-2 border-amber-300/70 bg-black/85 px-6 py-2.5 text-base sm:text-lg tracking-[0.14em] text-amber-200 uppercase shadow-[0_0_28px_rgba(245,190,85,0.28),0_10px_28px_rgba(0,0,0,0.9)] backdrop-blur-md transition hover:scale-105 hover:border-amber-200 hover:bg-amber-400/20 hover:text-white"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    <span>Enter Room</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* 5. EXACT 3D SWINGING DOOR LEAF (pixel-locked crop of door-ref.jpg!) */}
            <motion.div
              className="absolute inset-0 z-20"
              style={{
                transformOrigin: "left center",
                transformStyle: "preserve-3d",
                backfaceVisibility: "hidden",
              }}
              animate={{
                rotateY: isDoorOpen ? -104 : 0,
                x: lockedShake ? [0, -3, 3, -2, 1, 0] : 0,
              }}
              transition={{
                rotateY: { duration: 1.25, ease: [0.22, 0.72, 0.25, 1] },
                x: { duration: 0.34 },
              }}
            >
              {/* Exact door leaf image shifted so it matches background pixel-for-pixel */}
              <img
                src="/assets/door-ref.jpg"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute max-w-none"
                style={{
                  width: `${(100 / DOOR_RECT.width) * 100}%`,
                  height: `${(100 / DOOR_RECT.height) * 100}%`,
                  left: `${(-DOOR_RECT.left / DOOR_RECT.width) * 100}%`,
                  top: `${(-DOOR_RECT.top / DOOR_RECT.height) * 100}%`,
                }}
                draggable="false"
              />

              {/* Subtle steel shadow darkening on the door face as it swings open */}
              <div
                className="pointer-events-none absolute inset-0 bg-black transition-opacity duration-1000"
                style={{ opacity: isDoorOpen ? 0.35 : 0 }}
              />

              {/* Clean steel patch hiding static lever bar once the handle begins moving */}
              {handleMoving && (
                <img
                  src="/assets/door-handle-patch.png"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute"
                  style={{
                    left: `${((54.69 - DOOR_RECT.left) / DOOR_RECT.width) * 100}%`,
                    top: `${((56.42 - DOOR_RECT.top) / DOOR_RECT.height) * 100}%`,
                    width: `${(4.1 / DOOR_RECT.width) * 100}%`,
                    height: `${(4.17 / DOOR_RECT.height) * 100}%`,
                  }}
                  draggable="false"
                />
              )}

              {/* Rotating EXACT photo lever bar pivoting around the rosette center */}
              {handleMoving && (
                <motion.img
                  src="/assets/lever-bar.png"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute rounded-[2px] drop-shadow-[0_3px_4px_rgba(0,0,0,0.8)]"
                  style={{
                    left: `${((54.88 - DOOR_RECT.left) / DOOR_RECT.width) * 100}%`,
                    top: `${((57.12 - DOOR_RECT.top) / DOOR_RECT.height) * 100}%`,
                    width: `${(4.49 / DOOR_RECT.width) * 100}%`,
                    height: `${(2.26 / DOOR_RECT.height) * 100}%`,
                    transformOrigin: "87% 50%",
                  }}
                  animate={{ rotate: -handleAngle }}
                  transition={{
                    type: "spring",
                    stiffness: isDraggingHandle ? 550 : 250,
                    damping: 20,
                  }}
                  draggable="false"
                />
              )}

              {/* KEYHOLE HITBOX & REAL "INSERT INSIDE THE HOLE" ANIMATION */}
              <div
                ref={keyholeRef}
                onClick={() => {
                  if (stage === "held") performInsertAndUnlock();
                  else if (stage === "hanging") triggerLockedShake();
                }}
                role="button"
                aria-label="Keyhole"
                className="absolute z-30 flex cursor-pointer items-center justify-center"
                style={{
                  left: `${((56.0 - DOOR_RECT.left) / DOOR_RECT.width) * 100}%`,
                  top: `${((42.6 - DOOR_RECT.top) / DOOR_RECT.height) * 100}%`,
                  width: `${(3.6 / DOOR_RECT.width) * 100}%`,
                  height: `${(7.4 / DOOR_RECT.height) * 100}%`,
                }}
              >
                {/* Pulsing ring around keyhole when holding the key */}
                {stage === "held" && (
                  <motion.span
                    className="pointer-events-none absolute -inset-1 rounded-full border-2 border-amber-300/85"
                    animate={{
                      scale: overKeyhole ? [1.05, 1.24, 1.05] : [0.92, 1.14, 0.92],
                      opacity: overKeyhole ? [0.85, 1, 0.85] : [0.35, 0.78, 0.35],
                    }}
                    transition={{ duration: 1.1, repeat: Infinity }}
                  />
                )}

                {/* Key physically sliding INTO the keyhole slit (blade disappears inside!) */}
                <AnimatePresence>
                  {keyInserted && (
                    <motion.div
                      className="pointer-events-none absolute left-1/2 top-1/2 z-30 flex items-center justify-center"
                      style={{
                        width: "34px",
                        height: "34px",
                        marginLeft: "-17px",
                        marginTop: "-17px",
                        perspective: "260px",
                      }}
                      initial={{ opacity: 0.95 }}
                      animate={{ opacity: 1 }}
                    >
                      {/* Key bow protruding OUT of the slot as blade goes INSIDE */}
                      <motion.div
                        className="relative flex flex-col items-center"
                        style={{
                          transformOrigin: "center center",
                        }}
                        initial={{
                          scale: 1.45,
                          z: 36,
                          y: 4,
                          rotateZ: -12,
                          rotateX: 12,
                        }}
                        animate={{
                          scale: keyTurned ? 0.56 : 0.62,
                          z: 0,
                          y: 0,
                          rotateZ: keyTurned ? 90 : 0,
                          rotateX: 62, // foreshortened straight into the door hole!
                        }}
                        transition={{
                          scale: { duration: 0.42, ease: "easeOut" },
                          z: { duration: 0.42, ease: "easeOut" },
                          y: { duration: 0.42, ease: "easeOut" },
                          rotateX: { duration: 0.42, ease: "easeOut" },
                          rotateZ: {
                            duration: 0.4,
                            ease: [0.34, 1.35, 0.64, 1],
                            delay: keyTurned ? 0.02 : 0,
                          },
                        }}
                      >
                        {/* Only the brass bow head + split ring sticks out of the keyhole! */}
                        <svg
                          width="28"
                          height="34"
                          viewBox="0 0 28 34"
                          fill="none"
                          className="drop-shadow-[0_3px_5px_rgba(0,0,0,0.92)]"
                        >
                          <defs>
                            <linearGradient id="bowBrass" x1="0" y1="0" x2="1" y2="1">
                              <stop offset="0%" stopColor="#fff0b3" />
                              <stop offset="38%" stopColor="#e5b84b" />
                              <stop offset="75%" stopColor="#9c701b" />
                              <stop offset="100%" stopColor="#5e400a" />
                            </linearGradient>
                          </defs>
                          {/* Tiny dark recess inside keyhole */}
                          <ellipse cx="14" cy="28" rx="4" ry="2.2" fill="#0d0a06" opacity="0.85" />
                          {/* Key collar flush against lock cylinder */}
                          <rect x="10.2" y="24" width="7.6" height="4.2" rx="1.6" fill="url(#bowBrass)" stroke="#4f3509" strokeWidth="0.7" />
                          {/* Ornate brass bow head protruding out */}
                          <circle cx="14" cy="14" r="9.2" fill="url(#bowBrass)" stroke="#4f3509" strokeWidth="0.9" />
                          <circle cx="14" cy="12" r="2.6" fill="#17120c" stroke="#7a5414" strokeWidth="0.6" />
                          <rect x="12.2" y="13.5" width="3.6" height="4.2" rx="0.8" fill="#17120c" />
                          {/* Split metal ring */}
                          <ellipse cx="14" cy="4.2" rx="5.6" ry="3.2" stroke="#b9c2c7" strokeWidth="1.9" fill="none" />
                        </svg>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* DOOR HANDLE HITBOX (drag downward or tap when unlocked!) */}
              <div
                onPointerDown={onHandlePointerDown}
                role="button"
                aria-label="Door handle"
                className={`absolute z-30 touch-none ${
                  stage === "unlocked"
                    ? "cursor-grab active:cursor-grabbing"
                    : "cursor-pointer"
                }`}
                style={{
                  left: `${((54.2 - DOOR_RECT.left) / DOOR_RECT.width) * 100}%`,
                  top: `${((54.6 - DOOR_RECT.top) / DOOR_RECT.height) * 100}%`,
                  width: `${(6.8 / DOOR_RECT.width) * 100}%`,
                  height: `${(7.2 / DOOR_RECT.height) * 100}%`,
                }}
              >
                {stage === "unlocked" && (
                  <motion.span
                    className="pointer-events-none absolute -inset-1 rounded-full border border-amber-300/75"
                    animate={{
                      opacity: [0.3, 0.85, 0.3],
                      scale: [0.95, 1.08, 0.95],
                    }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Carried/dragged brass key following pointer */}
      {stage === "held" && (
        <div
          className="pointer-events-none fixed z-50"
          style={{
            left: `${dragPos.x}px`,
            top: `${dragPos.y}px`,
            transform: `translate(-50%, -25%) rotate(${
              overKeyhole ? "0deg" : "-16deg"
            }) scale(1.0)`,
            transition: "transform 120ms ease-out",
          }}
        >
          <BrassKey
            className="h-[84px] w-[36px] drop-shadow-[0_10px_18px_rgba(0,0,0,0.88)]"
            showRing={true}
          />
        </div>
      )}

      {/* Minimal bottom hint pill */}
      <AnimatePresence mode="wait">
        {hintText && (
          <motion.div
            key={stage}
            className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex justify-center px-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
          >
            <div
              className="flex items-center gap-2.5 rounded-full border border-white/15 bg-black/68 px-5 py-2 text-xs sm:text-sm tracking-[0.1em] text-slate-100 backdrop-blur-md uppercase"
              style={{ fontFamily: "var(--font-body)" }}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  stage === "open"
                    ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]"
                    : "bg-amber-300 shadow-[0_0_8px_rgba(252,211,77,0.85)]"
                }`}
              />
              <span>{hintText}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
