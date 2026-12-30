# Study Cheatsheet — Interactive University Cheat Sheets

An interactive flowchart-based multi-subject study cheat sheet built with **React 18 + TypeScript + Vite 6 + bundled KaTeX**. All subjects ship in **3 languages**: **English (`en`, default)**, **Turkish (`tr`)**, and **Russian (`ru`)**.

- **Differential Equations** (`#difeq`, `#topic/<id>`): Lectures 1–15, 5 orthogonal tree branches, **29 topics**, and **227 worked examples**.
- **Thermodynamics** (`#thermodynamics`, `#thermodynamics/topic/<id>`): Parts 1–6, sequential horizontal chain (`1 → 2 → … → 6 → …`), **26 topics** (including 6 end-of-chapter Problems & Solutions cards), **149 worked examples & problems** (62 worked examples + 87 end-of-chapter problems), and **44 verbatim textbook property tables** (`214` table references per locale).

- **Live Site:** https://exantt.github.io/study-cheatsheet/
- **Repository:** https://github.com/exantt/study-cheatsheet

---

## Quick Start & Commands

```bash
npm install
npm run dev       # Start local Vite dev server
npm run verify    # Validate all subjects & locales: KaTeX, delimiters, parity, tableRefs, stray Cyrillic
npm run build     # TypeScript check (tsc --noEmit) + Vite production build
npm run preview   # Preview built dist/ locally
```

---

## Features

- **Multi-Subject Switcher & Hash Routing:** Switch between **Differential Equations** and **Thermodynamics** from the top-left subject dropdown. Routes are scoped per subject (`#difeq`, `#difeq/topic/<id>`, `#thermodynamics`, `#thermodynamics/topic/<id>`) with backwards-compatible fallback for legacy `#topic/<id>` links.
- **Dual Flowchart Layouts:**
  - **Orthogonal Tree (`tree`):** 29 Differential Equations topics across 5 color-coded branches:
    1. Basics & Classification (`basics`, Lecture 1)
    2. First-Order, First-Degree DEs (`first-order`, Lectures 2–4)
    3. First-Order, Higher-Degree DEs (`higher-degree`, Lectures 5–6)
    4. Second- & Higher-Order Linear DEs (`higher-order`, Lectures 7–12)
    5. Systems, Laplace & Series (`systems-laplace`, Lectures 13–15)
  - **Sequential Chapter Chain (`sequence`):** 26 Thermodynamics topics across 6 numbered chapters connected left-to-right with arrows, a dashed continuation indicator for future parts, and an end-of-chapter **Problems & Solutions** card at the bottom of every chapter:
    1. Basic Concepts (`thermo-ch1`, Part 1)
    2. Pure Substance & PvT Relations (`thermo-ch2`, Part 2)
    3. Work & Heat (`thermo-ch3`, Part 3)
    4. First Law — Closed Systems (`thermo-ch4`, Part 4)
    5. Second Law of Thermodynamics (`thermo-ch5`, Part 5)
    6. Entropy (`thermo-ch6`, Part 6)
- **Interactive Textbook Property Tables:** Every Thermodynamics example or end-of-chapter problem that uses tabular data includes a **`Tables (N)`** button revealing sequential verbatim excerpts from the textbook's appendix tables (`E4`, `E5`, `E8.1`–`E8.3`, `E9`–`E10.2`, `E11.1`–`E11.2`, `E12.2`, `E13.2`) with:
  - Exact verbatim book captions and localized subtitles (`EN`/`RU`).
  - All columns rendered in tabular monospace (`JetBrains Mono`), with a sticky first key column for horizontal scrolling on narrow viewports.
  - Highlighted target rows plus `±2` adjacent context rows, merged overlapping slices, and `⋮` dashed gap dividers for non-contiguous lookups.
- **Cross-Platform Pan & Zoom:**
  - Smooth cursor-centered wheel/trackpad zoom on desktop (with momentum clamping).
  - Mouse/single-finger drag to pan; two-finger pinch-to-zoom on mobile with seamless `2 → 1` finger transition.
  - Floating bottom-right toolbar (`−`, `%` reset to `100%`, `+`, `Fit all`) and keyboard shortcuts (`+` / `-` / `0`).
- **Full Localization (`EN` / `TR` / `RU`):**
  - Default language is **English (`en`)**; preference persists in `localStorage['study-cheatsheet-locale']`.
  - 3-position segmented switcher (`EN | TR | RU`) in both the floating top bar **and** inside the open topic modal header (live in-place translation without closing the modal).
  - Non-default course bundles (`tr`, `ru`) and Thermodynamics property tables are lazy-loaded and code-split automatically by Vite.
  - Secondary English terms appear under titles in `TR` and `RU`, and are hidden in `EN` to avoid duplication.
