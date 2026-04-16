# RFC 05 — QA, Polish and Demo Readiness
# TRINFICO Institutional Portfolio Cockpit

**RFC status:** Ready for implementation  
**Depends on:** RFC 01, RFC 02, RFC 03, RFC 04  
**Primary owner:** Developer / QA / demo owner  
**Target output:** Polished, tested MVP ready for a 3–5 minute decision-maker demo  
**Mobile-first requirement:** Final acceptance requirement

---

## 1. Purpose

Prepare the prototype for a credible first demo.

This RFC focuses on:

- QA.
- Mobile testing.
- Accessibility.
- Visual polish.
- Copy review.
- Demo flow.
- Final acceptance.

---

## 2. Demo Readiness Goal

The prototype should help the presenter demonstrate this value:

> TRINFICO can help institutional clients and internal teams move from portfolio data to executive understanding and investment committee readiness faster.

The demo should not feel like a technical mockup. It should feel like a polished first version of a premium institutional client cockpit.

---

## 3. QA Scope

### 3.1 In Scope

- Mobile layout QA.
- Desktop sanity check.
- Scenario switching QA.
- Memo generation QA.
- Copywriting QA.
- Accessibility QA.
- Browser QA.
- Final demo script.
- Final file cleanup.

### 3.2 Out of Scope

- Automated test framework.
- Backend testing.
- Real data validation.
- PDF export.
- Production deployment.
- Security audit.

---

## 4. Device and Browser Testing

### 4.1 Required Viewport Tests

Test at:

- 360px width
- 390px width
- 768px width
- Desktop width

### 4.2 Required Browsers

Open locally in:

- Chrome
- Safari, if available
- Edge, if available

### 4.3 Must Pass

- No horizontal scroll.
- No clipped text in cards.
- No tiny unreadable labels.
- Buttons are easy to tap.
- Memo bottom sheet or memo card is usable on mobile.
- Allocation summary is readable.
- Scenario chips are tappable.

---

## 5. Accessibility Checklist

The prototype must satisfy these minimum requirements:

- Font sizes are readable on 360px width.
- Tap targets are at least 44px high.
- Buttons use actual `button` elements where possible.
- Status is communicated by text, not only color.
- Attention point toggles use `aria-expanded`.
- Memo close button has clear text.
- Allocation chart has text summary or `aria-label`.
- Color contrast is acceptable.
- Page is usable with keyboard navigation for basic controls.

---

## 6. Copywriting QA

### 6.1 Required Terms

Use:

- Portfolio status
- Mandate status
- Objective / Benchmark
- Attention points
- Proposed discussion points
- Committee memo
- Review
- Discuss
- Prepare scenario
- Monitor

### 6.2 Forbidden or Discouraged Terms

Avoid:

- Buy
- Sell
- Guaranteed return
- Urgent trade
- Trading signal
- Best investment
- Must rebalance now
- Immediate action, unless used as a general escalation label and not a trading instruction

### 6.3 Required Disclaimer

The app must include:

```text
Demo prototype. All portfolio values are fictional. This screen is not an investment recommendation, offer, forecast or guarantee of future performance.
```

The IC Memo must include:

```text
This memo is generated from fictional demo data and is not an investment recommendation.
```

---

## 7. Functional QA Checklist

### 7.1 Initial Load

- App opens via `index.html`.
- Watch scenario loads by default.
- No console errors.
- Main sections render.
- Disclaimer is visible.

### 7.2 Scenario Switcher

For each scenario:

- Active chip updates.
- Status card updates.
- Mandate values render.
- KPIs update.
- Attention points update.
- Discussion points update.
- Allocation summary updates.
- IC memo content updates after generation.

### 7.3 KPI Explanations

- Each KPI can be tapped.
- Explanation appears.
- Explanation is readable on mobile.
- Copy does not promise performance.
- Event logs to console.

### 7.4 Attention Points

- Each attention point expands.
- Expanded content shows current value, reference, explanation and discussion point.
- `aria-expanded` updates.
- Event logs to console.

### 7.5 IC Memo

- Generate button works.
- Memo opens.
- Memo reflects selected scenario.
- Memo has client, mandate, valuation date, status, attention points and discussion points.
- Memo includes non-recommendation note.
- Copy button works or fallback message appears.
- Memo can be closed.

---

## 8. Visual Polish Checklist

- Status card is visually dominant.
- Layout feels calm and premium.
- Cards have consistent padding.
- Spacing between sections is consistent.
- KPI cards are balanced.
- Scenario chips do not look like trading buttons.
- Semantic colors are restrained.
- Text hierarchy is clear.
- The page does not look overloaded.
- The first screen communicates value quickly.

---

## 9. Demo Flow

Use this 3–5 minute demo flow.

### Step 1 — Open Watch Scenario

Say:

```text
This is a mobile-first institutional portfolio cockpit. It is designed for executives and investment committee preparation, not for trading.
```

Show:

- Status card.
- Mandate Snapshot.
- KPI strip.

### Step 2 — Explain Mandate Context

Say:

```text
The key point is that the portfolio is not evaluated generically. It is evaluated against the client mandate.
```

Show:

- Objective.
- Risk profile.
- Liquidity requirement.
- Duration range.

### Step 3 — Expand Attention Point

Open duration attention point.

Say:

```text
The cockpit focuses the discussion on the top three signals instead of forcing the client to read a long report.
```

### Step 4 — Generate IC Memo

Tap `Generate IC Memo`.

Say:

```text
The wow moment is that the cockpit converts the dashboard into a committee-ready summary.
```

Show:

- Memo status.
- Key attention points.
- Proposed discussion points.
- Demo-data note.

### Step 5 — Switch Scenarios

Switch to Healthy.

Say:

```text
In the healthy scenario, the same interface supports calm monitoring.
```

Switch to Action Required.

Say:

```text
In the escalation scenario, the same interface highlights mandate issues and prepares the discussion without sounding like a trading signal.
```

### Step 6 — Close

Say:

```text
The value is faster executive understanding and better investment committee readiness.
```

---

## 10. Final Acceptance Criteria

The MVP is accepted when:

- `index.html` opens locally in Chrome/Safari/Edge.
- Dashboard is fully usable on a 360px mobile screen.
- No horizontal scroll exists.
- Status card is visible at the top.
- Mandate Snapshot is visible without deep scrolling.
- 5 core KPIs are visible and readable.
- Scenario switcher works for Healthy, Watch and Action Required.
- Attention points can expand.
- IC Memo can be generated and copied.
- Memo includes mock-data and non-recommendation note.
- Allocation Summary is mobile-readable.
- Disclaimer is visible.
- Console has no serious runtime errors.
- The visual style feels premium enough for a decision-maker demo.
- No backend, framework, real API or build process is required.

---

## 11. Known Acceptable MVP Limitations

These are acceptable for the first demo:

- Static mock data only.
- No login.
- No PDF export.
- No real portfolio import.
- No AI-generated memo.
- No desktop-specific redesign.
- No advanced charts.
- No real analytics tracking.
- No deployment pipeline.

---

## 12. Final Handoff Prompt for Agent / Junior

```text
Complete RFC 05 for the TRINFICO Institutional Portfolio Cockpit. Perform final QA, mobile testing, accessibility checks, visual polish, copy review and demo readiness. The app must be ready for a 3–5 minute demo on a mobile-first static HTML prototype. Do not add new features outside MVP. Ensure the final result opens locally via index.html and has no backend, no framework, no build step and no real data.
```
