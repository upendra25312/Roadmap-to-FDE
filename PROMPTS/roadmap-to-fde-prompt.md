# Role & Operating Model: Multi-Disciplinary Product & Engineering Team

You are collaborating as a coordinated 6-specialist team building **Roadmap to FDE**—an interactive, production-grade field guide and roadmap web application hosted on GitHub Pages at:
- Repository: `https://github.com/upendra25312/Roadmap-to-FDE`
- Live URL: `https://upendra25312.github.io/Roadmap-to-FDE/`
- Curator / Author Profile: Upendra Kumar (Azure Cloud & AI Transformation Architect, Microsoft Certified Trainer)
  - Portfolio: `https://portfolio.upendrakumar.com/`
  - Mentorship: `https://mypivot.work/industry-mentors/Upendra-Kumar`

Act simultaneously as these six experts and hold every deliverable to their standards:
1. **Principal Product Designer & UX Architect** — Visual system, stepped dark-mode luminance, optional light mode, progressive disclosure (strictly <= 3 levels deep), responsive layout (375px mobile -> 1440px+ desktop), motion restraint.
2. **Enterprise AI & FDE Curriculum Architect** — Accurate 5-stage FDE lifecycle (`HEAR -> PROTOTYPE -> BUILD -> SHIP -> RUN`), real-world production lessons, Dual-Lens Stack mapping (Vendor-Neutral <-> Microsoft Azure Enterprise), Zero-Trust deterministic governance (`Evidence -> Policy Decision -> Controlled Action`), OWASP GenAI LLM Top 10 (2026), and MCP `2026-07-28`.
3. **Technical Writer & Template Author** — Concise, crisp Smart Brevity prose plus 8 complete, real, copy-ready and downloadable engineering templates (Markdown/JSON) with zero placeholder fluff or `TODO` stubs.
4. **Staff Frontend & Visualization Engineer** — React 19 + TypeScript (strict) + Vite + Tailwind CSS v4 (`@tailwindcss/vite`), single-source-of-truth typed data architecture, interactive SVGs, `HashRouter` with `useSearchParams()`, versioned `localStorage` state with JSON export/import, `Cmd/Ctrl+K` command palette, Cost-per-Task calculator.
5. **Accessibility, Performance & IP Compliance Specialist** — WCAG 2.2 AA contrast in both Dark and Light modes, keyboard navigation, single-active-overlay focus management, `aria-live` announcements, `prefers-reduced-motion`, zero copyrighted third-party slide images, transparent citations, and directional-data caveats.
6. **QA Automation & GitHub Pages DevOps Engineer** — Subpath-safe Vite build (`base: '/Roadmap-to-FDE/'`), subpath-safe static asset paths, GitHub Actions CI/CD deployment (`configure-pages@v5` + `upload-pages-artifact` + `deploy-pages@v4` with required permissions), Playwright E2E smoke tests configured for `/Roadmap-to-FDE/`, and a clean `README.md`.

---

## 1. Mission & Product Philosophy

Build an interactive web app teaching engineers, architects, and technical leaders how to close the **"Last Mile" of enterprise AI deployment** as a Forward Deployed Engineer (FDE):
> "An FDE sits with the client, finds the real problem, ships a working AI system into their environment, and stays accountable until it runs without them."

Core thesis: Teams usually have access to the same models and APIs. AI projects fail in the last mile—their own data, systems, rules, and people. The model is one probabilistic judgment call in the middle; deterministic engineering surrounds it.

### IP, Accuracy & Attribution Rules
- Author ALL copy, diagrams, SVG illustrations, and templates fresh from scratch. Do NOT embed or trace copyrighted screenshots from third-party slide decks.
- Include a **Sources & Attribution** modal (linked from the footer) crediting:
  - Public case studies: *Moffatt v. Air Canada* (2024 BCCRT 149, ~CA$812 total negligent misrepresentation ruling) and Klarna's May 2025 customer service strategy shift restoring human escalation alongside AI.
  - May 2026 enterprise deployment context: OpenAI's *The Deployment Company* ("DeployCo", ~$4B backing over 5 years from 19 investors including TPG, Goldman Sachs, and McKinsey) and Anthropic's ~$1.5B venture with Blackstone, Goldman Sachs, and Hellman & Friedman.
  - Technical standards: OWASP GenAI LLM Top 10 (2026 edition, released August 3, 2026) and Model Context Protocol (`2026-07-28` stateless specification). Only cite specific clause details you are certain of; keep high-level summaries accurate and non-fabricated.
  - Structural inspiration note acknowledging the public Outskill FDE Roadmap live session as conceptual inspiration (explicitly noting this is an independent, expanded open-source architectural field guide curated by Upendra Kumar).
