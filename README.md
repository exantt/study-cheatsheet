# Interactive University Cheat Sheets (Differential Equations)

An interactive flowchart-based study cheat sheet built with **React 18 + TypeScript + Vite 6 + KaTeX**. It currently covers a full undergraduate **Differential Equations** course (Lectures 1–14, 5 branches, 28 topics with deep beginner-friendly theory, and 222 worked examples) in **3 languages**: **English (`en`, default)**, **Turkish (`tr`)**, and **Russian (`ru`)**.

This repository is now a **standalone project** designed to evolve into a **multi-subject university cheat sheet platform** (reusing the same flowchart canvas, theory modal, KaTeX renderer, and i18n architecture for additional courses).

- **Live Site:** https://exantt.github.io/difeq-cheatsheet/
- **Repository:** https://github.com/exantt/difeq-cheatsheet

---

## Quick Start & Commands

```bash
npm install
npm run dev       # Start local Vite dev server
npm run verify    # Validate all locales: KaTeX syntax, delimiters, parity, stray Cyrillic
npm run build     # TypeScript check (tsc --noEmit) + Vite production build
npm run preview   # Preview built dist/ locally
```

---

## Features

- **Orthogonal Flowchart Canvas:** 28 Differential Equations topics organized into 5 color-coded branches:
  1. Basics & Classification (`basics`, Lecture 1)
  2. First-Order, First-Degree DEs (`first-order`, Lectures 2–4)
  3. First-Order, Higher-Degree DEs (`higher-degree`, Lectures 5–6)
  4. Second- & Higher-Order Linear DEs (`higher-order`, Lectures 7–12)
  5. Systems of Linear DEs & Laplace Transform (`systems-laplace`, Lectures 13–14)
- **Cross-Platform Pan & Zoom:**
  - Mouse wheel / trackpad zooms smoothly toward the cursor on desktop (with momentum clamping).
  - Drag with mouse or one finger to pan; two-finger pinch-to-zoom on mobile with seamless `2 → 1` finger transition.
  - Desktop initial load fits horizontally across all 5 columns anchored near the top (~`71%` at `1440×900`).
  - Floating bottom-right toolbar (`−`, `%` reset to `100%`, `+`, `Fit all`) and keyboard shortcuts (`+` / `-` / `0`).
- **Full Localization (`EN` / `TR` / `RU`):**
  - Default language is **English (`en`)**; choice persists in `localStorage['difeq-locale']`.
  - 3-position segmented switcher (`EN | TR | RU`) in both the floating top bar **and** inside the open topic modal header (live in-place translation without closing the modal).
  - Non-default course bundles (`tr`, `ru`) are lazy-loaded and code-split automatically by Vite.
  - Secondary English course terms are shown underneath titles in `TR` and `RU`, and automatically hidden in `EN` mode to avoid duplication.
- **Quick Search & Deep Linking:** Search topics by title, English term, hint, or branch. Opening any topic syncs `#topic/<id>` to the URL hash for shareable links and browser Back support.
- **Editorial Theory Sheet (`TheoryModal`):** Quick-jump TOC pills, general formula banner, numbered solving algorithm, expanded beginner-friendly theory (multi-paragraph prose, formulas, bullets, summary tables, tip/warning callouts), and all 222 worked lecture examples with individual and bulk solution collapse toggles.
- **Bundled KaTeX Math:** Fast offline-safe LaTeX rendering bundled locally via `katex` — including inside topic titles (e.g., `$y = y_c + y_p$`).

---

## Project Structure

