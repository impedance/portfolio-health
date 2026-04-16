# RFC 04 — Interactions and IC Memo Generator
# TRINFICO Institutional Portfolio Cockpit

**RFC status:** Ready for implementation  
**Depends on:** RFC 01, RFC 02, RFC 03  
**Primary owner:** Junior developer / coding agent  
**Target output:** Interactive demo-ready cockpit with KPI explanations, expandable attention points and IC memo preview  
**Mobile-first requirement:** Yes

---

## 1. Purpose

Add the interactions that make the prototype feel like a real executive tool rather than a static dashboard.

The most important feature is the **Generate IC Memo** flow. It should become the key wow moment for the demo.

---

## 2. Scope

### 2.1 In Scope

- Tap/click KPI explanations.
- Expand/collapse attention point details.
- Generate IC Memo preview from selected scenario data.
- Show memo as bottom sheet or expandable card.
- Copy memo text button.
- Close memo preview.
- Console-log interaction analytics.
- Mobile-friendly interaction states.

### 2.2 Out of Scope

- AI-generated memo.
- PDF export.
- Email/share workflow.
- Backend persistence.
- Real recommendations.
- Real investment advice.
- Auto-refresh.

---

## 3. Interaction Principles

- Every interaction must support the demo story.
- Interactions must be easy on a mobile screen.
- Do not create dense popovers that are hard to read.
- Prefer inline expansion or bottom sheet.
- Do not use aggressive action language.
- Keep the user oriented after scenario changes.

---

## 4. KPI Explanation Interaction

### 4.1 Required Behavior

When user taps a KPI card:

- Show a short explanation.
- Hide previous KPI explanation if another KPI is tapped.
- Tapping the same KPI again can collapse it.
- Log event:

```javascript
logEvent("tap_kpi", { kpi: kpiKey, scenario: currentData.scenario });
```

### 4.2 Required KPI Explanations

#### Return YTD

```text
Portfolio performance since the beginning of the year. Shown as a factual demo value, not as a forecast or guarantee.
```

#### Objective / Benchmark

```text
Reference objective used for discussion and monitoring. It is not a guarantee of future performance.
```

#### Liquidity Buffer

```text
Share of assets represented by cash, deposits and highly liquid instruments. Used to assess short-term flexibility and mandate discipline.
```

#### Risk Level

```text
Executive-level risk label based on the selected demo scenario. Detailed risk models are outside MVP scope.
```

#### Mandate Status

```text
Summary of soft warnings and hard breaches against the fictional demo mandate.
```

---

## 5. Attention Point Expand/Collapse

### 5.1 Required Behavior

Each attention point card should be expandable.

Collapsed view shows:

- Title.
- Severity.
- Current value.
- Reference value.

Expanded view shows:

- Explanation.
- Proposed discussion point.

On expand:

```javascript
logEvent("expand_attention_point", {
  title: item.title,
  scenario: currentData.scenario
});
```

### 5.2 Accessibility Requirements

Each attention point button must include:

- `aria-expanded`.
- Clear label.
- Keyboard operability through native button or proper tabindex.

Example:

```html
<button class="attention-toggle" aria-expanded="false">
  Duration above mandate range
</button>
```

---

## 6. IC Memo Generator

### 6.1 Purpose

The memo generator converts the dashboard into a concise investment committee briefing.

It must demonstrate:

> This cockpit does not only show data. It prepares the discussion.

### 6.2 Required Behavior

When user taps `Generate IC Memo`:

1. Generate memo text from `currentData`.
2. Show memo preview in bottom sheet or expandable card.
3. Include Copy button.
4. Include Close button.
5. Log event:

```javascript
logEvent("generate_ic_memo", {
  client: currentData.client.name,
  scenario: currentData.scenario,
  status: currentData.mandate.status
});
```

### 6.3 Preferred UI

Use bottom sheet on mobile:

- Fixed to bottom.
- Rounded top corners.
- Max height: around 85vh.
- Scrollable content inside.
- Backdrop optional.
- Close button visible.