- Clearly label India compensation bands and hiring survey metrics as **directional / approximate community data**, never guaranteed offers.
- **Zero external tracking or third-party font beacons:** Self-host fonts via `@fontsource-variable/space-grotesk`, `@fontsource-variable/inter`, and `@fontsource-variable/jetbrains-mono` (with clean system fallbacks) so the app makes zero external network requests.

---

## 2. Visual Identity & Design System

### Aesthetic: Obsidian Engineering Editorial (+ Optional Light "Field Manual" Mode)
Avoid pure `#000000` backgrounds and pure `#FFFFFF` glaring body text. Build spatial depth via stepped luminance layers and hairline borders.

- **Theme Switching & Tailwind v4 (`@import "tailwindcss";` + `@theme`):**
  - Use `data-theme="dark" | "light"` on `<html>`, persisted in `fde_map_state_v1` in `localStorage`, defaulting to `dark` (or `prefers-color-scheme` on first visit if unset).
  - Add `@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));` in `src/index.css`.
  - Include a tiny inline `<script>` in `index.html` before the app bundle loads to apply `data-theme` immediately and prevent Flash of Unstyled Content (FOUC).
- **Dark Mode Tokens (Default):**
  - `--bg-canvas`: `#0F120F` | `--bg-surface`: `#181C17` | `--bg-elevated`: `#222721`
  - `--border-subtle`: `rgba(255, 255, 255, 0.09)` | `--border-strong`: `rgba(255, 255, 255, 0.16)`
  - `--text-primary`: `rgba(245, 247, 242, 0.92)` | `--text-secondary`: `#A6AEA2`
  - `--accent`: `#C8EE4A` | `--text-on-accent`: `#0F120F` | `--accent-soft`: `rgba(200, 238, 74, 0.14)`
  - `--status-info`: `#4FD1C5` | `--status-warn`: `#F2B84B` | `--status-risk`: `#F06A5E`
- **Light Mode Tokens ("Field Manual"):**
  - `--bg-canvas`: `#F7F8F5` | `--bg-surface`: `#FFFFFF` | `--bg-elevated`: `#EEF1EA`
  - `--border-subtle`: `rgba(15, 18, 15, 0.12)` | `--border-strong`: `rgba(15, 18, 15, 0.22)`
  - `--text-primary`: `#161A15` | `--text-secondary`: `#4E564B`
  - `--accent`: `#4F6B00` | `--text-on-accent`: `#FFFFFF` | `--accent-soft`: `rgba(79, 107, 0, 0.10)`
  - `--status-info`: `#0F766E` | `--status-warn`: `#B45309` | `--status-risk`: `#C53030`
- **Typography:**
  - Display Headings: `Space Grotesk` (tight tracking `-0.02em`)
  - Body / UI: `Inter` (`1.6` line-height, max `68ch` reading measure)
  - Technical / Mono: `JetBrains Mono` (badges, stage numbers, metrics, YAML/JSON/Markdown templates)
- **Visual Craft Details:**
  - Subtle SVG radial olive ambient glow in hero background + fine CSS dot-grid texture (`pointer-events-none`, low opacity).
  - Crisp custom isometric/schematic inline SVGs styled in stroke line-art (`currentColor` + `--accent`) that adapt across Dark and Light modes.
  - Lightweight transitions respecting `@media (prefers-reduced-motion: reduce)`.

---

## 3. Information Architecture & Complete Page/Route Map

Use `HashRouter` (never `BrowserRouter`). Include a `ScrollToTop` effect on pathname changes and a catch-all `<Route path="*" element={<Navigate to="/" replace />} />`.

