# Prompt: FDE//MAP UI/UX Editorial Upgrade (SuperDesign Patterns)

## 1. Objective & Context
Upgrade the live **Roadmap to FDE (`FDE//MAP`)** web application (`E:\RoadtoFDE`) by integrating five high-signal, low-bloat UI/UX patterns inspired by the SuperDesign library—while strictly preserving the **Obsidian Engineering Editorial** design system, accessibility guarantees, and lean bundle budget.

Target patterns to implement:
1. **`Timeline: Horizontal Roadmap` Rail (`src/components/interactive/SpineMap.tsx`)**
   - Connect the 5 stage nodes (`01 HEAR` -> `05 RUN`) with a continuous horizontal progress rail on desktop (`>= 768px`) and a left-rail vertical timeline on mobile (`< 768px`).
   - Fill the rail proportionally to real user checkpoint progress (`completedProofIds.length + completedLabIds.length` out of `30`) and visually distinguish stage states: `done` (`6/6`), `in-progress` (`1–5/6`), and `planned` (`0/6`).
2. **`Bento` Dark Obsidian Hairline Spotlight Cards (`src/index.css`, `src/components/ui/Primitives.tsx`, `src/components/interactive/IcebergExplorer.tsx`, `src/pages/HomePage.tsx`)**
   - Add a lightweight CSS/pointer-tracked radial spotlight utility (`.bento-card` using `--mouse-x` / `--mouse-y` CSS custom properties) that illuminates hairline borders and subtle surface depth on hover.
   - Apply to the Iceberg 8 Production Layers and Home/Failure Bento grids. **Do NOT add particle stars or 3D spring wobble.**
3. **`Shrinking Sticky Header` (`src/components/layout/Header.tsx`)**
   - On `window.scrollY > 24`, smoothly compact header vertical padding (`py-3` -> `py-2`) and increase backdrop glass opacity (`backdrop-blur-md`) while keeping all controls (`Stack Lens`, `Ctrl+K`, `Progress`, `Theme`) aligned and accessible.
4. **`Light Beam` Primary CTA (`src/index.css`, `src/pages/HomePage.tsx`)**
   - Use pure CSS `@property --beam-angle` and a subtle conic-gradient border beam exclusively on the primary Hero CTA (`Take 60-Second Self-Check`) using `--accent` (`#C8EE4A` in Dark Mode, `#4F6B00` in Light Mode).
5. **`Sticky Content Switch` + `Tabular Counter` (`src/pages/GovernancePage.tsx`, `src/components/interactive/CostCalculator.tsx`)**
   - On `/governance`, make the interactive **Probabilistic Core + 4 Deterministic Guards** canvas sticky on desktop (`lg:sticky lg:top-20`) alongside the scrollable **Control Details + Regulated Flow + OWASP 2026** column.
   - Enforce `font-variant-numeric: tabular-nums` on all live metrics in `CostCalculator.tsx` and the header progress pill (`x / 30`).

---

## 2. Strict Guardrails (Non-Negotiable)

### Performance & Bundle Guardrails
- **Zero new heavy animation libraries:** Do NOT install `gsap`, `framer-motion`, `motion`, or any external CSS-in-JS runtime. Implement all spotlight, beam, rail, and header transitions with pure CSS + lightweight React state/refs.
- **Initial JS Budget:** Keep initial gzipped JS payload under `150 KB` (well below the `250 KB` ceiling).
- **No `Card Swap` on core navigation:** Never replace the `SpineMap` with an auto-cycling 3D card stack.

