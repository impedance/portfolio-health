# RFC 03 — Rendering Logic and Scenario State
# TRINFICO Institutional Portfolio Cockpit

**RFC status:** Ready for implementation  
**Depends on:** RFC 01 and RFC 02  
**Primary owner:** Junior developer / coding agent  
**Target output:** Data-driven cockpit rendering and scenario switching  
**Mobile-first requirement:** Yes

---

## 1. Purpose

Connect the visual layout to the mock JSON fixtures and make the cockpit fully data-driven.

After this RFC, the app should render all major sections from selected scenario data and allow switching between:

- Healthy
- Watch
- Action Required

---

## 2. Scope

### 2.1 In Scope

- Load scenario JSON fixtures.
- Render header.
- Render status card.
- Render Mandate Snapshot.
- Render KPI cards.
- Render Top 3 Attention Points.
- Render Proposed Discussion Points.
- Render Allocation Summary.
- Render Data Status and disclaimer.
- Render scenario switcher.
- Update the full page when scenario changes.
- Implement status logic fallback.
- Add console analytics for scenario switching and view rendering.

### 2.2 Out of Scope

- KPI explanation behavior.
- Attention point expand/collapse behavior.
- IC Memo generation.
- Copy memo button.
- Final QA and demo script.
- Backend or real APIs.

---

## 3. Rendering Architecture

Use simple Vanilla JS. No framework.

Recommended structure:

```javascript
async function initApp() {
  await loadScenario("watch");
  renderApp(currentData);
}

function renderApp(data) {
  renderHeader(data);
  renderStatus(data);
  renderMandateSnapshot(data);
  renderKpis(data);
  renderAttentionPoints(data);
  renderDiscussionPoints(data);
  renderAllocation(data);
  renderDataStatus(data);
  renderScenarioSwitcher(data.scenario);
  renderDisclaimer();
  logEvent("view_cockpit", { scenario: data.scenario });
}
```

---

## 4. Required Render Functions

Implement:

```javascript
function renderHeader(data) {}
function renderStatus(data) {}
function renderMandateSnapshot(data) {}
function renderKpis(data) {}
function renderAttentionPoints(data) {}
function renderDiscussionPoints(data) {}
function renderAllocation(data) {}
function renderDataStatus(data) {}
function renderScenarioSwitcher(activeScenario) {}
function renderDisclaimer() {}
function renderApp(data) {}
```

---

## 5. Helper Functions

Implement:

```javascript
function calculatePortfolioStatus(data) {}
function getStatusClass(status) {}
function formatPercent(value) {}
function formatRub(value) {}
function escapeHtml(value) {}
function logEvent(eventName, payload = {}) {}
```

### 5.1 Status Logic

Use data status if available, but include fallback logic:

```javascript
function calculatePortfolioStatus(data) {
  if (data.mandate.hardBreaches > 0) return "Action Required";
  if (data.mandate.warnings > 0 || data.portfolio.riskLevel === "Elevated") return "Watch";
  return "Healthy";
}
```

### 5.2 Status Class Mapping

```javascript
function getStatusClass(status) {
  if (status === "Healthy") return "status-healthy";
  if (status === "Watch") return "status-watch";
  if (status === "Action Required") return "status-action";
  return "status-neutral";
}
```

---

## 6. Section Requirements

### 6.1 Header Rendering

Render:

- Product name: `TRINFICO Institutional Portfolio Cockpit`
- Client name.
- Client type.
- Mandate name.
- Valuation date.
- Demo label.

Example:

```text
TRINFICO Institutional Portfolio Cockpit
Sample Pension Fund
NPF / Pension Reserve · Conservative Fixed Income Mandate
Valuation date: 16 Apr 2026 · Demo data
```

---

### 6.2 Status Card Rendering

Render:

- Section label: `Portfolio Status`
- Status badge.
- Status interpretation.
- Warning / breach count.

Status interpretation copy:

```javascript
const STATUS_COPY = {
  Healthy: "Portfolio is aligned with the current mandate. No material deviations are highlighted for committee attention.",
  Watch: "Portfolio remains within mandate. Indicators require monitoring before the next investment committee.",
  "Action Required": "One mandate limit requires immediate review. A focused discussion should be prepared for the next committee meeting."
};
```

For Watch status, include actual warning count if available:

```text
Portfolio remains within mandate. 2 indicators require monitoring before the next investment committee.
```

---

### 6.3 Mandate Snapshot Rendering

Render fields from `data.mandateSnapshot`:

- Objective.
- Risk profile.
- Liquidity requirement.
- Duration range.
- Credit quality rule.

