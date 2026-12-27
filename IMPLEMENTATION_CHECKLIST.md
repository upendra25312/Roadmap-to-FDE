# Learning-journey implementation checklist

Branch: `feat/fde-learning-journey`. The two pre-existing untracked files in `PROMPTS/` were left alone. Publishing is handled by the repository's GitHub Pages workflow when changes reach `main`.

## Baseline and compatibility

- [x] Inspected routes, metadata, stage data, example, resources, calculator, storage, tests and GitHub Pages configuration.
- [x] Baseline typecheck and lint passed; 68 existing browser tests passed before changes.
- [x] Preserved stage and checkpoint IDs, the 30-checkpoint total, legacy routes, Azure query links, backup format, theme and existing templates.
- [x] Added the toolkit to the router, prerender list, sitemap and search index.

## Learning and evidence

- [x] Made the first view of every stage state its outcome, relevance, main decision and first task.
- [x] Added a stage visual, completed synthetic example, blank starter and quality criteria from shared teaching data.
- [x] Added a URL-aware roadmap explorer, solution-choice exercise, architecture explorer and simulated control demo.
- [x] Added eight optional pre-sales artifacts without adding checklist requirements.
- [x] Corrected the worked example's control decision, evidence status and operating metric labels.
- [x] Hardened sample review dates and exposed a known sensitive-routing failure as release blocking.
- [x] Added scenario assumptions and invalid-input handling to the calculator; labelled capacity and payback as theoretical.

## Verification and open limits

- [x] Checked Azure Search permission wording against current Microsoft documentation and recorded the scope in `VERIFICATION_CHECKLIST.md`.
- [x] Tested Back reading-position restoration, blocked storage feedback, deep links, prerendered core content and new interactions.
- [x] Inspected desktop, mobile and print captures for overflow and readability.
- [ ] The sample does not authenticate users, retrieve real data, call a model or evaluate generated answers. Its sensitive-topic regex misses a case.
- [ ] Azure release claims already listed in `VERIFICATION_CHECKLIST.md` still need their separate source checks before any delivery commitment.
- [ ] No formal accessibility audit or before/after performance measurement was run.
