# V7.1 Phase 1: baseline and plan

Date: 2026-12-30. No site code was changed for this phase.

## Baseline (live site, commit 93f1f7e)

- About 2,620 visible words on `/practice/` with all sections shown and drawers closed (limit in the brief: 1,200). This count includes the assessment questions, which the brief excludes.
- Page height: 11,512px at 1440px, 20,867px at 390px. No sideways scroll, no console errors.
- 39 expandable panels. Screenshots were kept outside the repository.
- No `AGENTS.md`; `CLAUDE.md` holds the repo rules.
- Storage keys: `fde_map_state_v1`, `fde_path_state_v1`, `fde_practice_readiness_v1`.
- The working tree also holds an unpublished section 5 rebuild. Type check, lint, build, 184 main tests and 68 cross-browser tests passed on that tree (some browser tests failed once under load and passed on rerun).

## Plan

| Proposed change | Class | Files | Est. visible words |
|---|---|---|---|
| Overview hook and how the parts connect | Enhance | `src/pages/PracticePage.tsx` | 220 |
| Operating model visual (business, CoE, delivery, platform, product) | Enhance | `src/components/practice/PracticeOperatingDiagram.tsx` | 180 |
| Three-stage CoE maturity | Create | `src/pages/PracticePage.tsx`, `src/data/practice.ts` | 80 |
| Enterprise readiness assessment | Enhance the existing 8-dimension self-check (decision 2) | `src/lib/practice.ts`, `src/components/practice/PracticeReadinessAssessment.tsx`, `src/data/practice.ts` | 180 |
| Discovery-to-production bridge | Enhance | `src/pages/PracticePage.tsx` | 200 |
| Capability, governance and toolkit, multi-vendor drawer | Enhance | `src/pages/PracticePage.tsx`, `src/data/practice.ts` | 240 |
| Governance checklists, pre-sales templates, roadmap content | Reuse (link) | none | 0 |
| ROI calculator, new template library, new dependency | Exclude | none | 0 |
| Unit tests for scoring | Create, in the existing Playwright runner | `tests/e2e/practice.spec.ts` | 0 |

Total estimate: about 1,100 visible words.

## Decisions needed before Phase 2

1. **The 1,200-word cap.** It cannot be met by trimming. Recommended: keep the five tabs and section ids, and fold the ecosystems, services, RACI, economics and 90-day material into panels. Nothing is deleted. This folds tables published in recent rounds.
2. **Two readiness checks.** The page already has an 8-dimension self-check with critical gates. Recommended: replace it with the 16-question one, leaving the old saved answers untouched in the browser (they would no longer be shown).
3. **Diagrams.** The cap of two means the other flows and architecture diagrams go inside panels.
