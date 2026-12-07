# Interactive Proposal — AI-Enabled Enterprise Transformation (RCPL RFP TR/2026/002)

A single, self-contained **interactive HTML proposal** responding to Reliance Consumer
Products Limited's RFP for a 12–15 month integrated AI-enabled enterprise transformation.

## View it

Open **`index.html`** in any modern browser. No build step, no dependencies, no internet —
everything (CSS, JavaScript, data) is embedded in the one file. **Everything is in this
one file.**

## What's interactive

| Section | Interaction |
|---|---|
| **Top nav** | Sticky, smooth-scroll, active-section highlight, scroll progress bar, mobile menu |
| **Operating Model** | Click the 5 archetype tiles (A4 System-Governed is the target, with its lever config); click the agency ladder L1→L5; hover the readiness→workstream linkage |
| **Delivery Plan** | Click any of the 4 phases to expand a Part A / Part B / governance detail panel (each tagged with its agency level) |
| **Principles** | Click any of the 8 principle cards to expand |
| **Mobilisation** | Step through the 90-day plan (3 stages) |
| **Scope of Work** | Tab between **Part A** (A1–A11) and **Part B** (B1–B11) workstreams |
| **AI Factory** | Click the 8-stage pipeline; filter the 100+ use-case explorer by domain (live count) |
| **Capability Transfer** | 4 KT gates with an animated progress bar; 4 governance guardrails |
| **Scorecard** | Technical evaluation criteria mapped to sections with weight bars |
| Throughout | Scroll-reveal animations, hover cards; print-friendly (expands all tabs/panels) |

## Structure (maps to RFP Volume 1)

1. Executive Summary · 2. **Strategic Foundation** (operating model → System-Governed
archetype, agency ladder, readiness linkage) · 3. Engagement Model (single firm, Part A +
Part B, one PMO) · 4. Integrated Delivery Plan + Principles + Mobilisation · 5. Scope of
Work (Part A / Part B tabs) · 6. The AI Factory (pipeline + explorer) · 7. Team · 8. Case
Studies · 9. Capability Transfer + Guardrails + Governance · 10. Technical Evaluation Map

## The strategic spine

The proposal is anchored on the **EY / FP&A Trends 2026** operating-model framework,
targeting the **A4 System-Governed ("system-driven") archetype** — governed autonomy under
strong governance. The whole 12–15 month programme is framed as the journey up the
**agency ladder** (L1 human-initiated → L5 governed autonomy), built on **six readiness
dimensions**. See `DELIVERY-APPROACH.md` §0 for the full write-up.

## Companion documents

- `DELIVERY-APPROACH.md` — the detailed delivery methodology (feeds the Volume 1 sections)
- `APPROACH-NOTE.md` — the internal bid-preparation strategy

## ⚠ Placeholders to complete before submission

Replace before submitting — search the file for `NOVARETH` and `placeholder`:
- **Firm name** — currently `NOVARETH Advisory` (nav, footer)
- **Team CVs** — named Partner, Engagement Director, Part A / Part B / workstream leads
- **Case studies** — 3 real recent Indian FMCG references with actual metrics
- **Any quoted metric** — savings %, case-study timelines, use-case value sizing

## Editing / adding content

The page is data-driven where it counts — edit these JS arrays near the bottom of `index.html`:
- `ARCH` — the five operating-model archetypes
- `AGENCY` — the five agency-ladder levels
- `WAVES` — the four delivery phases (Part A / Part B / governance items + agency tag)
- `PRI` — the eight operating principles
- `STEPS` — the 90-day mobilisation stages
- `USECASES` — the AI use cases (`{dom, t, d, type}`)
- `PIPE` — the AI-factory pipeline stages · `GATES` / `GUARDS` — transfer gates & guardrails
- Everything else is plain HTML sections you can edit directly.

## FMCG CXO Insights Cockpit (`cxo-dashboard.html`)

A standalone, light-theme HTML dashboard for CXOs. It links strategy, financials and operations for an illustrative FMCG company ("Company ABC") and benchmarks it against listed peers.
Open it in any browser. Each tab fits on one screen with no scrolling; detail lives in drill-through drawers.

- **Executive**: the strategy → finance → operations story, a peer strip, five sized moves and a watch-list.
- **Strategic IQ**: market size, a growth-vs-margin peer map, revenue and PAT peer bars, the growth gap and the mix.
- **Financial IQ**: revenue and PAT trend, Beverages categories, the EBITDA shift, the cost bridge, contribution by category, and a ROCE placeholder.
- **Operational IQ**: stock ageing, depot capacity, OTIF and forecast accuracy, freight erosion and markdown gains.

To open a drill-through, double-click a tile marked ⤢, click its button, or click a company. Drill-throughs include the peer scorecard and profiles, the five-year view, regions, raw-material variance, and the pricing, freight and liquidation simulators.

**ROCE visual:** set `ROCE_EMBED_URL` near the top of the script to the URL of the existing ROCE driver tree, and it will embed in the Financial IQ tile.

Peer metrics other than revenue and PAT % are indicative and should be validated before external use.

## Insights IQ: industry catalog and Insight IQ dashboards (`insightsiq/`)

A liquid-glass web app that grows the CXO cockpit into a multi-industry product. Open **`insightsiq/index.html`** in any browser: it is one self-contained file.

- **Catalog:** 17 industries across 4 sectors. Double-click a card, or select it and press Enter, to open its hub. You can filter by search or by sector.
- **Industry hub:** 3 cards (value chain, ROCE drivers, KPI repository), then the Insight IQ dashboards (Strategic, Financial, Operational). The persona chips (Function Head, Strategic Layer, Board and Directors) highlight the cards meant for that persona.
- **Value chain:** Source → Make → Move → Market → Sell, with each stage's functions and KPIs (actual, target, status). A click opens the function dashboard.
- **ROCE drivers:** a driver tree (ROCE = EBIT margin × capital turns) with levers to move and a sensitivity chart. To link the existing ROCE visual, set `ROCE_EMBED_URL` at the top of the script. It then embeds both here and in the Financial IQ tile.
- **KPI repository:** 78 KPIs across 13 functions. Each has its definition, formula, frequency, level (L1 or L2–3), personas and status. You can filter by search, function, level and persona.
- **Insight IQ:** a navy stage rail with Overview, Strategic, Financial and Operational. Each tile shows its status and has an "Ask IQ" button that lists the insights for that page.
  - **Operational IQ** opens the 13-function hub.
  - Supply Chain opens the inventory, freight and liquidation deep dive.
  - Finance opens Financial IQ.
  - Every other function has its own dashboard: KPI cards, a 12-month trend, a regional split, a scorecard and the gap to target.

FMCG is live, with the Company ABC data. The other 16 industries open as templates: a hub, a value-chain template and the KPI library.

**Source:** `insightsiq/src/` holds the CSS, data, cockpit and app scripts. After editing it, run `insightsiq/build.sh` to rebuild `index.html`. All data is illustrative, and peer metrics other than revenue and PAT % are indicative.
