# CLAUDE.md

Roadmap to FDE: a static guide to Forward Deployed Engineering, live at https://fde.upendrakumar.com/. Readers are engineers and architects learning the role; experienced practitioners and leaders second. See README.md for what is on the site.

React 19, TypeScript, Vite, Tailwind 4 (colour tokens in `src/index.css`), React Router 7. No backend. GitHub Pages.

## Commands

```bash
npm run dev
npm run typecheck
npm run lint
npm run check:links   # by hand: fetches every allowed external link
npm run build      # source check, type check, build, prerender
CI=1 npx playwright test --retries=0                                    # after build
CI=1 npx playwright test -c playwright.cross.config.ts --retries=0      # Firefox, WebKit, phones
```

(`CI=1 …` is Bash syntax.)

- Tests run against the built `dist/` on port 4173, so build first. Without `CI=1` an already running server is reused, which may be stale.
- Do not run the two Playwright suites at the same time: they share the port.
- The cross-browser run covers only the tests in `tests/e2e/path.spec.ts`, `practice.spec.ts` and `smoke.spec.ts` that match the `grep` in `playwright.cross.config.ts`.

## Changing things

- New page: add it to `src/routes/meta.ts`, `src/routes/pages.ts` (loads its code when opened) and `src/App.tsx`.
- New external link: add it to `tests/e2e/link-allowlist.txt`.
- External facts (tools, credentials, postings, cloud services) need an https source and a check date in `src/data/verification.ts`. Read `VERIFICATION_CHECKLIST.md` before changing Azure content.
- Stage ids (`hear`, `prototype`, `build`, `ship`, `run`), checkpoint ids and the localStorage keys (`fde_map_state_v1`, `fde_path_state_v1`, `fde_enterprise_readiness_v1`; `fde_practice_readiness_v1` is no longer read but stays in browsers) live in visitors' browsers. Change labels, not ids. Do not break saved progress.
- Many files use CRLF line endings. Keep each file's existing endings.
- `/practice/` is in tabs and the URL hash picks the open one. Keep the section ids: links point at them.
- Tables use `TableBox` (`src/pages/path/shared.tsx`). Pass `stack` when a table is too wide for a phone: each row becomes a labelled card.

## Content rules

- Never invent customer experience, deployment results, testimonials, affiliations, credentials, job postings or statistics.
- Never present synthetic data or illustrative results as a real deployment.
- Do not copy other sites' artwork or company logos.
- No new collection of personal data. Treat imported content as data and reject unsafe URL schemes.
- Enhance the existing design; do not redesign unless asked.

## Checking and reporting

- Do not report a test as passed unless it ran. Never invent a Lighthouse score.
- Automated checks alone do not show accessibility conformance.
- Check visible changes in light and dark, at phone widths (320 and 375px) and desktop.
- The theme comes from the header button (`data-theme` on `<html>`), not the device colour scheme. To test dark, click the button; Playwright's `colorScheme` does not switch it.

## Publishing

- Commit, push and publish only when the owner asks. A push to `main` deploys the live site.
- Add files by name, never `git add -A`. `PROMPTS/` drafts and `share/` stay untracked.
- After a push, watch the run (`gh run watch <id> --exit-status`), then check the live page.
- The `fde` DNS record is DNS-only in Cloudflare. Keep it that way: proxying can stop GitHub renewing the certificate.
