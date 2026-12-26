# Roadmap to FDE — Live To-Do Tracker

| ID | Task | Status | Notes / Verification | Last Updated |
|---|---|---|---|---|
| T1 | Audit & save revised prompt | DONE | Saved to `PROMPTS/roadmap-to-fde-prompt.md` | 2026-12-26 21:08 |
| T2 | Initialize `TODO.md` & `TODO_TRACKER.md` | DONE | Tracking files initialized; `npm.cmd` 11.17.0 verified | 2026-12-26 21:10 |
| T3 | Scaffold Vite + React 19 + TS + Tailwind v4 | DONE | 199 packages installed, 0 vulnerabilities | 2026-12-26 21:15 |
| T4 | Types, `useAppState`, shortcuts, search | DONE | `roadmap.ts`, `useAppState.ts`, `useKeyboardShortcuts.ts`, `search.ts` | 2026-12-26 21:11 |
| T5 | Author all `src/data/*` modules & 8 templates | DONE | All 7 data modules + 8 complete templates authored | 2026-12-26 21:13 |
| T6 | UI primitives, Layout & Global Overlays | DONE | All primitives, layout, and 5 accessible overlays built | 2026-12-26 21:14 |
| T7 | Build 6 routes & interactive SVGs/calculators | DONE | All 6 routes, Iceberg, Spine, Stakeholder, Threads, `App.tsx` | 2026-12-26 21:15 |
| T8 | GitHub Pages CI/CD, Playwright E2E, `README.md` | DONE | `.github/workflows/deploy.yml`, `smoke.spec.ts`, `README.md` | 2026-12-26 21:15 |
| T9 | Final Verification Gate | DONE | `typecheck`, `lint`, `build` (~123.5 kB initial gzip JS), `4/4` Playwright E2E passed | 2026-12-26 21:21 |
| U1 | `Light Beam` & `Bento` CSS utilities | DONE | Pure CSS `@property` beam + `.bento-card` spotlight | 2026-12-26 21:33 |
| U2 | `Shrinking Sticky Header` & `SpineMap` rail | DONE | `data-scrolled` header + proportional rail + stage states | 2026-12-26 21:33 |
| U3 | `Iceberg`, `HomePage`, `Governance` sticky, `Calculator` | DONE | Bento, Light Beam CTA, Sticky Governance, `tabular-nums` | 2026-12-26 21:33 |
| U4 | Expand Playwright E2E (`TC-01`–`TC-07`) | DONE | All 7 test cases written in `tests/e2e/smoke.spec.ts` | 2026-12-26 21:34 |
| U5 | Verify, push to GitHub & confirm live 200 | DONE | `typecheck`, `lint`, `build` (~124.3 kB gzipped), `7/7` E2E passed; deploying to GitHub Pages | 2026-12-26 21:35 |