```text
difeq-cheatsheet/
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD (push to main)
├── brand_assets/brand-guide.md    # Design tokens, typography, shadows & motion rules
├── scripts/
│   └── verify-content.mjs         # Portable validator (KaTeX, delimiters, parity, Cyrillic)
├── src/
│   ├── components/
│   │   ├── FlowchartCanvas.tsx    # Pan/zoom stage, multi-touch engine & orthogonal tree
│   │   ├── MathText.tsx           # KaTeX MathFormula & stateful RichMathText parser
│   │   ├── TheoryModal.tsx        # Reading modal, TOC, in-modal EN/TR/RU toggle & examples
│   │   ├── TopicCard.tsx          # Memoized flowchart node card
│   │   └── TopBar.tsx             # Floating title, search dropdown & EN/TR/RU toggle
│   ├── data/
│   │   ├── index.ts               # Eager EN loader + cached lazy TR/RU dynamic imports
│   │   └── locales/
│   │       ├── en/                # English: branches.ts, topics/*.ts, examples/lecture*.ts
│   │       ├── tr/                # Turkish: branches.ts, topics/*.ts, examples/lecture*.ts
│   │       └── ru/                # Russian: branches.ts, topics/*.ts, examples/lecture*.ts
│   ├── i18n/
│   │   ├── index.ts               # DEFAULT_LOCALE = 'en', LOCALES, localStorage helpers
│   │   ├── en.ts                  # English UI dictionary
│   │   ├── tr.ts                  # Turkish UI dictionary
│   │   └── ru.ts                  # Russian UI dictionary
│   ├── styles/
│   │   └── global.css             # Tokens, flowchart layout, modal, responsive rules
│   ├── types/
│   │   └── course.ts              # Shared TypeScript interfaces (Branch, Topic, CourseData...)
│   ├── App.tsx                    # Root state, locale sync, URL hash & lazy data loading
│   └── main.tsx                   # React entrypoint
├── AGENTS.md                      # Quick rules & guardrails for AI coding agents
├── CONTRIBUTING.md                # Guide for adding examples and languages
├── index.html                     # <html lang="en">, meta & Google Fonts
├── LICENSE                        # MIT License
├── package.json                   # Scripts: dev, verify, build, preview
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts                 # base: './' for GitHub Pages compatibility
```

---

## Architecture & Critical Engineering Decisions

Read this before modifying the canvas, styling, or data layer — these decisions fix real cross-browser bugs caught on Android and macOS Safari.

### 1. Pan/Zoom Camera & Touch Engine (`src/components/FlowchartCanvas.tsx`)
- **Pure CSS `transform` only:**
  - During active rAF wheel smoothing, mouse drag, or pinch: `viewport.style.transform = translate3d(x, y, 0) scale(s)` (GPU-composited, zero reflows).
  - At rest (after rAF settles or pointer ends): `viewport.style.transform = translate(round(x), round(y)) scale(s)` (pure 2D transform for crisp text rasterization).
- **Zero React re-renders during motion:** Camera state lives in refs (`currentRef`, `targetRef`); drag cursor class is toggled imperatively on `stageRef.current.classList`.
- **Invariant dimensions & bounds:** Reads `tree.offsetWidth` / `tree.offsetHeight` directly and clamps transforms via `clampTransform` so the diagram can never be dragged or zoomed completely off-screen.
- **Multi-touch & trackpad safety:**
  - Uses `gestureWasPinchRef` to track pinch gestures even when fingers lift one by one.
  - When lifting 1 finger out of 2 (`pointers.size: 2 → 1`), re-anchors `dragOriginRef` to the remaining finger so panning continues smoothly with zero jump.
  - Clamps per-frame pinch factor (`[0.75, 1.35]`), ignores distances `< 8px`, clamps wheel deltas (`±120px`), and suppresses Safari native `gesturestart` / `gesturechange`.

**Hard Prohibitions (DO NOT reintroduce):**
- **Never use CSS `zoom`** on `.flowchart-tree` — Safari clamps minimum font sizes and triggers non-linear reflows when `zoom < 1`, causing fonts to balloon and the flowchart to shoot off-screen when zooming back in.
- **Never add `will-change: transform`** to `.canvas-viewport` — Chromium freezes a low-res bitmap layer during zoom, making text blurry.
- **Never bind inline `style={{ transform }}`** in React JSX on `.canvas-viewport` or `.flowchart-tree` — React re-renders would overwrite imperative camera updates and cause double-scaling/teleportation on Android.

### 2. State, Lazy i18n & Deep Linking (`src/App.tsx`, `src/data/index.ts`)
- `enCourseData` is imported synchronously so initial English render has zero flash.
- `trCourseData` and `ruCourseData` are dynamically imported on demand and cached in an in-memory `Map<Locale, CourseData>`.
- Rapid language switches are guarded by a `cancelled` flag in `useEffect`, and previous `courseData` stays visible until the new chunk resolves.
- `activeTopicId` is preserved across locale changes, so an open `TheoryModal` translates live in place.
- `document.documentElement.lang` and `document.title` sync dynamically with the active locale.

### 3. Math & Rich Text (`src/components/MathText.tsx`)
- `MathFormula` renders raw LaTeX through bundled `katex` (`throwOnError: false`, `strict: false`).
- `RichMathText` parses `$$display math$$`, `$inline math$`, `**bold**` (including math inside bold), and `*italic*`.
- Used across prose, algorithm steps, theory headings/tables/bullets/callouts, worked examples, **and** topic titles (`TopicCard`, `TheoryModal`, `TopBar` search results).

