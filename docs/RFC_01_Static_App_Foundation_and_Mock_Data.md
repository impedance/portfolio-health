# RFC 01 — Static App Foundation and Mock Data
# TRINFICO Institutional Portfolio Cockpit

**RFC status:** Ready for implementation  
**Depends on:** RFC 00  
**Primary owner:** Junior developer / coding agent  
**Target output:** Static file structure, HTML shell, connected assets, complete mock fixtures  
**Mobile-first requirement:** Yes

---

## 1. Purpose

Create the technical foundation for the static prototype and prepare realistic mock data for the three required demo scenarios:

1. Healthy
2. Watch
3. Action Required

This RFC does not require polished UI. The goal is to make the app structure reliable and ready for rendering and styling in later RFCs.

---

## 2. Scope

### 2.1 In Scope

- Create project folder structure.
- Create `index.html`.
- Create `styles.css`.
- Create `app.js`.
- Create `data/` folder.
- Create three JSON fixtures.
- Add basic HTML sections with IDs for rendering.
- Connect CSS and JS.
- Add fallback static content for initial visibility.
- Add data loading helper in JS.
- Add basic console sanity logs.

### 2.2 Out of Scope

- Final UI polish.
- Full rendering logic.
- Scenario switcher behavior.
- Memo generator.
- Advanced interactions.
- Charting library.
- Backend.
- Authentication.
- Build tools.

---

## 3. Required File Structure

Create this structure exactly:

```text
trinfico-portfolio-cockpit/
  index.html
  styles.css
  app.js
  data/
    healthy_portfolio.json
    watch_portfolio.json
    action_required_portfolio.json
```

Optional later files may be added only if needed, but the MVP should stay simple.

---

## 4. HTML Foundation

### 4.1 Required HTML Rules

- Use semantic HTML where possible.
- Use mobile-first viewport meta tag.
- Use a single `main` element.
- Add stable IDs for all dynamic sections.
- Add `defer` to the JS script tag.
- Do not include external frameworks.

### 4.2 Required HTML Sections

`index.html` must include these sections:

```html
<header class="app-header" id="appHeader"></header>
<main class="cockpit" id="cockpitRoot">
  <section id="statusSection"></section>
  <section id="mandateSection"></section>
  <section id="kpiSection"></section>
  <section id="attentionSection"></section>
  <section id="discussionSection"></section>
  <section id="memoSection"></section>
  <section id="allocationSection"></section>
  <section id="dataStatusSection"></section>
  <section id="scenarioSection"></section>
</main>
<footer id="disclaimerFooter"></footer>
```

### 4.3 Required Meta Tags

Include:

```html
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="description" content="TRINFICO Institutional Portfolio Cockpit demo prototype" />
```

---

## 5. CSS Foundation

Create `styles.css` with initial variables only. Full visual implementation happens in RFC 02.

### 5.1 Required CSS Variables

```css
:root {
  --color-bg: #f5f7fa;
  --color-card: #ffffff;
  --color-text: #172033;
  --color-muted: #64748b;
  --color-border: #e2e8f0;
  --color-accent: #0f4c81;
  --color-healthy: #0f766e;
  --color-watch: #b7791f;
  --color-action: #b91c1c;
  --radius-card: 18px;
  --shadow-card: 0 10px 30px rgba(15, 23, 42, 0.08);
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
}
```

### 5.2 Base CSS Requirements

- Use `box-sizing: border-box` globally.
- Body background should use `--color-bg`.
- Default font stack:

```css
font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
```

---

## 6. JavaScript Foundation

Create `app.js` with basic data loading helpers.

### 6.1 Required Constants

```javascript
const SCENARIO_FILES = {
  healthy: "data/healthy_portfolio.json",
  watch: "data/watch_portfolio.json",
  action_required: "data/action_required_portfolio.json"
};

let currentScenario = "watch";
let currentData = null;
```

### 6.2 Required Functions

Implement these function stubs:

```javascript
async function loadScenario(scenarioKey) {}
function validateFixture(data) {}
function initApp() {}
```

`initApp()` should load the `watch` scenario by default.

### 6.3 Data Loading Behavior

`loadScenario(scenarioKey)` must:

1. Check that the key exists in `SCENARIO_FILES`.
2. Fetch the related JSON file.
3. Parse it.
4. Validate it with `validateFixture(data)`.
5. Store it in `currentData`.
6. Console-log:

```javascript
console.log("event: scenario_loaded", { scenario: scenarioKey });
```

### 6.4 Validation Behavior

`validateFixture(data)` should check that these required fields exist:

- `scenario`
- `client.name`
- `client.type`
- `client.mandate`
- `dataStatus.valuationDate`
- `mandateSnapshot.objective`
- `portfolio.returnYtdPct`
- `portfolio.objectivePct`
- `portfolio.liquidityPct`
- `portfolio.durationYears`
- `portfolio.riskLevel`
- `mandate.status`
- `mandate.warnings`
- `mandate.hardBreaches`
- `allocation`
- `attentionPoints`
- `discussionPoints`