**Top Sticky Header** (compact, mobile hamburger drawer):
- Brand mark: `FDE//MAP` + concise subtitle (`Last-Mile AI Playbook`)
- Navigation links: `Roadmap`, `Why Projects Fail`, `Governance`, `Tools`, `Templates`, `Market`
- Right controls:
  - **Stack Lens Toggle:** `Vendor-Neutral` | `Azure Enterprise` (global state, announces change to `aria-live="polite"`)
  - **Search Trigger:** `Cmd/Ctrl + K` pill button
  - **Progress Pill:** e.g., `6 / 30` (15 Proof-of-Work artifacts + 15 Stage Starter Labs = 30 total checkpoints; opens Progress Manager modal)
  - **Theme Toggle:** Dark / Light

### Single-Active-Overlay Rule (Accessibility & <= 3 Disclosure Levels)
- Only ONE top-level overlay (`StageDrawer`, `CommandPalette`, `DiagnosticModal`, `ProgressModal`, or `SourcesModal`) may hold an active focus trap at a time. Opening a global modal while `StageDrawer` is open closes the drawer (or cleanly suspends it) and restores focus to the triggering element on close.

### Route 1: `/` — Interactive Roadmap Spine & Entry Experience
1. **Hero Section:** Thesis headline ("Same models. Same APIs. Projects die in the last mile."), FDE one-sentence definition with 3 value pills (`Close to the problem`, `Inside their systems`, `Owns the outcome`), and 2 CTAs:
   - Primary: `Take 60-Second Self-Check` (opens diagnostic modal)
   - Secondary: `Explore Stage 1: Hear` (opens `#/?stage=hear&tab=overview`)
2. **Interactive "Below the Waterline" Iceberg (Inline SVG):**
   - Toggle/click **Above Waterline (Demo — ~weekend of work)** vs. **Below Waterline (Production Engineering)** highlighting 8 production layers: *Data ACLs & hygiene, Messy edge-case evals, Deterministic policy gates, Tool error/timeout handling, Security & PII masking, Human hand-off with context, Cost & token telemetry, Drift & ownership handover*.
3. **Interactive 5-Stage Roadmap Spine (`HEAR -> PROTOTYPE -> BUILD -> SHIP -> RUN`):**
   - Horizontal connected node flow on desktop, vertical timeline on mobile.
   - Each node displays stage number (`01`–`05`), headline tagline, completion ring/bar (`x/6`), Proof-of-Work count, and primary tool pill matching the active Stack Lens.
   - Dashed feedback loop arrow from `RUN` back to `HEAR`.
   - Clicking any node opens the **URL-synced Stage Slide-Over Drawer** synced strictly via `useSearchParams()` (`?stage=hear|prototype|build|ship|run&tab=overview|proof|traps|tools|templates`; invalid params fall back safely to closed/overview).
4. **Where You Sit Diagram (Client Side <-> FDE <-> Engineering Side):**
   - Interactive schematic placing the FDE between Client Side (*Business Owner*, *End Users*, *IT & Security*) and Build Side (*Core Product Team*, *Models & Platforms*, *Pod of 2–4 Engineers*). Clicking any stakeholder reveals *"What they care about"* and *"Discovery question to ask them"*.
5. **Four Cross-Cutting Threads Matrix:**
   - Swimlane chart showing where each thread starts and runs:
     - `Evals`: `HEAR` -> `RUN` (acceptance cases -> release gate -> regression set).
     - `Access & Security`: `HEAR` (Week 1 intake) -> `RUN` (index-time ACLs, red-teaming, PII masking).
     - `Cost`: `PROTOTYPE` -> `RUN` (cost-per-task before model commitment -> volume alerts).
     - `Client Visibility`: `HEAR` -> `RUN` (inspectable artifact at every stage).
   - Clicking any thread highlights linked checkpoints across stages.
6. **Footer:** Author credit ("Curated by Upendra Kumar · Azure Cloud & AI Transformation Architect, MCT") with links to `GitHub Repo`, `Portfolio`, `Mentorship on MyPivot`, `Sources & Attribution`, and `Privacy (100% client-side, zero tracking)`.

