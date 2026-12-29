# Test evidence

Run locally on Windows, 2026-12-29.

| Command | Result |
|---|---|
| `npm run typecheck` | Passed |
| `npm run lint` | Passed |
| `npm run build` | Passed, 25 pages prerendered |
| `CI=1 npx playwright test --retries=0` | 126 passed |
| `npx playwright test -c playwright.cross.config.ts --retries=0` | 28 passed (Firefox, WebKit, Pixel 7 and iPhone 14 emulation) |
| `npm audit` | 0 vulnerabilities |

During the work, one existing PDF download test was cancelled once under load and passed on rerun.

**Required cases:** F01–F36 are covered by `tests/e2e/path.spec.ts` or the existing suites (F04 self-check and F05 saved progress are the existing tests). F18 and F19 check how the data is labelled, not that external pages are still live.

**Accessibility:** axe (WCAG 2.0 to 2.2 A and AA tags) reports no violations on the seven new pages, all sections open, light and dark. This is not a conformance claim. No screen reader or manual keyboard audit was done.

**Performance:** main script 160 → 180 KB gzipped; styles unchanged at about 14 KB. No Lighthouse run; LCP, CLS and INP were not measured.

**Security:** no new network calls, raw HTML or eval; imported files are parsed and cleaned; external links use `noopener noreferrer`. A text search of the diff found no secrets (no scanner was run).

**Not run:** physical devices, field performance, committed visual-regression baselines, automated external link checks, Firefox and WebKit in CI.
