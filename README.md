# Roadmap to FDE

An open-source, practical guide to delivering enterprise AI systems as a Forward Deployed Engineer.

- **Live Site:** `https://fde.upendrakumar.com/`
- **Written by:** Upendra Kumar (Azure Cloud & AI Transformation Architect, Microsoft Certified Trainer)
  - Portfolio: [portfolio.upendrakumar.com](https://portfolio.upendrakumar.com/)
  - Mentorship: [mypivot.work/industry-mentors/Upendra-Kumar](https://mypivot.work/industry-mentors/Upendra-Kumar)

## What is here
- **Five stages**, each with a first task, decision visual, synthetic artifact, blank starter and quality criteria: Discover, Prototype, Build, Launch, Operate (`/roadmap/<stage>/`).
- **Worked example** (`/example/`): an illustrative support assistant with synthetic data. Its thin slice is real code in `src/example/thinSlice.ts`, tested in `tests/e2e/example.spec.ts`.
- **Resources:** 8 engineering templates (copy or PDF), an optional 8-artifact Pre-sales Toolkit (`/resources/presales/`), tools by capability, governance and safety, deployment lessons, a cost-per-task calculator, career context.
- **FDE practice playbook** (`/practice/`), for technology leaders: operating model, vendor ecosystems, service portfolio, delivery governance, a practice economics calculator, a readiness assessment saved in the browser, a 90-day roadmap and a claim-to-source evidence register.
- **Examples: General / Azure** on the pages where it matters; `?examples=azure` in a link keeps the view. See `VERIFICATION_CHECKLIST.md` before changing Azure content.
- **Checklist** saved in the browser, with backup and restore. No backend, accounts or tracking.
- **Known sample limit:** the control demo uses simulated identity and keyword matching. Its case set includes a sensitive paraphrase it misses; this blocks the illustrative release gate. No model answer quality or production authentication is demonstrated.

## How pages are built
`npm run build` builds the app, then prerenders every page listed in `src/routes/meta.ts` to static HTML and writes `sitemap.xml` and `404.html`. Add a page there and in `src/App.tsx`. Old `#/…` bookmarks are redirected by `src/routes/legacy.ts`.

Stage ids (`hear`, `prototype`, `build`, `ship`, `run`) and checkpoint ids are stored in visitors' browsers. Change labels, not ids.

## Source check
`npm run check:sources` (also the first step of `npm run build`) fails when a tool, credential, job posting or AWS, Google Cloud or open-source service has no https source link, or a check date in `src/data/verification.ts` is missing or in the future. It does not open the links.

## Code exercises
The “Find the defect” exercises on `/path/interviews/` run the reader’s JavaScript in a Web Worker with network APIs removed and a three-second limit.

## Local Development

```bash
npm ci
npm run dev
```

To preview the built site, including the static pages:

```bash
npm run build
npm run preview   # http://localhost:4173/
```

## Verification & E2E Tests

```bash
npm run typecheck
npm run lint
npm run build
npx playwright install chromium
npm run test:e2e
```

## GitHub Pages Deployment
1. Push to `main` branch.
2. In repository **Settings -> Pages**, set **Source** to **GitHub Actions**.
3. `.github/workflows/deploy.yml` runs `typecheck`, `lint`, `build` and the browser tests, then deploys `./dist` to the root of `fde.upendrakumar.com` (custom domain set in the repository Pages settings).

## Attribution
See the **About** page for full case study, technical standard, and market data caveat.
