<div align="center">

# Vedit website

**The official home page for [Vedit](https://github.com/onetwothird/vedit), the open-source AI video editor for content creators.**

A single-page site built with React, TypeScript, Vite and Tailwind CSS. It explains what Vedit does on real footage, shows the app, and walks a visitor from "what is this?" to a first finished video.

[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![License: MIT](https://img.shields.io/badge/license-MIT-yellow.svg)](LICENSE)

[Overview](#overview) ·
[Getting started](#getting-started) ·
[Project structure](#project-structure) ·
[Editing content](#editing-content) ·
[Design](#design) ·
[Deployment](#deployment) ·
[Contributing](#contributing)

</div>

---

## Overview

Vedit turns raw footage into a finished video: it cuts pauses and filler words, finds the clips worth posting, adds word-by-word captions and exports for Reels, TikTok, Shorts and YouTube. This repository is the website for that project. It is not the editor itself. The editor lives in the [main Vedit repository](https://github.com/onetwothird/vedit).

The page is one long scroll, top to bottom:

| Section | What it covers |
| --- | --- |
| **Hero** | The pitch, the installer, and an edit at work on real footage: drag along the timeline and the wide shot and the vertical clip follow. |
| **The cut** | A pinned transcript. As you scroll, Vedit reads the words, marks the fillers and cuts them. You can also click any word to cut it yourself. |
| **What you can make** | The nine ways to start in Vedit Studio, each on its own footage. |
| **How it works** | Four steps, with the app's own screens changing as you scroll. |
| **Try it** | Switch the caption style and the frame shape on a playing clip. |
| **Gameplay** | Switch the frame, the filter and the effect on game footage, and read what else the editor can do. |
| **Languages** | All 100 languages Vedit understands. Point at one to see its name as a caption, in its own writing. |
| **Speed** | Measured transcription times. |
| **Output** | The files you get after a render, and what Vedit promises about them. |
| **Install** | Windows with no code, `easy.py`, manual setup, the command line and the Claude Code skill. |
| **Presets and commands** | Eight platform presets and every CLI command, shown against the pipeline stage it belongs to. |
| **News, questions, closing** | What the latest release brought, common questions, and the installer again. |

## Getting started

### Requirements

- [Node.js](https://nodejs.org/) 18 or newer
- npm (installed with Node.js)

### Run it locally

```bash
git clone https://github.com/<your-username>/vedit-website.git
cd vedit-website
npm install
npm run dev
```

Vite prints a local address, usually `http://localhost:5173`. The page reloads as you edit.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server with hot reload. |
| `npm run build` | Type-checks the project, then builds the site into `dist/`. |
| `npm run preview` | Serves the built `dist/` folder locally, to check the production build. |
| `npm run typecheck` | Runs the TypeScript compiler without building. |

## Project structure

```text
vedit-website/
├── index.html              # Entry page: metadata, share image, preloads
├── privacy/, terms/, delete-data/   # One index.html each; Google and Facebook sign-in link to them
├── public/
│   ├── favicon.svg, icon-192.png, apple-touch-icon.png
│   ├── images/             # The app's four screens, and share.jpg for link previews
│   └── media/              # Footage and photos, with their sources in CREDITS.md
├── src/
│   ├── main.tsx            # Mounts the app
│   ├── legal-main.tsx      # Mounts the privacy, terms and delete-your-data pages
│   ├── legal.ts            # The words of those pages, the contact address and their date
│   ├── App.tsx             # Page order, top to bottom
│   ├── data.ts             # All copy and facts, in one typed file
│   ├── languages.ts        # Every language: code, English name, its own name
│   ├── styles.css          # Fonts, theme and what utilities can't express
│   ├── fonts/              # The app's own fonts, served from this site
│   ├── components/
│   │   ├── TopBar.tsx      # Sticky bar, section links, mobile menu
│   │   ├── Hero.tsx        # First screen and the working timeline
│   │   ├── CutDemo.tsx     # The transcript that cuts itself
│   │   ├── Make.tsx        # The nine ways to start
│   │   ├── How.tsx         # Four steps with the app's screens
│   │   ├── TryIt.tsx       # Caption styles and shapes
│   │   ├── Tools.tsx       # Frames, filters and effects on game footage
│   │   ├── Languages.tsx   # The language list
│   │   ├── Reference.tsx   # Speed, presets, commands
│   │   ├── Install.tsx     # Ways to install
│   │   ├── Closing.tsx     # Output, news, questions, last call, footer
│   │   ├── Legal.tsx       # Layout of the privacy, terms and delete-your-data pages
│   │   ├── Steps.tsx       # Pinned panel + scroll steps layout
│   │   ├── Footage.tsx     # Video that plays only while it is on screen
│   │   └── ui.tsx          # Shared pieces: band, heading, button, code block
│   └── hooks/
│       ├── useActiveSection.ts   # Which section is in view
│       └── useActiveStep.ts      # Which step is in the middle of the screen
├── vite.config.ts
├── tsconfig.json
└── package.json
```

## Editing content

Almost all of the words and numbers on the page live in [`src/data.ts`](src/data.ts), kept apart from the layout. To change the site's copy you rarely need to touch a component.

| Want to change | Edit |
| --- | --- |
| The version, installer link and its size | `VERSION` and `INSTALLER` |
| The nine ways to start | `CATEGORIES` |
| The four "How it works" steps | `HOW_STEPS` |
| The gameplay editing tools | `FRAMES`, `LOOKS`, `EFFECTS` and `TOOLS` |
| The "Coming in the next version" note | `TOOLS_COMING` |
| Presets | `PRESETS` |
| CLI commands and where they fit | `STAGES` and `COMMANDS` |
| What's new | `NEWS` |
| Questions | `FAQ` |
| The list of languages | [`src/languages.ts`](src/languages.ts) |

**Keep it true to Vedit.** Every number and claim should match the [main repository](https://github.com/onetwothird/vedit) (its README, `CHANGELOG.md` and guides). The site does not use invented testimonials, user counts or company logos. When Vedit changes, update `data.ts` to match.

**With each release.** Once the release is public, update `VERSION`, `INSTALLER` (its size) and `NEWS` together, so the download button never points at a file that isn't there. Set `TOOLS_COMING` to `false` when the release has the tools it describes.

**Screenshots.** Replace `home-light.webp`, `pick-light.webp`, `edit-light.webp` and `export-light.webp` in `public/images/` with new captures at 1440 × 900. Keep the names.

**Footage.** Only add footage you are allowed to publish, keep it silent and short, and list its source in [`public/media/CREDITS.md`](public/media/CREDITS.md).

## Design

- **Look.** White, with real footage. Two colors carry meaning, the same as in the app: yellow (`keep`) is what Vedit keeps, red (`cut`) is what it cuts. Everything else is black, white and grey.
- **Type.** Bricolage Grotesque for titles, Geist for text, Geist Mono for code and Montserrat for captions on video. The files are in `src/fonts/`, so the page asks no other site for anything.
- **Cursor.** On a computer the pointer is Vedit's own, and turns into a cutter where a click cuts something. Clicks answer only where they do something.
- **Motion.** Things move when they show an edit: the timeline, the transcript, the clips. Sections don't fade in as you scroll.
- **Reduced motion.** With `prefers-reduced-motion` on, footage shows a still picture and the demos change without moving.
- **Responsive.** Works from 320 px wide with no sideways scrolling. On phones the pinned panels shrink so the text beside them stays in view.
- **Accessibility.** A skip link, visible keyboard focus, labelled controls, and the Escape key closes the mobile menu.

Styling is Tailwind CSS v4 utility classes in the components. The theme (colors, fonts, corners, breakpoints) is at the top of [`src/styles.css`](src/styles.css).

## Deployment

`npm run build` produces a static `dist/` folder. Vite is configured with `base: "./"`, so the site works from the root of a domain or from a sub-path such as `username.github.io/vedit-website/`. Any static host will serve it.

### Vercel or Netlify

1. Import the repository.
2. Build command: `npm run build`
3. Output directory: `dist`

Link previews on social sites need the picture's full address. On Vercel the build fills it in by itself. On another host, set
`SITE_URL` when building, for example `SITE_URL=https://example.com npm run build`.

### GitHub Pages

1. In the repository, open **Settings → Pages** and set the source to **GitHub Actions**.
2. Add a workflow that installs dependencies, runs `npm run build` and publishes `dist/`. GitHub's "Static HTML" starter workflow works with the build step swapped in.

## Contributing

Fixes and improvements are welcome.

1. Fork the repository and create a branch.
2. Make your change, and run `npm run build` to confirm it type-checks and builds.
3. Check the page at a phone width and a desktop width.
4. Open a pull request that says what changed and why.

For bugs or ideas about Vedit itself rather than this website, use the [main repository's issues](https://github.com/onetwothird/vedit/issues).

## License

Released under the [MIT License](LICENSE). Copyright © 2026 Angelito P. Decatoria III.

Screenshots show Vedit Studio and belong to the Vedit project, which is also MIT licensed. The footage and photos come from Pexels; see [`public/media/CREDITS.md`](public/media/CREDITS.md). The fonts are under the SIL Open Font License, kept beside them in `src/fonts/`.
