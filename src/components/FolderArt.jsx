import React from "react";

/**
 * Clean portrait book-style manila dossier folder matching the exact desk folders in Room 115:
 * - Spine/fold on the LEFT edge
 * - Opens like a book from RIGHT to LEFT
 * - Side index tab protruding from the RIGHT edge (NOT on top!)
 * - Clean bold uppercase label matching the room's printed folder typography
 */
export default function FolderArt({ label, tabColor = "#d9c9a8" }) {
  return (
    <div className="relative h-full w-full select-none">
      {/* Back cover + right-side index tab */}
      <div
        className="absolute inset-y-0 left-[2%] right-0 rounded-r-[4px] rounded-l-[2px] border border-[#6e522d]"
        style={{
          background: "linear-gradient(180deg, #b58d58 0%, #8f6b3e 100%)",
          boxShadow: "0 14px 28px rgba(0, 0, 0, 0.72)",
        }}
      >
        {/* Right-side index tab (matching the folders on the wooden desk!) */}
        <div
          className="absolute -right-[13px] top-[14%] flex h-[30%] w-[15px] items-center justify-center rounded-r-[4px] border border-l-0 border-[#6e522d]"
          style={{
            background: `linear-gradient(180deg, ${tabColor} 0%, #bfa67d 100%)`,
            boxShadow: "2px 2px 6px rgba(0,0,0,0.45)",
          }}
        >
          {/* Subtle vertical index tick lines on tab */}
          <div className="flex flex-col gap-[3px]">
            <span className="h-[1.5px] w-[6px] rounded-full bg-[#4e3b23]/55" />
            <span className="h-[1.5px] w-[6px] rounded-full bg-[#4e3b23]/55" />
            <span className="h-[1.5px] w-[6px] rounded-full bg-[#4e3b23]/55" />
          </div>
        </div>
      </div>

      {/* Crisp white document pages peeking from the RIGHT opening edge */}
      <div
        className="absolute bottom-[2.5%] right-[1.5%] top-[2.5%] left-[6%] rounded-r-[2px] bg-[#e9e3d5] shadow-[1px_0_3px_rgba(0,0,0,0.28)]"
      />
      <div
        className="absolute bottom-[3.5%] right-[2.5%] top-[3.5%] left-[6%] rounded-r-[2px] bg-[#f5f0e4] shadow-[1px_0_2px_rgba(0,0,0,0.22)]"
      />

      {/* Front kraft/manila cover hinged on the LEFT spine, opening right-to-left */}
      <div
        className="absolute bottom-0 left-0 right-[4.5%] top-0 flex flex-col items-center justify-center overflow-hidden rounded-r-[4px] rounded-l-[3px] border border-[#6e522d]"
        style={{
          background:
            "linear-gradient(155deg, #d8b581 0%, #c1975f 48%, #a67c47 100%)",
          boxShadow:
            "inset 3px 0 6px rgba(58, 38, 14, 0.35), inset 0 1px 1px rgba(255, 244, 216, 0.45), 2px 0 8px rgba(0, 0, 0, 0.35)",
        }}
      >
        {/* Subtle left spine crease line */}
        <div
          className="pointer-events-none absolute inset-y-0 left-[5%] w-[2px]"
          style={{
            background:
              "linear-gradient(180deg, rgba(64,42,14,0.18) 0%, rgba(64,42,14,0.42) 50%, rgba(64,42,14,0.18) 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-y-0 left-[5.8%] w-[1px] bg-[#f0d8ab]/25"
        />

        {/* Printed folder title in uploaded American Captain font */}
        <span
          className="relative z-10 px-2 text-center leading-none tracking-[0.06em] text-[#1c1610] uppercase"
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: label === "EXPERIENCE"
              ? "clamp(0.85rem, 1.32vw, 1.25rem)"
              : "clamp(1.15rem, 1.85vw, 1.75rem)",
            textShadow: "0 1px 0 rgba(255, 238, 200, 0.25)",
          }}
        >
          {label}
        </span>
      </div>
    </div>
  );
}