If validation fails, log a clear error and do not crash the page.

---

## 7. Fixture Schema

All three JSON files must follow this schema:

```json
{
  "scenario": "watch",
  "client": {
    "name": "Sample Pension Fund",
    "type": "NPF / Pension Reserve",
    "mandate": "Conservative Fixed Income Mandate"
  },
  "dataStatus": {
    "valuationDate": "2026-04-16",
    "updatedAt": "2026-04-16T10:30:00+03:00",
    "source": "Mock portfolio report",
    "confidence": "Demo data"
  },
  "mandateSnapshot": {
    "objective": "Capital preservation + stable income",
    "riskProfile": "Conservative",
    "liquidityRequirementPct": 15,
    "durationRangeYears": "2.0–3.5",
    "creditQualityRule": "Approved investment-grade issuers"
  },
  "portfolio": {
    "aumRub": 12500000000,
    "returnYtdPct": 8.4,
    "objectivePct": 9.0,
    "liquidityPct": 14.2,
    "durationYears": 3.8,
    "riskLevel": "Moderate"
  },
  "mandate": {
    "status": "Watch",
    "warnings": 2,
    "hardBreaches": 0
  },
  "allocation": [
    { "assetClass": "OFZ", "weightPct": 42 },
    { "assetClass": "Corporate Bonds", "weightPct": 31 },
    { "assetClass": "Deposits", "weightPct": 15 },
    { "assetClass": "Cash", "weightPct": 7 },
    { "assetClass": "Other", "weightPct": 5 }
  ],
  "attentionPoints": [
    {
      "title": "Duration above mandate range",
      "severity": "Medium",
      "current": "3.8 years",
      "reference": "Mandate range: 2.0–3.5 years",
      "explanation": "Portfolio duration has increased due to exposure to longer fixed-income instruments.",
      "discussionPoint": "Review long-duration exposure and prepare a rebalancing scenario."
    }
  ],
  "discussionPoints": [
    "Review long-duration exposure before the next investment committee."
  ]
}
```

---

## 8. Required Fixture Content

### 8.1 Healthy Scenario

Use:

- `scenario`: `healthy`
- `mandate.status`: `Healthy`
- `mandate.warnings`: `0`
- `mandate.hardBreaches`: `0`
- `portfolio.returnYtdPct`: `9.2`
- `portfolio.objectivePct`: `9.0`
- `portfolio.liquidityPct`: `17.5`
- `portfolio.durationYears`: `3.1`
- `portfolio.riskLevel`: `Low`
- `attentionPoints`: empty array or up to 1 low-priority monitoring note
- `discussionPoints`: calm monitoring points

### 8.2 Watch Scenario

Use:

- `scenario`: `watch`
- `mandate.status`: `Watch`
- `mandate.warnings`: `2`
- `mandate.hardBreaches`: `0`
- `portfolio.returnYtdPct`: `8.4`
- `portfolio.objectivePct`: `9.0`
- `portfolio.liquidityPct`: `14.2`
- `portfolio.durationYears`: `3.8`
- `portfolio.riskLevel`: `Moderate`
- `attentionPoints`: exactly 3

### 8.3 Action Required Scenario

Use:

- `scenario`: `action_required`
- `mandate.status`: `Action Required`
- `mandate.warnings`: `2`
- `mandate.hardBreaches`: `1`
- `portfolio.returnYtdPct`: `7.6`
- `portfolio.objectivePct`: `9.0`
- `portfolio.liquidityPct`: `9.8`
- `portfolio.durationYears`: `4.4`
- `portfolio.riskLevel`: `Elevated`
- `attentionPoints`: exactly 3
- At least one attention point must reference a hard mandate breach.

---

## 9. Content Rules

All fixture values are fictional. Do not use real client data.

All copy must avoid direct investment instructions.

Use:

- Review
- Discuss
- Prepare scenario
- Monitor
- Committee discussion

Avoid:

- Buy
- Sell
- Execute
- Urgent trade
- Guaranteed return

---

## 10. Acceptance Criteria

This RFC is complete when:

- Project folder structure exists.
- `index.html`, `styles.css`, `app.js` exist.
- All three required JSON fixtures exist.
- `index.html` opens in browser without errors.
- `styles.css` is connected.
- `app.js` is connected with `defer`.
- `initApp()` loads the Watch fixture by default.
- Fixture validation runs.
- Invalid fixture state does not crash the page.
- Console logs show that scenario data loaded.
- No backend, build tool or framework is used.

---

## 11. Handoff Prompt for Agent / Junior

```text
Implement RFC 01 for the TRINFICO Institutional Portfolio Cockpit. Create the static file structure, HTML shell, CSS foundation, JS data loading helpers and three JSON fixtures. Do not build final UI rendering yet. Do not use frameworks, backend, build tools, real APIs or authentication. The result must open locally through index.html and load the Watch fixture by default.
```
