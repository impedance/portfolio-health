# RFC 00 — Implementation Roadmap
# TRINFICO Institutional Portfolio Cockpit

**RFC status:** Ready for implementation  
**Product stage:** MVP implementation  
**Source PRD:** TRINFICO Institutional Portfolio Cockpit PRD v2.0  
**Target output:** Static mobile-first HTML prototype  
**Primary goal:** Build a polished demo that can be opened locally and shown to decision-makers in 3–5 minutes.

---

## 1. Purpose

This RFC pack breaks the PRD into implementation-ready stages that can be assigned to a junior developer or coding agent one by one.

The final product must be a **mobile-first static web prototype** that helps institutional clients, investment committee members, relationship managers and portfolio managers understand portfolio status quickly.

The product must answer:

> Is the portfolio within mandate, what requires attention, and what should we discuss before the next investment committee?

---

## 2. Final Deliverable

The final deliverable is a local static web app:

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

The app must run by opening `index.html` in Chrome, Safari or Edge. No backend, database, authentication or build step is required.

---

## 3. RFC Sequence

Implement the RFCs in this order.

| Order | RFC | Main Outcome |
|---:|---|---|
| 0 | RFC 00 — Implementation Roadmap | Shared development plan and acceptance model |
| 1 | RFC 01 — Static App Foundation and Mock Data | File structure, HTML shell, JSON fixtures, data schema |
| 2 | RFC 02 — Mobile-First UI Layout and Visual System | Premium mobile-first layout and visual styling |
| 3 | RFC 03 — Rendering Logic and Scenario State | Render cockpit from data and switch scenarios |
| 4 | RFC 04 — Interactions and IC Memo Generator | KPI explanations, expandable attention points, memo preview, copy button |
| 5 | RFC 05 — QA, Polish and Demo Readiness | Accessibility, responsive testing, demo script, final checklist |

---

## 4. MVP Scope

### 4.1 Must Build

- Static mobile-first single-page cockpit.
- Header with client and mandate context.
- Portfolio status card.
- Mandate Snapshot card.
- 5 KPI cards.
- Top 3 Attention Points.
- Proposed Discussion Points.
- Allocation Summary with a mobile-readable horizontal stacked bar.
- Data Status / Demo disclaimer.
- Scenario switcher: Healthy, Watch, Action Required.
- IC Memo Preview.
- Copy memo text button.
- Console-log analytics events.

### 4.2 Must Not Build

- Login / authorization.
- Backend.
- Database.
- Real API integration.
- Real portfolio import.
- Trading actions.
- Investment recommendation generation.
- PDF export.
- Real-time market data.
- Advanced risk analytics.
- Auto-refresh animation.
- React, Vue, Angular or build frameworks.

---

## 5. Product Guardrails

### 5.1 Mobile-First Guardrails

- Design for 360px width first.
- Must work well at 360px, 390px and desktop width.
- No horizontal scrolling.
- Touch targets must be at least 44px high.
- KPI layout should fit without tiny text.
- Allocation chart must not use tiny legends.

### 5.2 UX Guardrails

- Status first.
- Mandate context second.
- KPIs third.
- Attention points fourth.
- IC memo last.
- Details on demand.
- Do not show more than 5 KPIs.
- Do not show more than 3 attention points.
- Use one primary chart only.

### 5.3 Copywriting Guardrails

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

Avoid:

- Guaranteed return
- Buy
- Sell
- Urgent
- Trading signal
- Immediate action
- Best investment
- Must rebalance now

---

## 6. Suggested Development Flow

### Step 1 — Foundation

Complete RFC 01.

Expected result:

- File structure exists.
- HTML shell exists.
- CSS and JS are connected.
- Three JSON fixtures exist and loadable.
- Basic sanity checks pass.

### Step 2 — UI Layout

Complete RFC 02.

Expected result:

- Mobile-first visual structure is implemented.
- Cards, spacing, typography and responsive behavior are polished.
- Static placeholder content looks premium before JS rendering is added.

### Step 3 — Rendering Logic

Complete RFC 03.

Expected result:

- App renders from selected fixture.
- Scenario switcher updates the whole page.
- Status logic works.
- Allocation bar is data-driven.

### Step 4 — Interactions

Complete RFC 04.

Expected result:

- KPI explanations work.
- Attention points expand and collapse.
- IC memo is generated from selected data.
- Copy button works.
- Console analytics events fire.

### Step 5 — QA and Demo Polish

Complete RFC 05.

Expected result:

- Prototype is ready for a 3–5 minute demo.
- It is readable and usable on mobile widths.
- The demo script is prepared.
- The app feels like a premium institutional cockpit, not a generic dashboard.

---

## 7. Final Acceptance Criteria

The MVP is complete when:

- `index.html` opens locally in Chrome/Safari/Edge.
- Dashboard is fully usable on a 360px mobile screen.
- Status card is visible at the top.
- Mandate Snapshot is visible without deep scrolling.
- 5 core KPIs are visible without horizontal scrolling.
- User can switch between Healthy, Watch and Action Required scenarios.
- User can expand attention points.
- User can generate an IC memo preview.
- Memo includes mock-data / non-recommendation note.
- Allocation is shown as a simple mobile-readable summary.
- No backend is required.
- UI looks polished enough for a decision-maker demo.

---

## 8. Recommended Agent / Junior Prompt

Use this prompt when assigning the full work to a coding agent:

```text
You are building a static mobile-first HTML/CSS/Vanilla JS prototype called TRINFICO Institutional Portfolio Cockpit. Follow the RFC files in order. Do not use React, Vue, Angular, backend, database, auth, build tools or real APIs. The app must run by opening index.html locally. Prioritize 360px mobile width, premium institutional fintech visual style, no horizontal scroll, no trading-terminal feel, and legally careful copy. Implement only the MVP scope unless explicitly asked otherwise.
```

---

## 9. Phase 2 Ideas — Do Not Implement in MVP

- PDF export of IC memo.
- Email/share memo mock flow.
- More client profiles.
- Portfolio timeline.
- Risk trend over 3 months.
- Drill-down into issuer concentration.
- Manager commentary block.
- Desktop-specific layout.
- Real portfolio report import.
- API integration.
- Benchmark data.
- Historical performance.
- Risk model integration.
- Approval workflow.
- Investment committee agenda builder.
- Client meeting notes.
- Action item tracker.
