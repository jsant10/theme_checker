# Theme Contrast Checker

Paste a theme's design tokens — CSS custom properties or a JSON token file —
and get a matrix of every text/background/border pair with its WCAG 2.2
contrast ratio, failures flagged, and the nearest passing color suggested.

Real token systems alias heavily (`--btn-bg: var(--brand-gold)`), so this
tool follows alias chains back to actual colors, and blends semi-transparent
colors over their background before scoring. It also doesn't test every
color against every other color — 50 tokens is ~2,450 possible pairs, and
almost none of them ever actually appear together on a page. Tokens are
sorted into roles (`text`, `background`, `border`) by naming convention
(overridable by hand), and only the pairs that make sense together — text
on a background, a border against a background — get scored.

## Project status: scaffold

This repo is currently a **scaffold**, not a working tool. In place:

- Vite + React + TypeScript + Vitest project setup, `@/*` path alias
- The full module boundaries and type contracts for the engine (see
  [Architecture](#architecture)) — every function has a real signature and
  doc comment describing exactly what it needs to do
- A `vitest run` suite per module, written as `it.todo(...)` cases — read
  these as the implementation checklist, not as passing tests yet
- A UI shell (`ThemeInput`, `ContrastMatrix`, `FailuresFilter`,
  `SuggestionPanel`) wired together in `App.tsx`, rendering placeholders
- Demo data: a real subset of [USWDS](https://designsystem.digital.gov/)
  public color tokens, plus two fictional "branch-style" themes

Not yet implemented: color parsing, alias resolution, alpha blending,
relative luminance / contrast math, role classification, pair generation,
the suggestion algorithm, and wiring the UI to any of it. Every stub throws
`not implemented` — that's intentional, so `npm run typecheck` holds you to
the real function signatures as you fill them in.

## Architecture

```
src/
├── lib/
│   ├── color/     parseColor, blendOverBackground, relativeLuminance,
│   │               contrastRatio, nearestPassingColor
│   ├── tokens/    parseCssCustomProperties, parseJsonTokens, resolveTokens
│   ├── roles/     classifyRole (+ ROLE_PREFIXES naming convention, overridable)
│   └── matrix/    buildRelevantPairs, evaluatePairs, WCAG_THRESHOLDS
├── components/    ThemeInput, ContrastMatrix, FailuresFilter, SuggestionPanel
└── demo-data/     uswds-tokens.json, branch-theme-alpha.css, branch-theme-bravo.css
```

Pipeline: raw input → `parseCssCustomProperties`/`parseJsonTokens` →
`resolveTokens` (aliases + alpha blending) → `classifyRole` →
`buildRelevantPairs` → `evaluatePairs` → render in `ContrastMatrix`, with
`nearestPassingColor` driving `SuggestionPanel` for failures.

WCAG 2.2 thresholds used: **4.5:1** for normal text, **3:1** for large text
and UI components (borders, focus rings) — see `lib/matrix/types.ts`.

## Demo data

- `src/demo-data/uswds-tokens.json` — a subset of real, public USWDS color
  tokens, copied from the
  [official USWDS repository](https://github.com/uswds/uswds/tree/develop/packages/uswds-core/src/styles/tokens/color)
  (gray/blue/red/green families), with a small alias layer (`theme.text.*`,
  `theme.background.*`, `theme.border.*`) on top to exercise alias
  resolution.
- `src/demo-data/branch-theme-alpha.css` and `branch-theme-bravo.css` —
  two **fictional** "branch-style" themes (navy/gold and olive/tan) that I
  made up for this project. They are not derived from, and aren't
  representative of, any real organization's actual design system — on
  purpose, to keep this demo clear of anything real while still gesturing
  at the actual problem this tool is for: a shared token system across
  several branded skins, where one token change quietly breaks contrast in
  a skin nobody was looking at. The two files reuse the same token *names*
  with different values so a future multi-theme comparison view has
  something to diff.

## Limitations — read this before trusting a green matrix

**This checks token-level contrast, not what's actually rendered on the
page.** Text over a background image, a gradient, or a semi-transparent
layer stacked on something other than its declared background token won't
be caught here. Neither will contrast that only breaks at a specific
viewport, state, or hover/focus combination not expressed as its own token.
This tool complements axe (or a manual check) — it doesn't replace it.

## Roadmap (not started yet)

- Multi-theme comparison: load several themes at once and flag pairs that
  pass in one but fail in another
- CLI that runs the same checks against a token file from the command line
- GitHub Action that fails a PR when a token change breaks contrast

## Development

```bash
npm install
npm run dev         # start the Vite dev server
npm run build        # typecheck + production build (confirms static-deploy readiness)
npm run preview       # preview the production build locally
npm test              # run the vitest suite once
npm run test:watch    # run vitest in watch mode
npm run typecheck     # tsc -b, no emit
npm run lint          # eslint
```