### 4. Design System (`brand_assets/brand-guide.md`, `src/styles/global.css`)
- Academic white-paper aesthetic with 4-level surfaces (`#FFFFFF`, `#FAFAFB`, `#F4F6F8`, frosted floating chrome) and multi-layered shadows with top specular rims (`inset 0 1px 0`).
- Paired typography supporting **Cyrillic & Turkish Latin Extended**: `Manrope` (display headings), `Inter` (body prose), `JetBrains Mono` (tabular metrics, zoom readout, PDF filenames).
- **Never use `transition: all`** — animate explicit GPU-friendly properties (`transform`, `opacity`, `border-color`, `background-color`, `box-shadow`, `color`) with `--ease-spring: cubic-bezier(0.22, 1, 0.36, 1)`.
- Every clickable control has explicit `:hover`, `:focus-visible`, and `:active` states.
- Responsive mobile layout (`<= 640px`): 2-row CSS Grid top bar (`'brand lang' / 'search search'`), full-viewport stacked modal header (`EN | TR | RU` + Close above badges/title).

---

## Data Schema & Content Rules

All localized datasets implement `CourseData` from `src/types/course.ts`:

```ts
export type Locale = 'ru' | 'en' | 'tr';

export interface CourseData {
  branches: Branch[];
  topics: Topic[];
  topicsByBranch: Record<BranchId, Topic[]>;
}
```

Key entities:
- `Branch`: `{ id, title, subtitleEn, accentColor, lectureRange }`
- `Topic`: `{ id, branchId, title, titleEn, sourcePdf, totalLectureExamples, generalFormLatex, previewExampleLatex, shortHint, algorithm: string[], theory: TheoryBlock[], examples: WorkedExample[] }`
- `TheoryBlock`: `{ heading, body, formula?, bullets?, table?, callout? }` (`body` supports `\n\n` paragraph breaks)
- `WorkedExample`: `{ id, source, problem, problemMath, steps: ExampleStep[], answerMath, note? }`

Content authoring rules:
1. Keep identical `BranchId`, `topic.id`, and `example.id` values and array ordering across `en`, `tr`, and `ru`.
2. Double-escape LaTeX backslashes in TS strings (`\\frac`, `\\sin`, `\\text{...}`) and properly escape apostrophes in Turkish suffixes (`Laplace\'ın`, `Bernoulli\'nin`).
3. Translate any `\text{...}` words inside LaTeX formulas per locale.
4. Keep `source` fields as plain text (no `$...$` delimiters) with localized page abbreviations: `p.` (EN), `s.` (TR), `стр.` (RU).
5. Always run `npm run verify && npm run build` after editing content.

---

## Roadmap: Adding More Subjects

The UI components (`FlowchartCanvas`, `TopicCard`, `TheoryModal`, `MathText`, `TopBar`) are already subject-agnostic. To turn this into a multi-subject cheat sheet platform:

1. **Generalize types (`src/types/course.ts`):**
   - Change `BranchId` from the DE-specific union to `string`.
   - Add `SubjectId` (e.g., `'difeq' | 'linalg' | 'physics' | ...`) and `SubjectMeta` (`id`, `accentColor`, localized `title` / `shortTitle` / `description`, `defaultLocale`, `loadLocale`).
2. **Reorganize data per subject:**
   - Move current DE data to `src/data/subjects/difeq/locales/{en,tr,ru}/`.
   - Add new subjects alongside it: `src/data/subjects/<subjectId>/locales/{en,tr,ru}/`.
   - Keep a central subject registry in `src/data/index.ts` exposing `SUBJECTS` and `loadSubjectData(subjectId, locale)`.
3. **Add Subject Navigation:**
   - Add a clean subject switcher in `TopBar` (or a minimal hub/landing view) while keeping the focused flowchart experience.
   - Update URL hash routing to `#<subjectId>/topic/<topicId>` while keeping a backwards-compatible fallback for legacy `#topic/<id>` links pointing to `difeq`.
4. **Extend Content Verification:**
   - Update `scripts/verify-content.mjs` to iterate over every registered subject and locale.
5. **Update Deployment Naming (optional):**
   - Because `vite.config.ts` uses `base: './'`, renaming the GitHub repo later works automatically with zero config changes.

---

## Deployment

`.github/workflows/deploy.yml` runs on every push to `main` (or manual `workflow_dispatch`):
1. `npm ci`
2. `npm run build` (`tsc --noEmit && vite build`)
3. `actions/configure-pages@v5` + `actions/upload-pages-artifact@v3` (`./dist`)
4. `actions/deploy-pages@v4`

GitHub Pages is configured for **Source: GitHub Actions** with HTTPS enforced at `https://exantt.github.io/difeq-cheatsheet/`.

## License

Released under the [MIT License](LICENSE).
