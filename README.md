# Vedit website

React + TypeScript + Vite. The page is laid out like a video timeline: a scroll-linked timecode, chapter markers, and an animated editor timeline in the hero.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs dist/ (relative paths, host it anywhere static)
npm run preview    # serve dist/ locally
```

- `src/data.ts`: all page content (categories, presets, commands, FAQ, changelog, roadmap)
- `src/components/`: `Hero`, `Bar` (timecode, chapter rail), `Chapter`, `Chapters` (every section)
- `src/hooks/`: `useTheme` (light / dark / auto), `useTimeline` (scroll to timecode)
- `src/styles.css`: all styles and design tokens
- `public/images/`: product screenshots copied from the Vedit repo's `docs/images`
