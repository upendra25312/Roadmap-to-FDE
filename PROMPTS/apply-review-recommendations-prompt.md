# Prompt: FDE//MAP Review Fixes (Accuracy, Bugs, Usability, Reach)

## 1. Role and objective

You are a team working on **FDE//MAP** (`E:\RoadtoFDE`), a React 19 + TypeScript + Vite + Tailwind 4 site deployed to GitHub Pages at `https://upendra25312.github.io/Roadmap-to-FDE/`. Act as content fact-checker, front-end engineer, UX designer, accessibility specialist and QA engineer.

A review of the live site found the problems below. Fix all of them. The site teaches rigor, so **factual accuracy comes before visual polish**.

Work in phase order (A to E). After each phase, run the checks in section 4 and fix failures before moving on.

## 2. Rules

**Workflow**
- Work on a branch. A push to `main` deploys the live site, so do not push or merge without the owner's approval.
- Read each file before changing it. Line numbers below may have shifted.
- Reproduce each bug before fixing it, then add a test that would have caught it.

**Facts**
- Never invent a fact, figure, date, quote or URL.
- Add a source URL only after opening it and confirming it supports the claim.
- If you cannot confirm a claim, remove it or label it "unverified", and list it in your final report.

**Keep these contracts**
- `HashRouter` with `?stage=...&tab=...` deep links.
- The `fde_map_state_v1` localStorage schema. Existing saved progress must still load.
- `base: '/Roadmap-to-FDE/'` in `vite.config.ts` and the matching `baseURL` in `playwright.config.ts`.
- The current dark and light design tokens, `prefers-reduced-motion` handling and focus trapping in overlays.
- No new runtime dependencies. Initial JavaScript under 150 KB gzipped.

## 3. Work items

### Phase A: Content accuracy (highest priority)

**A1. The "OWASP 2026" list is really the 2025 list.**
- Files: `src/data/governance.ts`, `src/data/templates.ts` (template 03), `src/data/sources.ts`, and every other mention of OWASP or `LLM0x`/`LLM10` in `src/` and `tests/`.
- First verify against the official 2026 text: <https://github.com/GenAI-Security-Project/GenAI-LLM-Top10/tree/main/2026>
- Expected order (from secondary sources, so confirm it):

| Code | 2026 name | Code currently on the site |
|---|---|---|
| LLM01 | Prompt Injection | LLM01 |
| LLM02 | Sensitive Information Disclosure | LLM02 |
| LLM03 | Excessive Agency | LLM06 |
| LLM04 | Supply Chain | LLM03 |
| LLM05 | Data and Model Poisoning | LLM04 |
| LLM06 | Unbounded Consumption | LLM10 |
| LLM07 | Misinformation | LLM09 |
| LLM08 | Hidden Context Exposure (was System Prompt Leakage) | LLM07 |
| LLM09 | Vector and Embedding Weaknesses | LLM08 |
| LLM10 | Improper Output Handling | LLM05 |

- Do not only renumber. Re-read each entry and update its mitigation and Azure control where the 2026 scope changed, especially Hidden Context Exposure and Excessive Agency.
- Template 03 says it is an OWASP Top 10 checklist but lists 5 items. List all 10.
- Correct the release date in `sources.ts` to the date OWASP publishes. It currently says August 3, 2026, and other sources say August 4.

**A2. The "20-Case Acceptance & Eval Matrix" holds only 5 cases.**
- File: `src/data/templates.ts` (`tpl-02`).
- Add 15 cases, keeping CASE-01 to CASE-05. Final mix, matching the lab in `stages.ts`: 10 normal, 6 edge (messy data, ambiguity, ACL boundary), 4 escalation (adversarial, dispute, user asks for a human, low confidence).
- IDs CASE-01 to CASE-20, same fields on every case, fictional data only, no real personal data.
- Keep "production-ready" wording only if it is true. These are starter templates with placeholders, so say "copy-ready starter templates" in `TemplatesPage.tsx`.

**A3. Sources have no links.**
- Files: `src/data/sources.ts`, `src/components/interactive/SourcesModal.tsx`, `src/data/failures.ts`, `src/pages/FailuresPage.tsx`, `src/pages/MarketPage.tsx`.
- `SourceCitation.url` already exists in `src/types/roadmap.ts`. Fill it, and support several URLs per entry where one claim needs several.
- Render links with visible link styling, `target="_blank"` and `rel="noopener noreferrer"`.
- Cover: Moffatt v. Air Canada (prefer the tribunal or CanLII text), Klarna's May 2025 shift (company statement or major press), the two May 2026 deployment ventures, the India salary ranges, OWASP 2026 and MCP 2026-07-28.
- Starting points to verify: <https://techcrunch.com/2026/05/04/anthropic-and-openai-are-both-launching-joint-ventures-for-enterprise-ai-services/>, <https://blog.modelcontextprotocol.io/posts/2026-07-28/>
- Show a "last checked" date on the Market page. If the salary ranges cannot be traced to a readable source, say so next to the table.

**A4. Unsupported funding claims.**
- Files: `src/data/market.ts`, `src/data/sources.ts`.
- "~$4B over 5 years": reports found so far support "more than $4B from 19 investors" and nothing about 5 years. Remove "over 5 years" unless a source states it.
- Verify each named backer (TPG, Goldman Sachs, McKinsey and the rest) and say what the Anthropic $1.5B figure measures (capital committed or valuation), or say that reports differ.

### Phase B: Broken behaviour

