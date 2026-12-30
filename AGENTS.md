# Project Agent Instructions

This is a standalone interactive university cheat sheet web app (**React 18 + TypeScript + Vite 6 + bundled KaTeX**), currently hosting **Differential Equations** (`EN` default / `TR` / `RU`) and planned to expand to additional university subjects.

## Read First
- Architecture, scripts, data schema, and multi-subject roadmap: `README.md`
- Adding examples/languages: `CONTRIBUTING.md`
- Visual design system & tokens: `brand_assets/brand-guide.md`

## Conventions & Hard Guardrails
- Keep all code, comments, identifiers, docs, and commit messages in **English** (the site UI/content supports `en`, `tr`, `ru` with `en` as default).
- Maintain **strict 3-locale structural parity** across `src/data/locales/{en,tr,ru}/` (matching IDs, theory block counts, algorithm step counts, example counts & IDs). Zero stray Cyrillic in `en` or `tr`.
- **Pan/zoom camera (`src/components/FlowchartCanvas.tsx`):**
  - **NEVER** use CSS `zoom` (breaks Safari font sizing & causes vertical jumps on zoom).
  - **NEVER** add `will-change: transform` on `.canvas-viewport` (blurs zoomed text in Chromium).
  - **NEVER** bind inline `style={{ transform }}` in React JSX on the viewport/tree (clobbers imperative refs during touch/pinch).
- **CSS (`src/styles/global.css`):**
  - **NEVER** use `transition: all` — animate explicit GPU-safe properties with `var(--ease-spring)`.
  - Preserve `:hover`, `:focus-visible`, and `:active` states and multi-layered shadows (`inset 0 1px 0`).
- **Verification before committing:**
  - Always run `npm run verify` (KaTeX + delimiter + parity + Cyrillic checks across all locales) and `npm run build` (`tsc --noEmit && vite build`).
  - Note: pushing to `main` automatically deploys to GitHub Pages via `.github/workflows/deploy.yml`.
