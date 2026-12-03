# Theme Contrast Checker

Scan the page you're currently on (via a bookmarklet/browser extension) and
get every real, rendered text/background/border pair's WCAG 2.2 contrast
ratio, failures flagged, and the nearest passing color suggested.

This isn't a "paste a URL and we crawl it" tool — there's no server. You
navigate to the page yourself, click the bookmarklet, and it reads the
*actual rendered* colors off the live DOM (`getComputedStyle`), which means
it sees exactly what a sighted user sees: resolved CSS variables, cascaded
overrides, dark-mode media queries, the works. No alias-chasing or
naming-convention guessing needed — the browser already resolved all of
that by the time the page is on screen.

## Project status: re-scaffolded, in progress

This was originally a "paste your CSS/JSON tokens" tool. It pivoted to
scanning live pages instead — more useful for non-technical people (no
token file required) and it closes the exact gap the original README
flagged ("token checks don't see what's rendered"). The pieces that only
made sense for the paste-based version (`lib/tokens/`, `lib/roles/`,
`demo-data/`, the old UI shell) have been removed. **I'm implementing this
myself, module by module, as a learning project — not having it generated
for me.**

In place:

- Vite + React + TypeScript + Vitest project setup, `@/*` path alias
- Type contracts and stubbed signatures for every module (every function
  throws `not implemented` and has a doc comment describing what it needs
  to do), each with an `it.todo(...)` test file as the implementation
  checklist

Not yet implemented: anything. Every module below is a stub.

## Architecture

```
src/
└── lib/
    ├── color/      parseColor, blendOverBackground, relativeLuminance,
    │                contrastRatio, nearestPassingColor
    ├── dom-scan/   scanPage, getEffectiveBackground, isLargeText
    └── matrix/     evaluateSubjects, WCAG_THRESHOLDS
```

Pipeline: `scanPage(document.body)` walks the live DOM and, for every
element that renders text or a visible border, reads its real foreground
color and its *effective* background (walking up ancestors via
`getEffectiveBackground`, compositing any semi-transparent ones with
`blendOverBackground` along the way) — producing `ContrastSubject[]`.
`evaluateSubjects` scores each one with `contrastRatio` against
`WCAG_THRESHOLDS[subject.kind]`. `nearestPassingColor` suggests a fix for
failures.

WCAG 2.2 thresholds used: **4.5:1** for normal text, **3:1** for large text
(per `isLargeText`) and UI components (borders, focus rings).

Note there's no separate "which backgrounds pair with which text" step
like the old token-based design had (`buildRelevantPairs`) — the DOM
already answers that by nesting, so `scanPage` produces ready-to-score
subjects directly.

## Limitations — read this before trusting a clean scan

This only sees what's actually in the DOM when it runs. It won't catch
anything behind client-side routing/lazy-loaded content it hasn't
rendered yet, content that only appears on hover/focus/after a user
action, or contrast issues baked into an image/canvas rather than real
text. This tool complements axe (or a manual check) — it doesn't replace
it.

## Roadmap

- Bookmarklet/extension packaging to actually deliver `scanPage` onto a
  live page (not started — the scanning engine comes first)
- A results UI (currently just a placeholder in `App.tsx`)
- Multi-theme/multi-state comparison (e.g. light vs. dark mode on the same
  page), CLI, GitHub Action — further out, not designed yet

## Development

```bash
npm install
npm run dev         # start the Vite dev server
npm run build        # typecheck + production build
npm run preview       # preview the production build locally
npm test              # run the vitest suite once
npm run test:watch    # run vitest in watch mode
npm run typecheck     # tsc -b, no emit
npm run lint          # eslint
```
