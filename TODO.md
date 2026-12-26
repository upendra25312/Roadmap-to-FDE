# Roadmap to FDE — Master To-Do List

- [x] **T1:** Audit and finalize prompt in `PROMPTS/roadmap-to-fde-prompt.md`
- [x] **T2:** Initialize `TODO.md` and `TODO_TRACKER.md`
- [x] **T3:** Scaffold React 19 + TypeScript + Vite + Tailwind CSS v4 project (`package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`, `public/favicon.svg`, `src/index.css`) and install dependencies
- [x] **T4:** Define strict TypeScript interfaces (`src/types/roadmap.ts`), state management (`src/hooks/useAppState.ts`), keyboard/focus helpers (`src/hooks/useKeyboardShortcuts.ts`), and fuzzy search (`src/lib/search.ts`)
- [x] **T5:** Author complete single-source-of-truth data modules (`src/data/tools.ts`, `src/data/templates.ts` with all 8 full templates, `src/data/stages.ts`, `src/data/failures.ts`, `src/data/governance.ts`, `src/data/market.ts`, `src/data/sources.ts`)
- [x] **T6:** Build core UI primitives (`src/components/ui/*`), Layout (`Header`, `Footer`, `ThemeToggle`, `StackLensToggle`, `MobileNav`), and Global Overlays (`StageDrawer`, `CommandPalette`, `DiagnosticModal`, `ProgressModal`, `SourcesModal`)
- [x] **T7:** Build interactive visualizations and all 6 routes (`HomePage`, `FailuresPage`, `GovernancePage`, `ToolsPage`, `TemplatesPage`, `MarketPage`) + `App.tsx` with `HashRouter` and `React.lazy()`
- [x] **T8:** Configure GitHub Actions CI/CD (`.github/workflows/deploy.yml`), Playwright E2E tests (`playwright.config.ts`, `tests/e2e/smoke.spec.ts`), and `README.md`
- [x] **T9:** Run full verification gate (`typecheck`, `lint`, `build`, `playwright test`) and fix any issues until 100% green

## UI/UX Editorial Upgrade (`PROMPTS/ui-ux-upgrade-prompt.md`)
- [x] **U1:** Add pure-CSS `Light Beam` CTA & `Bento` hairline spotlight utilities (`src/index.css`, `src/components/ui/Primitives.tsx`)
- [x] **U2:** Implement `Shrinking Sticky Header` (`Header.tsx`) & `Timeline: Horizontal Roadmap` rail (`SpineMap.tsx`)
- [x] **U3:** Apply `Bento` cards (`IcebergExplorer.tsx`), `Light Beam` CTA (`HomePage.tsx`), `Sticky Content Switch` (`GovernancePage.tsx`), and `tabular-nums` (`CostCalculator.tsx`)
- [x] **U4:** Add all 7 validation test cases (`TC-01`–`TC-07`) in `tests/e2e/smoke.spec.ts`
- [x] **U5:** Run `typecheck`, `lint`, `build`, `playwright test`, push to GitHub, and verify live deployment