If bottom sheet is too much for speed, use an expandable memo card below the CTA.

---

## 7. Memo Structure

Generated memo must follow this structure:

```text
Investment Committee Brief
Client: [client.name]
Mandate: [client.mandate]
Valuation Date: [dataStatus.valuationDate]

Portfolio Status: [mandate.status]
[status summary]

Key Attention Points:
1. [attention point title]
2. [attention point title]
3. [attention point title]

Proposed Discussion Points:
- [discussion point]
- [discussion point]
- [discussion point]

Note: This memo is generated from fictional demo data and is not an investment recommendation.
```

### 7.1 Memo Length Rule

The memo should be approximately 180–220 words maximum.

For Healthy scenario with no attention points, use:

```text
No material attention points are highlighted for the current scenario.
```

---

## 8. Memo Generation Logic

Implement:

```javascript
function generateIcMemo(data) {}
function getStatusSummary(data) {}
function showMemo(memoText) {}
function hideMemo() {}
function copyMemoText() {}
```

### 8.1 Status Summary Logic

```javascript
function getStatusSummary(data) {
  const status = calculatePortfolioStatus(data);

  if (status === "Healthy") {
    return "Portfolio is aligned with the current mandate. No material deviations are highlighted for committee attention.";
  }

  if (status === "Watch") {
    return `Portfolio remains within mandate. ${data.mandate.warnings} indicators require monitoring before the next investment committee.`;
  }

  return "One mandate limit requires immediate review. A focused discussion should be prepared for the next committee meeting.";
}
```

### 8.2 Memo Text Safety

Avoid:

- Buy.
- Sell.
- Execute.
- Guaranteed return.
- Urgent trade.
- Best investment.

Use:

- Review.
- Discuss.
- Prepare.
- Monitor.
- Committee attention.

---

## 9. Copy Button

### 9.1 Required Behavior

When user taps Copy:

- Copy memo text to clipboard using `navigator.clipboard.writeText` if available.
- Show confirmation:

```text
Memo copied
```

- Log event:

```javascript
logEvent("copy_memo", {
  scenario: currentData.scenario,
  status: currentData.mandate.status
});
```

### 9.2 Fallback

If clipboard API is unavailable:

- Select text in a textarea or show message:

```text
Copy is not available in this browser. Please select the memo text manually.
```

---

## 10. Scenario Change Interaction

When scenario changes:

- Collapse any open KPI explanations.
- Collapse attention point expansions.
- Hide existing memo preview.
- Re-render app.

Reason: avoid stale memo or details from previous scenario.

---

## 11. Analytics Events

Add console logs for:

- `tap_kpi`
- `expand_attention_point`
- `generate_ic_memo`
- `copy_memo`
- `close_memo`

Example helper:

```javascript
function logEvent(eventName, payload = {}) {
  console.log(`event: ${eventName}`, {
    ...payload,
    timestamp: new Date().toISOString()
  });
}
```

---

## 12. Acceptance Criteria

This RFC is complete when:

- User can tap each KPI and see an explanation.
- KPI explanation copy is legally careful.
- User can expand and collapse attention points.
- Expanded attention point shows explanation and proposed discussion point.
- User can generate IC Memo for Healthy scenario.
- User can generate IC Memo for Watch scenario.
- User can generate IC Memo for Action Required scenario.
- Memo content updates after scenario switch.
- Memo includes mock-data / non-recommendation note.
- User can copy memo text.
- Memo can be closed.
- Interaction events are logged to console.
- All interactions work at 360px mobile width.
- No backend, AI API, PDF export or framework is used.

---

## 13. Handoff Prompt for Agent / Junior

```text
Implement RFC 04 for the TRINFICO Institutional Portfolio Cockpit. Add KPI explanations, expandable attention point details, IC Memo generation, memo preview UI, copy memo button and console analytics events. Use current JSON scenario data only. Do not use AI APIs, backend, PDF export, frameworks or real investment advice language. Ensure all interactions work on 360px mobile width.
```
