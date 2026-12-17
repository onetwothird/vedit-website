<div align="center">

# Vedit website

**The official home page for [Vedit](https://github.com/onetwothird/vedit), the open-source AI video editor for content creators.**

A single-page site built with React, TypeScript, Vite and Tailwind CSS. It explains what Vedit does, shows the real app, and walks a visitor from "what is this?" to a first finished video.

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
| **Hero** | The pitch, install and GitHub buttons, and an animated editor timeline where the pauses collapse. |
| **Built on** | The open-source tools Vedit stands on. |
| **The cut** | A pinned transcript. As you scroll, Vedit reads the words, flags the fillers and cuts them. You can also click any word to cut it yourself. |
| **Who it is for** | Personas, from solo creators to teachers and event teams. |
| **Speed** | Measured render times, with counters that count up as they enter view. |
| **What you can make** | The nine ways to start in Vedit Studio. |
| **How it works** | Four steps. The real Studio screenshot changes as you scroll through them. |
| **Studio** | A tabbed gallery of the app's own screens. |
| **Output** | The files you get after a render. |
| **Install** | Windows with no code, `easy.py`, manual setup, the command line and the Claude Code skill. |
| **Presets** | Eight platform presets. A pinned card shows what each one changes. |
| **Commands** | Every CLI command, shown against the pipeline stage it belongs to. |
| **FAQ and closing call to action** | Common questions, then a first-video command to copy. |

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
├── index.html              # Entry page: metadata, fonts, theme script
├── public/
│   ├── favicon.svg
│   ├── apple-touch-icon.png  # Same mark as the favicon, for phone home screens
│   └── images/             # Screenshots of Vedit Studio
├── src/
│   ├── main.tsx            # Mounts the app
│   ├── App.tsx             # Page order, top to bottom
│   ├── data.ts             # All copy and facts, in one typed file
│   ├── styles.css          # Tailwind theme (colors, fonts, easing), light/dark variables, keyframes and scroll motion
│   ├── components/
│   │   ├── TopBar.tsx      # Sticky bar, section links, mobile menu, scroll progress
│   │   ├── Hero.tsx        # First screen and the animated timeline
│   │   ├── SectionsA.tsx   # Built on, the cut, personas, speed, make, how it works
│   │   ├── SectionsB.tsx   # Studio gallery, handled work, ways, output, changelog
│   │   ├── SectionsC.tsx   # Install, presets, commands, FAQ, closing, footer
│   │   ├── CountUp.tsx     # Number that counts up when scrolled into view
│   │   ├── Scrolly.tsx     # Pinned card + scroll steps layout
│   │   └── ui.tsx          # Shared pieces: wrap, section, title, button, pill, card, code block
│   └── hooks/
│       ├── useActiveSection.ts   # Which section is in view, plus scroll progress
│       ├── useActiveStep.ts      # Which step is in the middle of the screen
│       └── useScrollEffects.ts   # Scroll reveals and the hero fade
├── vite.config.ts
├── tsconfig.json
└── package.json
```

## Editing content

Almost all of the words and numbers on the page live in [`src/data.ts`](src/data.ts), kept apart from the layout. To change the site's copy you rarely need to touch a component.

| Want to change | Edit in `data.ts` |
| --- | --- |
| The nine ways to start | `CATEGORIES` |
| The four "How it works" steps | `HOW_STEPS` |
| Preset names, numbers and descriptions | `PRESET_INFO` and `PRESETS` |
| CLI commands and where they fit | `COMMAND_INFO` and `COMMANDS` |
| Studio gallery | `SHOTS` |
| Frequently asked questions | `FAQ` |
| Roadmap and changelog | `ROADMAP` and `CHANGELOG` |
| The repository link used everywhere | `REPO` |

**Keep it true to Vedit.** Every number and claim should match the [main repository](https://github.com/onetwothird/vedit) (its README, `CHANGELOG.md` and guides). The site does not use invented testimonials, user counts or company logos. When Vedit changes, update `data.ts` to match.

**Screenshots.** Replace the files in `public/images/` with new captures of Vedit Studio. Keep the file names, or update the paths in `data.ts`.

## Design

- **Look.** Monochrome, with one accent: red (`--cut`), used only for cuts and the playhead, the same idea as a cut mark on a video timeline. Headings use Bricolage Grotesque, body text uses Geist, and labels and code use Geist Mono. Fonts load from Google Fonts, so the page needs an internet connection to show them.
- **Light and dark.** The site follows the visitor's system setting and updates live when it changes. There is no manual toggle.
- **Scroll motion.** Sections fade in as they enter and out as they leave, so scrolling back up replays them. Four sections are "scrollytelling": a pinned panel stays on screen while the text beside it changes the panel (the cut, how it works, presets and commands).
- **Reduced motion.** With `prefers-reduced-motion` on, scroll animations are removed and all text is shown at full strength.
- **Responsive.** Checked from 320 px to 2560 px wide, with no sideways scrolling. On phones the pinned panels shrink so the text beside them stays in view.
- **Accessibility.** A skip link, visible keyboard focus, labelled controls, live regions for the panels that change as you scroll, and the Escape key closes the mobile menu.

Styling is Tailwind CSS v4 utility classes in the components. The theme (colors, fonts, easing, breakpoints) and the light/dark variables live at the top of [`src/styles.css`](src/styles.css); that file also holds the keyframes and the scroll-reveal and scroll-step motion, which utilities can't express. Colors adapt to the visitor's light or dark setting through CSS variables, so components use names like `bg-card` and `text-g500` and never need `dark:` variants.

## Deployment

`npm run build` produces a static `dist/` folder. Vite is configured with `base: "./"`, so the site works from the root of a domain or from a sub-path such as `username.github.io/vedit-website/`. Any static host will serve it.

### Vercel or Netlify

1. Import the repository.
2. Build command: `npm run build`
3. Output directory: `dist`

### GitHub Pages

1. In the repository, open **Settings → Pages** and set the source to **GitHub Actions**.
2. Add a workflow that installs dependencies, runs `npm run build` and publishes `dist/`. GitHub's "Static HTML" starter workflow works with the build step swapped in.

## Contributing

Fixes and improvements are welcome.

1. Fork the repository and create a branch.
2. Make your change, and run `npm run build` to confirm it type-checks and builds.
3. Check the page at a phone width and a desktop width, in light and dark.
4. Open a pull request that says what changed and why.

For bugs or ideas about Vedit itself rather than this website, use the [main repository's issues](https://github.com/onetwothird/vedit/issues).

## License

Released under the [MIT License](LICENSE). Copyright © 2026 Angelito P. Decatoria III.

Screenshots show Vedit Studio and belong to the Vedit project, which is also MIT licensed.
