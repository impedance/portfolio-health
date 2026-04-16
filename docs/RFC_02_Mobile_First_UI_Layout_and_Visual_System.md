# RFC 02 — Mobile-First UI Layout and Visual System
# TRINFICO Institutional Portfolio Cockpit

**RFC status:** Ready for implementation  
**Depends on:** RFC 01  
**Primary owner:** Junior developer / coding agent  
**Target output:** Polished mobile-first HTML/CSS layout with static placeholder content  
**Mobile-first requirement:** Core requirement

---

## 1. Purpose

Build the visual and layout system for the prototype so it feels like a premium institutional fintech cockpit, not a generic dashboard or trading terminal.

This RFC focuses on layout and styling. Dynamic rendering and full behavior are implemented in later RFCs.

---

## 2. UX Objective

The first mobile screen should communicate:

1. Portfolio status.
2. Mandate context.
3. Key signals.
4. What needs attention.
5. A clear path to generate an IC memo.

The interface should feel calm, executive, readable and low-clutter.

---

## 3. Scope

### 3.1 In Scope

- Mobile-first responsive layout.
- App header.
- Portfolio status card.
- Mandate Snapshot card.
- KPI card grid.
- Attention Points card list.
- Proposed Discussion Points block.
- IC Memo CTA section.
- Allocation Summary layout.
- Data Status / disclaimer footer.
- Scenario switcher visual style.
- Base button, chip and card styles.
- Accessibility-aware spacing and tap targets.

### 3.2 Out of Scope

- Loading real JSON into UI.
- Dynamic scenario switching.
- Memo generation.
- Copy button behavior.
- Final QA.
- Backend or frameworks.

---

## 4. Mobile-First Layout Requirements

### 4.1 Viewport Targets

Design and test at:

- 360px width
- 390px width
- 768px width
- Desktop width as secondary

### 4.2 Page Container

Use:

```css
.cockpit {
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  padding: 16px;
}
```

On desktop, the app may remain narrow and centered. This is acceptable because the prototype is mobile-first.

### 4.3 No Horizontal Scroll

The page must not require horizontal scrolling at 360px width.

Avoid:

- Fixed-width cards.
- Wide tables.
- Tiny chart legends.
- Long unbreakable text.

---

## 5. Visual Style Direction

### 5.1 Mood

- Modern institutional fintech.
- Calm and premium.
- Executive, not retail.
- No casino-style colors.
- No trading-terminal density.

### 5.2 Color Use

Use one main accent color. Semantic colors should be restrained.

Recommended:

- Background: off-white / very light gray.
- Cards: white.
- Text: dark navy / charcoal.
- Accent: deep blue or restrained teal.
- Healthy: muted teal/green.
- Watch: amber.
- Action Required: muted red.

### 5.3 Typography

Use system stack:

```css
font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
```

Recommended sizes:

```css
--font-xs: 12px;
--font-sm: 14px;
--font-base: 16px;
--font-lg: 18px;
--font-xl: 22px;
--font-2xl: 28px;
```

---

## 6. Component Layout Specifications

### 6.1 App Header

Must include:

- Product title.
- Client name.
- Client type or mandate.
- Valuation date.
- Small `Demo data` label.

Visual requirements:

- Compact.
- Not too tall.
- Title should be clear and premium.
- Secondary text should be muted.

Example static placeholder:

```text
TRINFICO Institutional Portfolio Cockpit
Sample Pension Fund
Conservative Fixed Income Mandate
Valuation date: 16 Apr 2026 · Demo data
```

---

### 6.2 Status Card

This must be the strongest visual card.

Required visual elements:

- Small label: `Portfolio Status`.
- Large status badge: `WATCH`, `HEALTHY`, or `ACTION REQUIRED`.
- One-line interpretation.
- Short explanation.
- Warning/breach count.

Suggested structure:

```html
<article class="card status-card status-watch">
  <div class="section-label">Portfolio Status</div>
  <div class="status-badge">Watch</div>
  <h1>Portfolio remains within mandate.</h1>
  <p>Two indicators require monitoring before the next investment committee.</p>
</article>
```

Accessibility:

- Do not communicate status by color alone.
- Status text must be visible.

---

### 6.3 Mandate Snapshot Card

Purpose: make the cockpit feel institutional and mandate-aware.

Required fields:

- Objective.
- Risk profile.
- Liquidity requirement.
- Duration range.
- Credit quality rule.

Suggested layout:

