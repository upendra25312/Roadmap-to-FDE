# V7.1 audit report: `/practice/`

Date: 2026-12-30. Built and tested locally. **Not committed, pushed or published.**

## Result

No open Critical or High finding. Release is the owner's decision. The automated checks below do not show accessibility conformance.

## Word count and visuals

| | Before (live, commit 93f1f7e) | After |
|---|---|---|
| Visible words, all sections shown, panels closed | about 2,620 (with the old self-check) | 891 without the 16 assessment statements and answer lists; 1,335 with them |
| Main visuals | many | operating model and three-stage maturity (other diagrams are inside panels) |

## Files changed

- `src/pages/PracticePage.tsx`: five sections, folded detail, toolkit links, links to folded subsections open them.
- `src/data/practice.ts`: assessment questions, maturity stages, delivery bridge, capability, vendor learning, standards, one evidence claim.
- `src/lib/practice.ts`: assessment scoring.
- `src/components/practice/PracticeReadinessAssessment.tsx`, `PracticeOperatingDiagram.tsx`: rewritten.
- `tests/e2e/practice.spec.ts`, `tests/e2e/link-allowlist.txt`, `CLAUDE.md`.
- `docs/verification/`: claim register, Phase 1 notes, this report, two screenshots.

## Test and browser matrix

| Check | Result |
|---|---|
| Type check, lint, build (27 pages) | passed |
| Main Playwright suite (Chromium) | 185 of 185 passed |
| Cross-browser suite (Firefox, WebKit, emulated Pixel 7 and iPhone 14) | 72 of 72 passed |
| Chromium, Firefox, WebKit at 320×568, 390×844, 768×1024, 1366×768, 1440×900, 1920×1080, each tab with panels open | no page sideways scroll, no console errors, no diagram text under 12px |
| Assessment journey, three engines | incomplete gate, critical cap over a 100% score, two-critical cap, reload, reset; the individual assessment's saved data did not change |
| Panels, three engines | all 49 open and close |
| Keyboard only, three engines, 1366px | reached the tabs, moved by arrow key, answered all 16 and reset; focus was visible |
| Internal links and anchors, Chromium | 34 checked, none broken |
| axe, Chromium: 1440 and 390 light and dark, 320 light | no violations |

The one-off matrix script flagged the maturity and proof cards as "clipped" above 768px. The cause is the decorative arrow drawn between cards. It is not a fault. Its first keyboard run failed because it pressed keys with no pause; the paced rerun passed.

Screenshots: `screenshots/after-1440.png`, `screenshots/after-390.png`.

## Five-lens audit (simulated review, not real reviewers)

| Lens | Finding | Severity | Outcome |
|---|---|---|---|
| UX and brevity | Links and search results for vendor programmes, architecture, talent, services and economics landed on a closed panel. | High | Fixed, with a test |
| Executive credibility | Section 5 promised a toolkit but its links were two panels deep. | High | Fixed: three visible links |
| QA and factual | `CLAUDE.md` did not list the new storage key. | Medium | Fixed |
| UX and brevity | Reset clears 16 answers with no confirmation. | Medium | Deferred |
| UX and brevity | The result sits below all 16 statements, so it is out of view while answering. | Medium | Deferred |
| UX and brevity | "Insufficient data" shows on all 8 areas before any answer. The brief asks for that wording. | Low | Deferred |
| Architecture and delivery | The delivery bridge starts at Discover and does not say how sold scope becomes delivery commitments. The toolkit covers scope and handover. | Low | Deferred to the pre-sales brief |
| Security, Responsible AI, FinOps | No new finding. Answers stay in the browser; FinOps appears as cost limits and cost monitoring. | none | none |

## Where the build differs from the brief

- An unanswered critical statement also caps the band. Without this, skipping all six could give "Sustain and improve".
- The opening line says enterprise AI "often" stalls, not "most".
- The older 8-area self-check is replaced. Its saved answers stay in the browser but are no longer shown.

## Manual Verification Required

- NIST AI RMF page (linked from the site): an automated reader reported it now covers a draft "Super Intelligence RMF 2.0". Check by hand.
- NVIDIA learning wording: read through a summary only.
- AB-730 and AB-731: English versions update on 11 January 2027.
- Omitted from the new text as unverified: NIST Generative AI Profile, FinOps Framework, ISO/IEC 42001, TOGAF capability mapping.

## Not checked

A real phone, a screen reader, the dark theme in Firefox and WebKit, Lighthouse, and external links (`npm run check:links` not run).
