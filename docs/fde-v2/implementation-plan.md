# FDE readiness platform V2: implementation plan

Recorded 2026-12-29. Branch `feat/fde-v2`. Written alongside the build, not approved before it.

## Before
React 19, TypeScript, Vite, Tailwind, React Router; 18 prerendered pages; no backend. Progress in `localStorage` key `fde_map_state_v1`. Playwright tests run in CI, which deploys `main` to GitHub Pages. No `AGENTS.md`. Baseline: 94 tests passed; no sideways scroll at 390 or 1440 px; main script 160 KB gzipped.

## After
| Area | Change |
|---|---|
| Pages | Seven under `/path/`: overview, assess and plan, roles, projects, certifications, job postings, interview practice |
| Data | `src/data/path/model.ts` (competencies, pathways, roles), `evidence.ts` (projects, interviews, credentials, jobs) |
| Rules | `src/lib/path.ts` (assessment and storage cleaning, no scores or percentages) |
| Storage | New key `fde_path_state_v1`. The existing key and its schema are unchanged |
| Reused | Page header, Flow, search, cards, buttons, icons and colour tokens |
| Navigation | One menu item, "Your path". No assessment is required to read anything |
| Dependency | `@axe-core/playwright` (tests only) |

## Data model and migration
`{ version: 1, role, pathway, hours, ecosystem, ratings, evidence, done }`. A missing rating means "not assessed". There is no earlier version of this key, so there is nothing to migrate; `sanitize()` drops unknown or out-of-range values and gives the same result when run twice. Unreadable data is copied to `fde_path_state_v1_unreadable`. Rollback: revert the branch; the new key is ignored by the old site.

## Risks
- Content grows sharply. It is kept under "Your path" and collapsed by default.
- Credential and job facts age. Each shows a check date; review them before each release.
- The main script grew by about 20 KB gzipped, loaded on every page.

## Test strategy and done
Rules tested directly; journeys in Chromium; smoke tests in Firefox, WebKit and two emulated phones; axe in both themes; widths 360 to 1920 px. Done means the gates in `release-readiness.md`.
