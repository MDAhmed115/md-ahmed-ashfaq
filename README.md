<div align="center">

<img src="public/logo.png" alt="Portfolio logo" width="120" />

# Muhammed Ahmed Ashfaq | Portfolio

**Interactive developer portfolio and ATS-friendly CV, built with React, Tailwind CSS and Framer Motion.**

![React](https://img.shields.io/badge/React-18-0A0A0B?style=flat-square&logo=react&logoColor=F7F1E5)
![Vite](https://img.shields.io/badge/Vite-5-0A0A0B?style=flat-square&logo=vite&logoColor=F7F1E5)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-0A0A0B?style=flat-square&logo=tailwindcss&logoColor=F7F1E5)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-0A0A0B?style=flat-square&logo=framer&logoColor=F7F1E5)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-CC5533?style=flat-square&logo=vercel&logoColor=F7F1E5)

</div>

![Hero](docs/screenshots/hero.jpg)

## About

I am a BS Computer Science student at FAST-NUCES Karachi who builds desktop tools and automation in C++, x86 assembly and Python. This site collects my best projects, my experience and education, and a printable CV, all driven from a single data file so it stays easy to keep up to date.

## Features

- **Interactive hero:** draggable skill badges with spring physics, a portrait, and a full-page dot matrix that reacts to the cursor and spreads out on click or tap.
- **Scroll-driven Work section:** each project appears as a chapter with its logo, screenshots, repository and live links, and an architecture drawer (problem, system design, stack, result).
- **Stack and experience:** skills, experience, education and leadership in one timeline.
- **Printable CV:** a plain-text, ATS-friendly CV generated from the same data. Use *Save as PDF*; it flows across as many A4 pages as needed.
- **Floating command dock:** thumb-friendly navigation with an animated active pill.
- **Custom cursor:** a dark dot on light surfaces and a light dot on dark ones.
- **Responsive:** designed for phones, tablets and desktops, with reduced-motion support.

| Work | CV | Mobile |
| :---: | :---: | :---: |
| ![Work](docs/screenshots/work.jpg) | ![CV](docs/screenshots/cv.jpg) | <img src="docs/screenshots/mobile.jpg" width="170" alt="Mobile view" /> |

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | React 18, Vite 5 |
| Styling | Tailwind CSS 3, custom CSS variables |
| Motion | Framer Motion, HTML5 Canvas |
| Icons | lucide-react, inline SVG brand icons |
| Fonts | Space Grotesk, Plus Jakarta Sans, JetBrains Mono |
| Hosting | Vercel (SPA rewrites in `vercel.json`) |

## Getting started

```bash
git clone https://github.com/MDAhmed115/portfolio-website.git
cd portfolio-website
npm install
npm run dev
```

Open the local URL that Vite prints (usually `http://localhost:5173`).

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run add-project -- <github-repo-url>` | Add a project from a GitHub repo (logo, screenshots, description) |

## Updating the content

All content lives in [`src/data/portfolioData.json`](src/data/portfolioData.json): profile and links, projects, experience, education, activities and skills. The components do not need to change.

- **New project:** `npm run add-project -- https://github.com/MDAhmed115/Your-Repo`, then fill in the `TODO` fields.
- **New experience or internship:** copy an object in `experience`, paste it at the top and edit it.
- **Retire an older project from the Work section:** set `"featured": false`. It stays in the CV.

The full guide is in [`docs/UPDATING.md`](docs/UPDATING.md).

## Project structure

```text
.
├── public/               # Portraits, favicon, project images, cursors
├── scripts/              # add-project.mjs (GitHub project importer)
├── docs/                 # UPDATING.md and README screenshots
└── src/
    ├── components/       # Hero, About, Work, Drawer, Stack, CV, Dock, Icons, ...
    ├── data/             # portfolioData.json (single source of truth)
    ├── App.jsx
    ├── theme.js          # Colour tokens and shared styles
    └── index.css         # Tailwind layers, cursor rules, print stylesheet
```

## Deployment

Push to GitHub, then import the repository in [Vercel](https://vercel.com) (framework preset: Vite). `vercel.json` rewrites all routes to `index.html` so refreshing never returns a 404.

## Design notes

Warm ivory (`#F7F1E5`), electric black (`#0A0A0B`) and terracotta (`#CC5533`), with a Swiss editorial layout and hairline borders. No gradients, glow effects or glassmorphism.

## Credits

- Cursor set: *Simplify Dot 2* by dpcdpc11, converted to PNG for web use.
- Icons: [lucide](https://lucide.dev) and monochrome brand glyphs.

## Contact

- GitHub: [@MDAhmed115](https://github.com/MDAhmed115)
- LinkedIn: [Muhammed Ahmed Ashfaq](https://www.linkedin.com/in/muhammed-ahmed-ashfaq-a20ab41b2/)
- Email: ahmed.ashfaqjanoo@gmail.com

---

The code is open for reference. Please do not reuse my name, photos, CV text or project descriptions.