- **Quick Search & Editorial Theory Modal:** Search across titles, English terms, hints, and branches. Each topic modal includes quick-jump TOC pills, a key formula banner, a numbered solving algorithm, structured theory blocks (prose, formulas, bullets, summary tables, tip/warning callouts), and all **376 worked examples & problems** across both subjects with individual and bulk solution collapse toggles.
- **Bundled Offline-Safe KaTeX:** Fast local LaTeX rendering via `katex` — including inside topic titles (e.g., `$y = y_c + y_p$`).

---

## Project Structure

```text
study-cheatsheet/
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD (push to main)
├── brand_assets/brand-guide.md    # Design tokens, typography, shadows & motion rules
├── scripts/
│   └── verify-content.mjs         # Multi-subject validator (KaTeX, delimiters, parity, tableRefs, Cyrillic)
├── src/
│   ├── components/
│   │   ├── ExampleTablesPanel.tsx # Sequential verbatim textbook property table excerpts
│   │   ├── FlowchartCanvas.tsx    # Pan/zoom stage, multi-touch engine, tree & sequence layouts
│   │   ├── MathText.tsx           # KaTeX MathFormula & stateful RichMathText parser
│   │   ├── SubjectPlaceholder.tsx # Placeholder view for upcoming subjects (status: 'coming-soon')
│   │   ├── TheoryModal.tsx        # Reading modal, TOC, in-modal EN/TR/RU toggle & examples
│   │   ├── TopicCard.tsx          # Memoized flowchart node card
│   │   └── TopBar.tsx             # Subject switcher, search dropdown & EN/TR/RU toggle
│   ├── data/
│   │   ├── index.ts               # Subject registry, eager EN DE loader & cached lazy loaders
│   │   ├── subjects.ts            # SubjectMeta registry (difeq, thermodynamics)
│   │   ├── locales/               # Differential Equations: {en,tr,ru}/ (lectures 1–15)
│   │   │   ├── en/
│   │   │   ├── tr/
│   │   │   └── ru/
│   │   └── subjects/
│   │       └── thermodynamics/
│   │           ├── locales/{en,tr,ru}/  # Chapters 1–6 + end-of-chapter problems
│   │           └── tables/              # 44 verbatim textbook property tables
│   ├── i18n/
│   │   ├── index.ts               # DEFAULT_LOCALE = 'en', LOCALES, localStorage helpers
│   │   ├── en.ts                  # English UI dictionary
│   │   ├── tr.ts                  # Turkish UI dictionary
│   │   └── ru.ts                  # Russian UI dictionary
│   ├── styles/
│   │   └── global.css             # Tokens, flowchart layouts, modal, property tables, responsive rules
│   ├── types/
│   │   └── course.ts              # Shared interfaces (SubjectMeta, CourseData, PropertyTableDef...)
│   ├── utils/
│   │   └── tableSlice.ts          # ±2 context slicing, range merging & gap markers
│   ├── App.tsx                    # Root state, subject/locale sync, hash routing & lazy loading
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

> Local source PDFs can be stored in `Lections/`, which is gitignored and never pushed to GitHub.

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
  - Tracks pinch gestures with `gestureWasPinchRef` even when fingers lift one by one.
  - When lifting 1 finger out of 2 (`pointers.size: 2 → 1`), re-anchors `dragOriginRef` to the remaining finger so panning continues smoothly with zero jump.
  - Clamps per-frame pinch factor (`[0.75, 1.35]`), ignores distances `< 8px`, clamps wheel deltas (`±120px`), and suppresses Safari native `gesturestart` / `gesturechange`.

**Hard Prohibitions (DO NOT reintroduce):**
- **Never use CSS `zoom`** on `.flowchart-tree` — Safari clamps minimum font sizes and triggers non-linear reflows when `zoom < 1`, causing fonts to balloon and the flowchart to jump off-screen when zooming back in.
- **Never add `will-change: transform`** to `.canvas-viewport` — Chromium freezes a low-res bitmap layer during zoom, making text blurry.
- **Never bind inline `style={{ transform }}`** in React JSX on `.canvas-viewport` or `.flowchart-tree` — React re-renders would overwrite imperative camera updates and cause double-scaling/teleportation on Android.

### 2. State, Lazy Loading & Deep Linking (`src/App.tsx`, `src/data/index.ts`)
- Differential Equations `en` loads synchronously so initial English render has zero flash.
- Non-default locales (`tr`, `ru`) and additional subjects (`thermodynamics`) are dynamically imported on demand and cached in memory.
- Rapid subject/locale switches are guarded by a `cancelled` flag in `useEffect`, and previous data stays visible until the new chunk resolves.
- `activeTopicId` is preserved across locale changes, so an open `TheoryModal` translates live in place.
- `document.documentElement.lang` and `document.title` sync dynamically with the active subject and locale.

### 3. Math & Rich Text (`src/components/MathText.tsx`)
- `MathFormula` renders raw LaTeX through bundled `katex` (`throwOnError: false`, `strict: false`).
- `RichMathText` parses `$$display math$$`, `$inline math$`, `**bold**` (including math inside bold), and `*italic*`.
- Used across prose, algorithm steps, theory headings/tables/bullets/callouts, worked examples, **and** topic titles (`TopicCard`, `TheoryModal`, `TopBar` search results).

### 4. Design System (`brand_assets/brand-guide.md`, `src/styles/global.css`)
- Academic white-paper aesthetic with 4-level surfaces (`#FFFFFF`, `#FAFAFB`, `#F4F6F8`, frosted floating chrome) and multi-layered shadows with top specular rims (`inset 0 1px 0`).
- Paired typography supporting **Cyrillic & Turkish Latin Extended**: `Manrope` (display headings), `Inter` (body prose), `JetBrains Mono` (tabular metrics, zoom readout, property tables, and source labels).
- **Never use `transition: all`** — animate explicit GPU-friendly properties (`transform`, `opacity`, `border-color`, `background-color`, `box-shadow`, `color`) with `--ease-spring: cubic-bezier(0.22, 1, 0.36, 1)`.
- Every clickable control has explicit `:hover`, `:focus-visible`, and `:active` states.
- Responsive mobile layout (`<= 640px`): 2-row CSS Grid top bar (`'brand lang' / 'search search'`), full-viewport stacked modal header (`EN | TR | RU` + Close above badges/title), and sticky first columns inside horizontally scrollable property tables.

