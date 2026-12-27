import React from "react";

/**
 * Ornate brass/yellow skeleton key SVG matching the reference door scene.
 * Includes the top keyring loop so it visually hangs naturally on the hook.
 */
export default function BrassKey({ className = "", showRing = true }) {
  return (
    <svg
      viewBox="0 0 40 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="keyBrassMain" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8c651c" />
          <stop offset="28%" stopColor="#f3d272" />
          <stop offset="52%" stopColor="#d9aa3e" />
          <stop offset="78%" stopColor="#f8e196" />
          <stop offset="100%" stopColor="#7a5414" />
        </linearGradient>
        <linearGradient id="keyRingGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c4ccd1" />
          <stop offset="45%" stopColor="#6c757b" />
          <stop offset="100%" stopColor="#2a3034" />
        </linearGradient>
        <radialGradient id="keyBowCenter" cx="50%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#fce7a2" />
          <stop offset="60%" stopColor="#c7952d" />
          <stop offset="100%" stopColor="#6e4b10" />
        </radialGradient>
      </defs>

      {/* Metal split keyring */}
      {showRing && (
        <g>
          <circle
            cx="20"
            cy="11"
            r="8.5"
            stroke="url(#keyRingGrad)"
            strokeWidth="2.6"
            fill="none"
          />
          <circle
            cx="20"
            cy="11"
            r="7.2"
            stroke="#1e2428"
            strokeWidth="0.6"
            opacity="0.6"
            fill="none"
          />
        </g>
      )}

      {/* Key bow / head */}
      <g>
        <circle
          cx="20"
          cy="29"
          r="11.5"
          fill="url(#keyBrassMain)"
          stroke="#5c3e0d"
          strokeWidth="1"
        />
        {/* Decorative keyhole cutout inside bow */}
        <circle cx="20" cy="26.5" r="3.2" fill="#182026" stroke="#7d5918" strokeWidth="0.8" />
        <rect x="17.8" y="28.2" width="4.4" height="5.2" rx="1" fill="#182026" />
        {/* Tiny inner highlight arc */}
        <path
          d="M12.5 23.5 A9 9 0 0 1 25.5 21"
          stroke="#fff3c4"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.65"
          fill="none"
        />
      </g>

      {/* Collar under bow */}
      <rect
        x="15.2"
        y="39.5"
        width="9.6"
        height="4.2"
        rx="1.8"
        fill="url(#keyBrassMain)"
        stroke="#5c3e0d"
        strokeWidth="0.8"
      />

      {/* Shaft */}
      <rect
        x="17.3"
        y="43"
        width="5.4"
        height="46"
        rx="1.8"
        fill="url(#keyBrassMain)"
        stroke="#5c3e0d"
        strokeWidth="0.7"
      />

      {/* Mid groove along shaft */}
      <line x1="20" y1="45" x2="20" y2="85" stroke="#7d5918" strokeWidth="0.7" opacity="0.65" />

      {/* Tip collar */}
      <rect
        x="16.4"
        y="86"
        width="7.2"
        height="3.2"
        rx="1.2"
        fill="url(#keyBrassMain)"
        stroke="#5c3e0d"
        strokeWidth="0.6"
      />

      {/* Key teeth / bit on left side */}
      <path
        d="M17.5 72 H10.5 V76 H13.5 V79 H10.5 V83 H13.2 V86 H17.5 Z"
        fill="url(#keyBrassMain)"
        stroke="#5c3e0d"
        strokeWidth="0.7"
        strokeLinejoin="round"
      />
      {/* Tiny lower nub */}
      <rect x="22.4" y="79.5" width="3.2" height="4.2" rx="0.8" fill="url(#keyBrassMain)" stroke="#5c3e0d" strokeWidth="0.6" />
    </svg>
  );
}