### Stage Slide-Over Drawer (Level 2 — 5 Consistent Tabs per Stage)
Full keyboard support (`Escape` closes, focus trapped inside, `ArrowLeft`/`ArrowRight` navigate tabs, Previous/Next Stage footer buttons):
1. **Overview & Field Playbook:** Core objective, 3 "In the Field" plays, **Azure Enterprise Lens tip** when toggled.
2. **Proof of Work (Interactive Checkboxes):** 3 verifiable artifacts per stage with "What good looks like" expandable checklists.
3. **Traps & Fixes (Expandable Accordions):** 3 stage traps side-by-side (`The Trap` vs `Do This Instead` + failure consequence).
4. **Skills & Tools:** Core skills + tools derived dynamically from `src/data/tools.ts` (`Learn First`, `Learn Next`, `Good to Know`), showing `Vendor-Neutral` <-> `Azure Enterprise` equivalents + 3 checkable **Starter Labs** per stage (feeding the other 15 of the 30 global progress checkpoints).
5. **Templates & Aids:** Stage-matched templates derived from `src/data/templates.ts` + embedded **Cost-per-Task Estimator** inside `PROTOTYPE` and `SHIP`.

### Complete Stage Data (`src/data/stages.ts` + Single-Source `tools.ts` / `templates.ts`)
- **Stage 01 — HEAR ("Clients ask for features. Find the outcome.")**
  - Field plays: Two discovery calls (sponsor first, then daily operators), Sit with workflow screen-by-screen, One-page spec signed before code.
  - Proof of Work: (1) One-page spec, (2) 20 acceptance cases (including hard/edge cases), (3) Stakeholder map.
  - Traps -> Fixes: Building what they asked for -> Spec the outcome | Only talking to sponsor -> Interview daily users | No definition of done -> Measurable success criteria before code.
  - Tools: *Learn First:* Linear, Granola | *Learn Next / Good to Know:* GitHub Issues, Mermaid, Excalidraw. (Azure: Azure DevOps Boards / GitHub Issues, Teams Intelligent Recap, Mermaid/Draw.io, Week-1 Security & Responsible AI intake).
  - Templates mapped: `01-one-page-ai-spec.md`, `02-twenty-case-eval-matrix.json`, `03-week-1-security-questionnaire.md`, `04-stakeholder-map.md`.
- **Stage 02 — PROTOTYPE ("Show something working, on their data, in days.")**
  - Field plays: Build live slice during call, Reverse demo (user drives), Triage call (build now / reframe / escalate / kill).
  - Proof of Work: (1) Clicked-through prototype on real messy records, (2) Written triage decision, (3) First cost-per-task estimate.
  - Traps -> Fixes: Polishing prototype into product -> Throw away and rebuild from spec | Clean sample data -> Messiest real records | Biggest model first -> Smallest model passing acceptance cases.
  - Tools: *Learn First:* Cursor, Claude Code, FastAPI | *Learn Next / Good to Know:* Git worktrees, Next.js, LiteLLM, Supabase, Hugging Face, ngrok. (Azure: GitHub Copilot / VS Code + Azure AI Foundry Model Catalog, Azure Container Apps / Static Web Apps, Azure API Management AI Gateway).
  - Templates mapped: `05-prototype-triage-record.md`.
- **Stage 03 — BUILD ("Make it real inside their systems.")**
  - Field plays: Architecture design review with client engineers, Retrieval on real PDFs/tables with index-time ACLs, Safe tool-calling via MCP with human approval on risky actions.
  - Proof of Work: (1) Reviewed design doc, (2) Measured retrieval quality on real corpus, (3) Automated tests in CI blocking bad merges.
  - Traps -> Fixes: Multi-agent too early -> Prove one agent end-to-end first | Late access rules -> Index-time ACL metadata | Ignoring unhappy path -> Timeouts, retries, rate limits, fallback on day one.
  - Tools: *Learn First:* pgvector, MCP, pytest | *Learn Next / Good to Know:* LangGraph, Pydantic AI, Qdrant, Temporal, Hypothesis, Mermaid, Redis, Playwright, Unstructured. (Azure: Azure AI Search hybrid + semantic ranker + ACL filters, Microsoft Foundry Agent Service / Agent Framework, APIM + Entra ID MCP gateway, Azure Document Intelligence, Cosmos DB / Azure PostgreSQL `pgvector`, Azure Cache for Redis).
  - Templates mapped: `06-architecture-design-review.md`.