---

## Data Schema & Content Rules

All localized datasets implement `CourseData` from `src/types/course.ts`:

```ts
export type Locale = 'ru' | 'en' | 'tr';
export type SubjectId = 'difeq' | 'thermodynamics';
export type FlowchartLayout = 'tree' | 'sequence';

export interface CourseData {
  branches: Branch[];
  topics: Topic[];
  topicsByBranch: Record<BranchId, Topic[]>;
  propertyTables?: Record<string, PropertyTableDef>;
}
```

Key entities:
- `SubjectMeta`: `{ id, status, layout, hasContinuation?, accentColor, mark, title, subtitle, description, searchPlaceholder?, cardGeneralFormLabel?, plannedModules? }`
- `Branch`: `{ id, title, subtitleEn, accentColor, lectureRange, stepNumber? }`
- `Topic`: `{ id, branchId, title, titleEn, totalLectureExamples, generalFormLatex, previewExampleLatex, shortHint, algorithm: string[], theory: TheoryBlock[], examples: WorkedExample[] }`
- `TheoryBlock`: `{ heading, body, formula?, bullets?, table?, callout? }` (`body` supports `\n\n` paragraph breaks)
- `WorkedExample`: `{ id, source, problem, problemMath, steps: ExampleStep[], answerMath, note?, tableRefs?: ExampleTableRef[] }`
- `PropertyTableDef`: `{ id, bookCode, bookTitle, title, subHeader?, columns, rows, footnote? }`
- `ExampleTableRef`: `{ tableId, highlightKeys, contextRows?, caption? }`

Content authoring rules:
1. Keep identical `BranchId`, `topic.id`, `example.id`, and `tableRefs` structure across `en`, `tr`, and `ru`. Zero stray Cyrillic in `en` or `tr`.
2. Double-escape LaTeX backslashes in TS strings (`\\frac`, `\\sin`, `\\text{...}`) and properly escape apostrophes in Turkish suffixes (`Laplace\'ın`, `Bernoulli\'nin`).
3. Keep `\text{...}` inside KaTeX ASCII-safe to avoid `unicodeTextInMathMode` warnings.
4. Keep `source` fields as plain text (no `$...$` delimiters) with localized page abbreviations: `p.` (EN), `s.` (TR), `стр.` (RU).
5. Always run `npm run verify && npm run build` after editing content.

---

## Adding a New Subject

1. Extend the `SubjectId` union in `src/types/course.ts`.
2. Register the subject's `SubjectMeta` entry in `src/data/subjects.ts` (choose `layout: 'tree'` or `layout: 'sequence'`, and `status: 'ready'` or `'coming-soon'`).
3. Create localized course data under `src/data/subjects/<subjectId>/locales/{en,tr,ru}/` (and optional `tables/` for reference tables).
4. Wire the lazy loader in `src/data/index.ts`.
5. Register the subject in `scripts/verify-content.mjs` so `npm run verify` validates KaTeX, parity, and `tableRefs`.

---

## Deployment

`.github/workflows/deploy.yml` runs on every push to `main` (or manual `workflow_dispatch`):
1. `npm ci`
2. `npm run build` (`tsc --noEmit && vite build`)
3. `actions/configure-pages@v5` + `actions/upload-pages-artifact@v3` (`./dist`)
4. `actions/deploy-pages@v4`

GitHub Pages is configured for **Source: GitHub Actions** with HTTPS enforced at `https://exantt.github.io/study-cheatsheet/`.

## License

Released under the [MIT License](LICENSE).