Example:

```text
Objective: Capital preservation + stable income
Risk profile: Conservative
Liquidity requirement: 15%+
Duration range: 2.0–3.5 years
Credit quality: Approved investment-grade issuers
```

---

### 6.4 KPI Rendering

Render exactly 5 KPI cards:

1. Return YTD
2. Objective / Benchmark
3. Liquidity Buffer
4. Risk Level
5. Mandate Status

Required values:

- `data.portfolio.returnYtdPct`
- `data.portfolio.objectivePct`
- `data.portfolio.liquidityPct`
- `data.portfolio.riskLevel`
- `data.mandate.status`, `warnings`, `hardBreaches`

Example labels:

```text
Return YTD: +8.4%
Objective / Benchmark: +9.0%
Liquidity Buffer: 14.2%
Risk Level: Moderate
Mandate Status: 2 warnings
```

Rules:

- Positive percent values should include `+` sign.
- Avoid language that promises return.
- Use `Objective / Benchmark`, not `Target Return`.

---

### 6.5 Attention Points Rendering

Render maximum 3 attention points.

For Healthy scenario:

- If `attentionPoints` is empty, render a calm empty state:

```text
No material attention points for the current scenario.
```

For Watch and Action Required:

- Render exactly the first 3 items.
- Show severity.
- Show title.
- Show current value.
- Show reference value.

Expanded behavior is handled in RFC 04. In this RFC, render the details as hidden containers or static placeholders.

---

### 6.6 Discussion Points Rendering

Render bullet list from `data.discussionPoints`.

Rules:

- Use `Proposed Discussion Points` heading.
- Do not use `Recommended Actions` heading.
- Do not use buy/sell language.

---

### 6.7 Allocation Rendering

Render a horizontal stacked bar using `data.allocation`.

Requirements:

- Sum may not be exactly 100 because of rounding; normalize visually if needed.
- Maximum 5 segments.
- Include text summary below.
- Include accessible text summary.

Example:

```text
OFZ 42% · Corporate Bonds 31% · Deposits 15% · Cash 7% · Other 5%
```

Suggested HTML:

```html
<div class="allocation-bar" aria-label="Allocation: OFZ 42%, Corporate Bonds 31%, Deposits 15%, Cash 7%, Other 5%">
  <span class="allocation-segment" style="width: 42%"></span>
</div>
```

---

### 6.8 Data Status Rendering

Render:

- Valuation date.
- Updated at.
- Source.
- Confidence.

Example:

```text
Data Status
Valuation date: 16 Apr 2026
Source: Mock portfolio report
Data confidence: Demo data
```

---

### 6.9 Scenario Switcher Rendering

Render chips:

```text
Healthy | Watch | Action Required
```

Behavior:

- Active scenario must be visually selected.
- Click changes scenario.
- Scenario reloads data.
- Full app rerenders.
- Log event:

```javascript
logEvent("switch_scenario", { from: previousScenario, to: nextScenario });
```

---

## 7. Security / Safety

Use `escapeHtml()` before inserting any string into `innerHTML`.

This is still mock data, but good implementation hygiene is required.

---

## 8. Empty and Error States

### 8.1 Data Load Failure

If fixture fails to load, show:

```text
Demo data could not be loaded. Please check the local data files.
```

Do not crash the app.

### 8.2 Empty Attention Points

For Healthy scenario:

```text
No material attention points for the current scenario.
```

### 8.3 Empty Discussion Points

If empty:

```text
No additional discussion points for this scenario.
```

---

## 9. Acceptance Criteria

This RFC is complete when:

- App loads Watch scenario by default.
- Header renders from data.
- Status card renders from data and fallback logic.
- Mandate Snapshot renders from data.
- 5 KPI cards render from data.
- Attention Points render from data.
- Discussion Points render from data.
- Allocation Summary renders from data.
- Data Status renders from data.
- Scenario switcher changes the full page state.
- Console logs `view_cockpit` and `switch_scenario` events.
- Healthy, Watch and Action Required all work.
- No horizontal scroll appears at 360px.
- No backend, framework or build tool is used.

---

## 10. Handoff Prompt for Agent / Junior

```text
Implement RFC 03 for the TRINFICO Institutional Portfolio Cockpit. Connect the mobile-first layout to the JSON fixtures and render the cockpit from data. Implement scenario switching between Healthy, Watch and Action Required. Use Vanilla JS only. Do not implement IC memo generation or advanced interactions yet. Ensure no horizontal scrolling at 360px and preserve the premium institutional style created in RFC 02.
```
