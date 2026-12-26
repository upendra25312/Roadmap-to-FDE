# FDE//MAP — Roadmap to Forward Deployed Engineer

Interactive, open-source field guide and 5-stage engineering roadmap for closing the **"Last Mile" of enterprise AI deployment**.

- **Live Site:** `https://upendra25312.github.io/Roadmap-to-FDE/`
- **Curated by:** Upendra Kumar (Azure Cloud & AI Transformation Architect, Microsoft Certified Trainer)
  - Portfolio: [portfolio.upendrakumar.com](https://portfolio.upendrakumar.com/)
  - Mentorship: [mypivot.work/industry-mentors/Upendra-Kumar](https://mypivot.work/industry-mentors/Upendra-Kumar)

## Features
- **5-Stage Execution Spine (`HEAR -> PROTOTYPE -> BUILD -> SHIP -> RUN`)** with URL-synced Stage Drawer (`HashRouter` + `useSearchParams`).
- **Dual-Lens Stack Toggle:** Switch globally between `Vendor-Neutral` and `Azure Enterprise` architectures. The Azure lens uses Dec 2026 Microsoft naming and adds field gotchas and hands-on practice links; see `VERIFICATION_CHECKLIST.md` before publishing changes to it.
- **Below-the-Waterline Iceberg, Stakeholder Bridge & Cross-Cutting Threads Matrix.**
- **Case Study Deep Dives (`/failures`):** *Moffatt v. Air Canada* (2024 BCCRT 149) and Klarna's May 2025 human-escalation pivot + interactive quiz.
- **Zero-Trust Governance (`/governance`):** Probabilistic center + deterministic guards, `Evidence -> Policy Decision -> Controlled Action`, and OWASP GenAI LLM Top 10 (2026).
- **Dual-Lens Tool Matrix (`/tools`)** & **8 Templates (copy as text, download as PDF) + Cost-per-Task Calculator (`/templates`).**
- **100% Client-Side & Privacy-First:** Self-hosted `@fontsource-variable/*` fonts, `localStorage` progress (`fde_map_state_v1`) with JSON export/import, zero external tracking.

## Local Development

```bash
npm ci
npm run dev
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
3. `.github/workflows/deploy.yml` runs `typecheck`, `lint`, `build` and the browser tests, then deploys `./dist` to `/Roadmap-to-FDE/`.

## Attribution
See the in-app **Sources & Attribution** modal for full case study, technical standard, market data caveat, and conceptual inspiration credits.