### Accessibility & Motion Guardrails (WCAG 2.2 AA)
- **`prefers-reduced-motion: reduce`:** All `@property` beam rotations, rail fill transitions, and hover spotlights MUST halt or degrade to static states under `@media (prefers-reduced-motion: reduce)`.
- **Dual-Theme Contrast:** Every new border, spotlight, badge, and text state MUST pass >= 4.5:1 contrast in **both** `[data-theme="dark"]` (`#0F120F` / `#181C17` / `#C8EE4A`) and `[data-theme="light"]` (`#F7F8F5` / `#FFFFFF` / `#4F6B00` with `#FFFFFF` text-on-accent).
- **Keyboard & Focus Integrity:** Every interactive card, stage node, and button MUST remain keyboard-focusable with a visible `:focus-visible` ring (`2px solid var(--accent)`). Do not trap pointer events with pseudo-elements (`pointer-events: none` on all decorative overlays).
- **Mobile Responsiveness (`375px`):** Zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`) at `375×812` and `1440×900`.

### Architecture & State Guardrails
- Preserve all existing contracts: `HashRouter` + `useSearchParams()` (`?stage=...&tab=...`), `fde_map_state_v1` `localStorage` schema, single-active-overlay focus trap rule, and zero `TODO`/placeholder stubs.
- Keep `vite.config.ts` subpath `base: '/Roadmap-to-FDE/'` and `playwright.config.ts` `baseURL: 'http://127.0.0.1:4173/Roadmap-to-FDE/'` intact.

---

## 3. Testing & Validation Test Cases

All automated checks and Playwright E2E test cases below MUST pass after the final edit:

### Gate 1: Static & Build Verification
1. `npm.cmd run typecheck` (`tsc -b --noEmit`) -> exits `0` with zero TypeScript errors.
2. `npm.cmd run lint` (`eslint .`) -> exits `0` with zero ESLint warnings/errors.
3. `npm.cmd run build` -> exits `0`; initial gzipped JS chunks remain `< 150 KB`.

### Gate 2: Playwright E2E Validation Suite (`tests/e2e/smoke.spec.ts`)
1. **TC-01 — Hero, Theme, Stack Lens & All 6 Routes:**
   - Default load sets `html[data-theme="dark"]`.
   - Theme toggles `dark -> light -> dark` cleanly.
   - Stack Lens toggles `Vendor-Neutral <-> Azure Enterprise` with `aria-pressed="true"`.
   - Primary CTA (`Take 60-Second Self-Check`) is visible, clickable, and unobstructed by decorative beam pseudo-elements.
   - All 6 routes (`/`, `/failures`, `/governance`, `/tools`, `/templates`, `/market`) render their `<h1>` without console/page errors.
2. **TC-02 — `Timeline: Horizontal Roadmap` Rail & Stage State Progression:**
   - Initially all 5 stages show `0/6` (`planned` state) and progress pill reads `0 / 30`.
   - Opening `#/?stage=build&tab=proof` and checking 1 Proof-of-Work item updates Stage 03 to `1/6` (`in-progress` state) and progress pill to `1 / 30`.
   - Checking all 3 Proof-of-Work + 3 Starter Labs for Stage 01 transitions Stage 01 to `6/6` (`done` state) and advances the roadmap rail fill attribute/width.
3. **TC-03 — `Shrinking Sticky Header` on Scroll:**
   - At `scrollY = 0`, header does not have the compact `data-scrolled="true"` state.
   - After scrolling down (`window.scrollTo(0, 300)`), header transitions to `data-scrolled="true"` and remains visible at `top: 0`.
4. **TC-04 — Mobile (`375×812`) Responsive & Vertical Timeline:**
   - At `375×812` viewport on `/` and `/governance`, `scrollWidth <= innerWidth` (no horizontal overflow).
   - `SpineMap` renders cleanly in vertical layout without overlapping nodes.
5. **TC-05 — `/governance` Sticky Content Switch:**
   - Clicking each of the 4 Deterministic Guards (`Permissions`, `Routing`, `Validation`, `Human Hand-Off`) updates the active controls panel in both `Vendor-Neutral` and `Azure Enterprise` lenses.
6. **TC-06 — `prefers-reduced-motion: reduce` Compliance:**
   - Emulating `reducedMotion: 'reduce'` loads `/` cleanly with no animation errors and all interactive controls functional.
7. **TC-07 — Modals, Command Palette & Templates/Calculator Regression:**
   - `CommandPalette` (`OWASP` query -> `LLM01`), `DiagnosticModal` (save & bottleneck link), `ProgressModal` (`x / 30` + JSON export), and `/templates` (`02-twenty-case-eval-matrix.json` + `CostCalculator` live recalculation) all pass.

---

## 4. Tracking & Deployment
- Update `TODO.md` and `TODO_TRACKER.md` at each milestone.
- Once all gates pass, commit and push to `main` on `upendra25312/Roadmap-to-FDE`, watch `.github/workflows/deploy.yml` succeed, and verify `https://upendra25312.github.io/Roadmap-to-FDE/` returns HTTP `200`.