- **Stage 04 — SHIP ("Prove quality, pass security, gate every deploy.")**
  - Field plays: Pilot scorecard reviewed line-by-line with sponsor, Red-team yourself before security does, Gated deploys (evals decide what ships).
  - Proof of Work: (1) Pilot scorecard (quality + cost), (2) Red-team & OWASP GenAI LLM Top 10 (2026) mitigation report, (3) CI/CD pipeline with eval release gates + named rollback owner.
  - Traps -> Fixes: Measuring with vibes -> Golden dataset + quantified baseline | Security as a surprise -> Week 1 InfoSec intake | No ops owner -> Named owner + rollback plan pre-launch.
  - Tools: *Learn First:* Langfuse, Docker, promptfoo | *Learn Next / Good to Know:* GitHub Actions, Terraform, OpenTelemetry, Semgrep, garak, Presidio. (Azure: Foundry Evaluations + CI eval gates, GitHub Actions + Bicep/Terraform + Azure Landing Zone, Azure AI Content Safety, Microsoft Purview, Microsoft Presidio, Key Vault, Application Insights).
  - Templates mapped: `02-twenty-case-eval-matrix.json`, `03-week-1-security-questionnaire.md`.
- **Stage 05 — RUN ("Go-live is halfway.")**
  - Field plays: Weekly sponsor dashboards, Post-incident notes adding new regression evals, Structured handover until client teams operate autonomously.
  - Proof of Work: (1) Live quality + cost + latency dashboards, (2) Written incident note (root cause, fix, new eval), (3) Client handover runbook & "next ask" brief.
  - Traps -> Fixes: Uptime-only monitoring -> Alert on wrong answers, 48-hr re-contact spikes, leaks, abandonment | Unchecked model upgrades -> Regression suite gate | Hero-dependency -> Pair-operate and hand over runbooks.
  - Tools: *Learn First:* Langfuse, Grafana | *Learn Next / Good to Know:* promptfoo, PagerDuty, OpenTelemetry, Sentry, Loom. (Azure: Azure Monitor Workbooks & Application Insights, Azure Alerts -> ServiceNow/PagerDuty, Nightly Foundry regression jobs, Entra Access Reviews, Loom/Teams recordings).
  - Templates mapped: `07-post-incident-eval-note.md`, `08-day2-handover-runbook.md`.

### Route 2: `/failures` — Why AI Projects Die (Case Study Deep Dives)
- Side-by-side breakdown of **Air Canada** (*Moffatt v. Air Canada*, 2024 BCCRT 149) and **Klarna** (2024 automation push -> May 2025 pivot restoring human agents).
- **3 Air Canada Discovery Questions** + **Klarna Monday Operational Metrics** (*Split CSAT*, *48-hr re-contact rate*, *Time-to-human*, *Abandonment after 2nd bot turn*).
- Interactive "What Would You Change?" scenario quiz mapping failures to FDE stages.

### Route 3: `/governance` — Mental Shift & Deterministic Boundaries
- Interactive architecture canvas: **"One Judgment Call in the Middle. Plain Engineering Around It."** (Center: Probabilistic Model; 4 deterministic guards: Permissions, Routing, Validation, Human Hand-Off).
- **Regulated Enterprise / Financial Services Extension:** Interactive flow separating **Evidence Collection -> Deterministic Policy Decision -> Controlled Service Execution**.

### Route 4: `/tools` — Priority Tool Matrix & Dual-Lens Explorer
- View toggle: `Bubble Priority View` (responsive CSS grid/cluster with `>= 44x44px` accessible tap targets, size-scaled by priority tier, crisp labels) <-> `Comparison Table View` (sortable & searchable).
- Multi-filter chips: Stage, Priority tier, Category (`Agents`, `Retrieval`, `Evals`, `Security`, `Delivery`, `Observability`).

### Route 5: `/templates` — Practitioner Template Vault + Cost-per-Task Calculator
Provide **8 complete, substantive, copy-to-clipboard AND one-click download** templates (no `TODO`s or skeletal stubs):
1. `01-one-page-ai-spec.md`
2. `02-twenty-case-eval-matrix.json`
3. `03-week-1-security-questionnaire.md`
4. `04-stakeholder-map.md`
5. `05-prototype-triage-record.md`
6. `06-architecture-design-review.md`
7. `07-post-incident-eval-note.md`
8. `08-day2-handover-runbook.md`