```text
Mandate Snapshot
Objective               Capital preservation + stable income
Risk profile            Conservative
Liquidity requirement   15%+
Duration range          2.0–3.5 years
Credit quality          Approved investment-grade issuers
```

Mobile rules:

- Use simple rows.
- Avoid table tags if they cause narrow layout issues.
- Long values should wrap gracefully.

---

### 6.4 KPI Grid

Required KPI cards:

1. Return YTD
2. Objective / Benchmark
3. Liquidity Buffer
4. Risk Level
5. Mandate Status

Mobile layout:

- Use CSS grid.
- 2 columns on mobile.
- The most important KPI can span two columns if needed.

Example:

```css
.kpi-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
```

KPI card content:

- Label.
- Large value.
- Optional short helper line.

Rules:

- No formulas.
- No advanced risk metrics.
- No horizontal scrolling.

---

### 6.5 Attention Points

Show up to 3 cards.

Each collapsed card should show:

- Number.
- Title.
- Severity chip.
- One-line summary or current value.
- Expand affordance.

Expanded details come in RFC 04, but the visual space should be prepared.

---

### 6.6 Proposed Discussion Points

Use bullet list or compact card.

Tone:

- Advisory.
- Calm.
- Committee-ready.

Avoid direct investment instructions.

Good example:

```text
Review long-duration exposure before the next investment committee.
Discuss liquidity rebuilding options.
Prepare a rebalancing scenario for committee review.
```

---

### 6.7 IC Memo CTA

This is the primary wow-feature entry point.

Button text:

```text
Generate IC Memo
```

Optional helper text:

```text
Create a committee-ready summary from the current scenario.
```

Button requirements:

- Full width on mobile.
- At least 44px height.
- Visually prominent but not aggressive.

---

### 6.8 Allocation Summary

Use horizontal stacked bar, not a complex chart.

Requirements:

- Maximum 5 allocation categories.
- Use simple segments.
- Show labels below the bar.
- Do not use tiny legends.
- Include text summary for accessibility.

Example labels:

```text
OFZ 42% · Corporate Bonds 31% · Deposits 15% · Cash 7% · Other 5%
```

---

### 6.9 Data Status and Disclaimer

Display compact trust block:

```text
Data Status
Valuation date: 16 Apr 2026
Source: Mock portfolio report
Data confidence: Demo data
```

Footer disclaimer:

```text
Demo prototype. All portfolio values are fictional. This screen is not an investment recommendation, offer, forecast or guarantee of future performance.
```

It must be readable but visually secondary.

---

### 6.10 Scenario Switcher

Visual chips:

```text
[Healthy] [Watch] [Action Required]
```

Requirements:

- Chips must be at least 44px tall or have enough tappable padding.
- Active chip must be visibly selected.
- Do not rely on color only.

---

## 7. Suggested Above-the-Fold Order

For mobile, above-the-fold should prioritize:

1. Header.
2. Status card.
3. Mandate Snapshot.
4. KPI grid.
5. Top Attention Points.
6. Generate IC Memo button.

Allocation and data status can be lower.

---

## 8. CSS Implementation Notes

### 8.1 Card Base

```css
.card {
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-card);
  box-shadow: var(--shadow-card);
  padding: var(--space-5);
}
```

### 8.2 Section Spacing

```css
.cockpit > section {
  margin-bottom: 16px;
}
```

### 8.3 Buttons

```css
.button-primary {
  min-height: 48px;
  width: 100%;
  border-radius: 14px;
  border: 0;
  font-weight: 700;
}
```

---

## 9. Acceptance Criteria

This RFC is complete when:

- Static page visually resembles the final cockpit.
- Layout works at 360px without horizontal scroll.
- Header, status card, mandate card, KPI grid, attention list, discussion block, IC memo CTA, allocation block, data status and scenario chips are present.
- Touch targets are at least 44px high.
- Font sizes are readable.
- UI feels premium and institutional.
- UI does not feel like a trading terminal.
- No framework or backend is used.

---

## 10. Handoff Prompt for Agent / Junior

```text
Implement RFC 02 for the TRINFICO Institutional Portfolio Cockpit. Build a polished mobile-first layout and visual system in HTML/CSS using the files from RFC 01. Use static placeholder content where dynamic data is not ready. Prioritize 360px mobile width, premium institutional fintech styling, no horizontal scroll, readable typography, card-based layout, restrained colors and no trading-terminal feel. Do not implement full dynamic behavior yet.
```
