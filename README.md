<div align="center">

<img src="public/assets/logo-aa.jpg" alt="Room 115 AA Logo" width="120" />

# Muhammed Ahmed Ashfaq | Room 115

**Interactive room-based developer portfolio and ATS-friendly CV, built with React, Vite, Tailwind CSS and Framer Motion.**

![React](https://img.shields.io/badge/React-18-06090D?style=flat-square&logo=react&logoColor=F2D57E)
![Vite](https://img.shields.io/badge/Vite-5-06090D?style=flat-square&logo=vite&logoColor=F2D57E)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06090D?style=flat-square&logo=tailwindcss&logoColor=F2D57E)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-06090D?style=flat-square&logo=framer&logoColor=F2D57E)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-D9733D?style=flat-square&logo=vercel&logoColor=FFFFFF)

</div>

<p align="center">
  <img src="public/assets/door-ref.jpg" alt="Room 115 Door" width="49%" />
  <img src="public/assets/room-115.jpg" alt="Inside Room 115" width="49%" />
</p>

## About

I am a BS Computer Science student at FAST-NUCES Karachi who builds desktop tools and automation in C++, x86 assembly and Python. **Room 115** turns my portfolio into an interactive detective-style workspace: unlock the steel door with the hanging brass key, step inside the room, inspect pinned contact cards, and flip through physical manila folders for my projects, experience, and printable A4 CV.

All portfolio content is still driven directly from a single data file — [`src/data/portfolioData.json`](src/data/portfolioData.json) — so adding new projects, roles, skills or links never requires editing React components.

## Features

- **Splash screen:** Custom `AA` logo with ambient glow, copper-to-gold progress bar, asset preloading, and a mobile landscape tip.
- **Interactive steel door entrance:** Pick up the brass key from the right-side wall holder, insert it into the keyhole, pull the lever handle down to swing the door open, and click **Enter Room** to transition inside.
- **Immersive Room 115 board:**
  - Hovering any of the 6 pinned contact cards (**GitHub, LinkedIn, WhatsApp, Instagram, Discord, Gmail**) leaves the red thumbpin stuck on the wall while the clean Polaroid lifts in front of the lamp and surroundings, rotates gently, tilts with the cursor, and opens its link on click.
  - Hovering **WORK**, **EXPERIENCE**, or **CV** swaps to the exact no-folder room photo and lifts a standalone portrait book-style folder off the wooden desk.
- **Natural 3D book folders:**
  - **WORK:** Two-page open book spread with realistic pre-rendered two-sided 3D page flips (click arrows, keyboard `←`/`→`, or drag/swipe with mouse/touch), inside-cover index, and a separate dark **Display Pane** on the right showing images, Live Demo, and GitHub links.
  - **EXPERIENCE:** Centered two-page book spread covering experience, leadership, activities, and certifications.
  - **CV:** Clean A4 ATS-friendly resume matching the original portfolio, complete with a **Print / Save as PDF** button that hides all UI chrome and suppresses browser headers/footers.
- **Custom sound design:** Ambient looping wind outside the door, metallic key pickup, key insertion, heavy steel door, UI click (interactive elements only), folder open/close, and paper rustle on page flips, with a mute toggle.
- **Custom cursor & typography:** Light dot cursor set from `public/cursors/light/`, paired with **American Captain** (headings & buttons) and **JMH Typewriter** (body & descriptions).
- **Landscape-first mobile support:** Touch-hold gliding triggers hover inspection on touch devices, and portrait phones see a themed **Rotate Your Phone** prompt so the room renders full-bleed without cropping or black bars.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | React 18, Vite 5 |
| Styling | Tailwind CSS 3, custom `@font-face` & `@media print` |
| Motion | Framer Motion 11 (3D transforms, spring physics) |
| Icons | lucide-react, inline SVG brand marks |
| Fonts | American Captain, JMH Typewriter, Space Grotesk, Plus Jakarta Sans |
| Audio | HTML5 Audio (`public/audio/`) |
| Hosting | Vercel (SPA rewrites in `vercel.json`) |

## Getting started

```bash
git clone https://github.com/MDAhmed115/md-ahmed-ashfaq.git
cd md-ahmed-ashfaq
npm install
npm run dev
```

Open the local URL that Vite prints (usually `http://localhost:5173`).

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Updating content (future-proof)

All dynamic content lives in [`src/data/portfolioData.json`](src/data/portfolioData.json):

- **Add a new project:** append or prepend an object to `projects` with `title`, `category`, `year`, `oneLiner`, `problem`, `architecture`, `impact`, `stack`, `repoUrl`, `liveUrl`, `logo`, and `images`. It automatically appears as a new page in the **WORK** book folder, in the index, and inside the **CV**.
- **Add experience, education, activities, or certifications:** add an entry to `experience`, `education`, `activities`, or `certifications`. It automatically updates both the **EXPERIENCE** folder and the **CV**.
- **Update contact links:** edit `profile` (`github`, `linkedin`, `whatsapp`, `instagram`, `discord`, `email`). All pinned wall cards, tooltips, CV header links, and display panes update automatically.
- **Hide a project from the CV:** set `"featured": false`.

## Project structure

```text
.
├── public/
│   ├── assets/           # Door & room scene images, logo, LinkedIn mark, patches
│   ├── audio/            # Wind, metallic key, key insert, door, click, folder, paper
│   ├── cursors/          # Custom dot cursor PNG sets
│   ├── fonts/            # American Captain & JMH Typewriter font files
│   └── projects/         # Project logos and screenshots
├── src/
│   ├── components/
│   │   ├── SplashScreen.jsx
│   │   ├── DoorScene.jsx
│   │   ├── BrassKey.jsx
│   │   ├── RoomInterior.jsx
│   │   ├── PinnedCardArt.jsx
│   │   ├── FolderArt.jsx
│   │   ├── WorkFolderModal.jsx
│   │   ├── ExperienceFolderModal.jsx
│   │   ├── CVFolderModal.jsx
│   │   └── RotateDeviceOverlay.jsx
│   ├── data/
│   │   └── portfolioData.json   # Single source of truth
│   ├── utils/
│   │   └── sound.js             # Audio controller
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css                # Fonts, cursors, responsive stage & A4 print CSS
├── index.html
├── package.json
├── tailwind.config.js
├── vercel.json
└── vite.config.js
```

## Deployment

Push to `main` on GitHub — any connected [Vercel](https://vercel.com) project automatically rebuilds and updates the same live URL (framework preset: **Vite**, output directory: `dist`). `vercel.json` keeps SPA rewrites intact.

## Contact

- GitHub: [@MDAhmed115](https://github.com/MDAhmed115)
- LinkedIn: [Muhammed Ahmed Ashfaq](https://www.linkedin.com/in/muhammed-ahmed-ashfaq-a20ab41b2/)
- Email: ahmed.ashfaqjanoo@gmail.com

---

The code is open for reference. Please do not reuse my name, photos, CV text or project descriptions.
