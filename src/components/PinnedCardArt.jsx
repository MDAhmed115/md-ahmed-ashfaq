import React from "react";

/**
 * Clean, pin-free, lamp-free Polaroid card artwork extracted to match each
 * pinned contact card in Room 115.
 * Ensures zero overlapping desk lamp (WhatsApp) and zero red pin attached
 * when the card lifts off the wall on hover!
 */
export default function PinnedCardArt({ id }) {
  const renderIcon = () => {
    switch (id) {
      case "github":
        return (
          <div className="flex h-full w-full items-center justify-center bg-[#0d1117]">
            <svg viewBox="0 0 24 24" className="h-[68%] w-[68%] fill-[#f0f3f6]">
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.98 10.98 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
            </svg>
          </div>
        );

      case "linkedin":
        return (
          <div className="flex h-full w-full items-center justify-center bg-[#0077b5]">
            <img
              src="/assets/linkedin-logo.png"
              alt="LinkedIn"
              className="h-full w-full object-cover"
              draggable="false"
            />
          </div>
        );

      case "whatsapp":
        return (
          <div className="flex h-full w-full items-center justify-center bg-[#25d366]">
            <svg viewBox="0 0 32 32" className="h-[68%] w-[68%] fill-white">
              <path d="M16 3C8.82 3 3 8.82 3 16c0 2.48.7 4.88 2.02 6.96L3 29l6.24-1.97A12.92 12.92 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3Zm0 23.6c-2.16 0-4.27-.61-6.08-1.76l-.44-.27-3.7 1.17 1.2-3.61-.29-.46A10.56 10.56 0 0 1 5.4 16C5.4 10.16 10.16 5.4 16 5.4S26.6 10.16 26.6 16 21.84 26.6 16 26.6Zm5.8-7.92c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.72.16-.21.32-.82 1.03-1.01 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.72-.98-2.36-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65 0 1.56 1.14 3.07 1.3 3.28.16.21 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.88-.77 2.15-1.51.26-.74.26-1.38.18-1.51-.08-.13-.29-.21-.61-.37Z" />
            </svg>
          </div>
        );

      case "instagram":
        return (
          <div
            className="flex h-full w-full items-center justify-center"
            style={{
              background:
                "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)",
            }}
          >
            <svg viewBox="0 0 24 24" className="h-[64%] w-[64%] fill-none stroke-white" strokeWidth="2.1">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4.2" />
              <circle cx="17.5" cy="6.5" r="1.1" className="fill-white stroke-none" />
            </svg>
          </div>
        );

      case "discord":
        return (
          <div className="flex h-full w-full items-center justify-center bg-[#5865F2]">
            <svg viewBox="0 0 24 24" className="h-[68%] w-[68%] fill-white">
              <path d="M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52.07.07 0 0 0-.08.04c-.21.38-.44.86-.61 1.25a18.27 18.27 0 0 0-5.49 0 12.64 12.64 0 0 0-.62-1.25.08.08 0 0 0-.08-.04A19.74 19.74 0 0 0 3.67 4.37a.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06a.08.08 0 0 0 .03.05 19.9 19.9 0 0 0 5.99 3.03.08.08 0 0 0 .09-.03c.46-.63.87-1.3 1.23-2a.08.08 0 0 0-.04-.11 13.1 13.1 0 0 1-1.87-.9.08.08 0 0 1-.01-.12c.13-.09.25-.19.37-.29a.08.08 0 0 1 .08-.01c3.93 1.8 8.18 1.8 12.06 0a.08.08 0 0 1 .08.01c.12.1.25.2.37.29a.08.08 0 0 1-.01.13c-.6.35-1.22.65-1.87.89a.08.08 0 0 0-.04.11c.36.7.77 1.36 1.22 2a.08.08 0 0 0 .09.03 19.84 19.84 0 0 0 6-3.03.08.08 0 0 0 .03-.05c.5-5.18-.84-9.67-3.55-13.66a.06.06 0 0 0-.03-.03ZM8.02 15.33c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.96 2.42-2.16 2.42Zm7.98 0c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.95 2.42-2.16 2.42Z" />
            </svg>
          </div>
        );

      case "gmail":
        return (
          <div className="flex h-full w-full items-center justify-center bg-[#f4f1ea]">
            <svg viewBox="0 0 24 24" className="h-[68%] w-[68%]">
              <path fill="#4285F4" d="M2 6.5v11c0 .83.67 1.5 1.5 1.5H6V9.7L2 6.5Z" />
              <path fill="#34A853" d="M18 19h2.5c.83 0 1.5-.67 1.5-1.5v-11L18 9.7V19Z" />
              <path fill="#FBBC05" d="M18 5.2v4.5l4-3.2V5.5c0-1.38-1.56-2.15-2.66-1.32L18 5.2Z" />
              <path fill="#EA4335" d="M6 9.7V5.2l6 4.5 6-4.5v4.5l-6 4.5-6-4.5Z" />
              <path fill="#C5221F" d="M2 5.5v1l4 3.2V5.2L4.66 4.18C3.56 3.35 2 4.12 2 5.5Z" />
            </svg>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div
      className="flex h-full w-full flex-col overflow-hidden rounded-[2px] p-[8%] pb-[10%]"
      style={{
        background: "linear-gradient(180deg, #ece5d5 0%, #dcd2be 100%)",
        boxShadow:
          "inset 0 1px 0 rgba(255,255,255,0.6), inset 0 -1px 3px rgba(0,0,0,0.22)",
      }}
    >
      <div className="relative flex-1 overflow-hidden rounded-[1px] shadow-[inset_0_0_4px_rgba(0,0,0,0.3)]">
        {renderIcon()}
      </div>
      <div className="mt-[6%] text-center leading-none">
        <span
          className="block text-[#1b1a18] uppercase"
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(0.6rem, 1.15vw, 1.05rem)",
            letterSpacing: "0.08em",
          }}
        >
          {id}
        </span>
      </div>
    </div>
  );
}