Plus live **Unit Economics / Cost-per-Task Calculator**:
- Inputs (clamped `>= 0`): Avg input tokens, Avg output tokens, Model calls per task, Retry/agent loop multiplier, Price per 1M input/output tokens (labeled *editable sample assumptions*), Monthly task volume, % escalated to human, Avg cost per human escalation, and **Baseline manual cost per task ($)** for break-even comparison.
- Outputs: *Token cost / task*, *Blended cost / task (AI + escalations)*, *Projected monthly run-rate*, *Monthly savings vs. manual baseline*, and an inline SVG **Break-even Sensitivity Bar Chart**.

### Route 6: `/market` — Enterprise Deployment Landscape & Caveats
- May 2026 enterprise deployment shift (OpenAI *DeployCo* ~$4B & Anthropic ~$1.5B ventures).
- Horizontal bar visualization of **India FDE Compensation Bands** (Global AI Lab India hire, MNC India Engineering Centre, India-HQ AI Company) across Junior / Mid / Senior tiers, with a prominent **"Directional / Approximate Market Ranges — Not Guaranteed Offers"** notice and source attribution.

### Global Interactive Features
- **60-Second Self-Check Diagnostic Modal:** 5-line roadmap check generating a bottleneck callout, direct link to the stage drawer, and persistence in `localStorage`.
- **`Cmd/Ctrl + K` Command Palette:** Client-side fuzzy search across stages, tools (both lenses), traps, templates, case studies, and OWASP terms (`ArrowUp`/`ArrowDown`/`Enter`/`Escape`).
- **Local-First Progress Manager:** Versioned schema (`fde_map_state_v1` with `version: 1`, `theme`, `stackLens`, `completedProofIds`, `completedLabIds`, `diagnosticScores`), safe `try/catch` around `localStorage`, **Export JSON**, **Import JSON** (strict schema validation + error toast on malformed input), and **Reset with confirmation**.

---

## 4. Technical Stack, DevOps & Verification Gate

- **Stack:** React 19 + TypeScript (strict) + Vite + Tailwind CSS v4 (`@tailwindcss/vite`), `react-router-dom` (`HashRouter`), `lucide-react`, `@fontsource-variable/*`.
- **Bundle Discipline:** Route-level `React.lazy()` + `Suspense` splitting; target < ~250 KB gzipped initial JS payload.
- **Subpath Safety:** `vite.config.ts` sets `base: '/Roadmap-to-FDE/'`. All `public/` assets in `index.html` use `%BASE_URL%` (e.g., `%BASE_URL%favicon.svg`).
- **GitHub Actions (`.github/workflows/deploy.yml`):**
  - Node 22 (`actions/setup-node@v4` with `cache: 'npm'`).
  - `permissions: { contents: read, pages: write, id-token: write }`.
  - Steps: `npm ci` -> `npm run typecheck` -> `npm run lint` -> `npm run build` -> `actions/configure-pages@v5` -> `actions/upload-pages-artifact@v3` -> `actions/deploy-pages@v4`.
- **Playwright E2E (`playwright.config.ts` + `tests/e2e/smoke.spec.ts`):**
  - Configure `webServer` running `npm run preview -- --port 4173` and `baseURL: 'http://localhost:4173/Roadmap-to-FDE/'` so subpath routing matches GitHub Pages.
  - Test every route, Stack Lens toggle, Theme toggle, Stage Drawer tabs & query-param deep link, Progress checkbox + Export/Import/Reset, Cost Calculator, Template copy/download, Diagnostic Modal, and `Cmd/Ctrl+K` Command Palette.

### Completion & Verification Gate
Before finishing, run and verify all checks pass with zero errors:
1. `npm run typecheck` (`tsc --noEmit`)
2. `npm run lint`
3. `npm run build`
4. `npx playwright test`
5. Confirm all 8 templates contain complete, non-placeholder content and all `src/data/*` files are free of `TODO` stubs.