**B1. Templates page is about 1,140px wide on a 375px screen.**
- File: `src/pages/TemplatesPage.tsx`, the two-column grid.
- Likely cause: the grid has no mobile column definition, so the `<pre>` content widens the implicit column. Add `grid-cols-1` and `min-w-0` to both columns. Let long filenames wrap.
- Test: no horizontal overflow at 320, 375, 768 and 1440px on **all six routes**, with each of the eight templates selected.

**B2. Search opens the wrong place.**
- Files: `src/App.tsx` (`handleSearchSelect`), `src/lib/search.ts`, target pages.
- From `/tools`, picking "Stage 3" currently gives `#/tools?stage=build`. Navigate once with pathname `/` and the query string together.
- Tool, template, case-study and OWASP results must reach the item itself: pass an item ID in the URL, then select or scroll to it, highlight it and move focus to it.

**B3. The self-check reports a bottleneck when there is none.**
- File: `src/components/interactive/DiagnosticModal.tsx`.
- All scores 5: show "No clear bottleneck" and suggest the next action.
- Tied lowest scores: name all tied stages, not just the first.
- After "Reset" or "Import" in the progress window, the self-check must show the new saved values, not old component state (found by reading the code; confirm first).

**B4. Stage drawer.**
- Files: `src/hooks/useKeyboardShortcuts.ts`, `src/App.tsx`, `src/components/interactive/StageDrawer.tsx`.
- Focus jumps to the Close button after a tab click. The focus trap effect re-runs because `onClose` changes identity. Hold `onClose` in a ref so the effect depends only on open state, and restore focus to the opener only on real close.
- Arrow keys on tabs must move focus with the selection (roving `tabIndex`), with `aria-controls` and `role="tabpanel"`.
- History: opening the drawer adds one entry. Tab and stage changes use `replace`. Back closes the drawer. Closing with the button or Escape returns to the previous entry without leaving a duplicate. A deep link opened directly must close to `#/` and stay on the site.
- Lock background scroll while any overlay is open, and restore it on close.

### Phase C: Design and usability

**C1.** "Why Projects Fail" wraps to three lines. Keep every nav label on one line at 1024, 1280 and 1440px. If they do not fit, raise the breakpoint for the menu button.

**C2.** The iceberg triangle overlaps the "WATERLINE (~10% VISIBLE)" label (`IcebergExplorer.tsx`). Shorten or move the label so nothing overlaps in either toggle state.

**C3.** Unfinished-looking details:
- `ThreadsMatrix.tsx`: replace "HEA, PRO, BUI, SHI, RUN" with full stage names that wrap cleanly.
- `SpineMap.tsx`: show "Not started", "In progress", "Done" instead of "planned", "live", "done". Keep the `data-stage-status` values, which tests use.
- Replace typed `<->` and `->` in visible text with proper arrows (↔, →) or words.

**C4.** Text size: nothing below 12px, and descriptive body text at least 14px. Re-check card layouts afterwards.

### Phase D: Honest tools

**D1. Cost calculator** (`CostCalculator.tsx`, also shown compact inside the stage drawer).
- Add inputs for one-time build cost, monthly hosting and monthly maintenance, clearly marked as editable sample values (suggested: $60,000, $1,500, $6,000).
- Show monthly net savings after fixed costs, months to pay back the build cost, and break-even monthly task volume.
- With current defaults and those samples, expect: variable cost about $0.815 per task, fully loaded about $1.32, monthly net savings about $70,275, payback under 1 month, break-even about 1,450 tasks a month.
- Draw a real break-even marker, or rename the chart to "Cost per task comparison".
- When savings are zero or negative, say payback never happens. Do not show a negative or infinite number.

**D2. Self-check.** Five self-ratings cannot diagnose a bottleneck. Replace each slider with 2 to 3 concrete yes/no questions ("Have you shipped a CI eval gate that blocked a release?") and derive the stage score from them. Call the result a "suggested focus". Keep old saved `diagnosticScores` loading without error.

### Phase E: Reach and accessibility

**E1.** Add a 1200×630 social preview image in `public/`, with `og:image` (absolute URL), `og:image:alt` and Twitter card tags in `index.html`.

**E2.** Set a unique `document.title` and meta description per route. Add `public/sitemap.xml` with the root URL only, and a canonical link. Keep `HashRouter`; note in your report that `#/` pages stay weakly indexed and that changing this is a separate decision.

**E3.** Add a "Skip to main content" link that works with `HashRouter` (move focus by script; do not change the hash).

**E4.** Fix light-theme text that is below 4.5:1 (about 3.7 to 4.4 on the Failures, Governance, Tools and Market badges and labels). Measure after theme transitions finish.

## 4. Verification

Run all of these, and report real output:

1. `npm run typecheck`
2. `npm run lint`
3. `npm run build` (check gzipped initial JS is under 150 KB)
4. `npm run test:e2e` (the deploy workflow does not run these, so run them yourself)

Add tests to `tests/e2e/smoke.spec.ts` for:
- No horizontal overflow on all six routes at 375px.
- Search from `/tools` for a stage lands on `#/?stage=...`, and a tool or OWASP result focuses that item.
- All-top self-check answers show no bottleneck.
- Focus stays on the chosen drawer tab; Back closes the drawer; background does not scroll.
- The eval matrix template parses as JSON with 20 unique case IDs in the 10/6/4 mix.
- OWASP codes LLM01 to LLM10 map to the verified 2026 names.
- Calculator outputs for the default inputs, and for a case with negative savings.
- Every source that states a fact has at least one `https` link.

Then check by eye in both themes at 375, 1024 and 1440px.

## 5. Final report

Give:
- Each item ID with status: done, partly done or not done, with the reason.
- Claims you verified, with the URL used, and claims you removed or could not verify.
- Test and build output.
- Anything you noticed but did not change.
