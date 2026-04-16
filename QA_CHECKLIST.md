# RFC 05 — QA Checklist & Demo Readiness

## Quick Start

```bash
# Open in browser
open index.html

# Or start local server
python3 -m http.server 8888
# Visit: http://localhost:8888
```

---

## 1. Device and Browser Testing

### 1.1 Required Viewport Tests

- [ ] 360px width (small mobile)
- [ ] 390px width (iPhone 12/13/14)
- [ ] 768px width (tablet)
- [ ] Desktop width (1920px)

**How to test:** Use Chrome DevTools Device Mode or resize browser window.

### 1.2 Required Browsers

- [ ] Chrome (latest)
- [ ] Safari (if available)
- [ ] Edge (if available)

### 1.3 Must Pass Criteria

- [ ] No horizontal scroll at any viewport
- [ ] No clipped text in cards
- [ ] No tiny unreadable labels (min 13px font)
- [ ] Buttons are easy to tap (min 44px height)
- [ ] Memo bottom sheet is usable on mobile
- [ ] Allocation summary is readable
- [ ] Scenario chips are tappable

---

## 2. Accessibility Checklist

- [ ] Font sizes are readable on 360px width
- [ ] Tap targets are at least 44px high
- [ ] Buttons use actual `button` elements
- [ ] Status is communicated by text, not only color
- [ ] Attention point toggles use `aria-expanded`
- [ ] Memo close button has clear text label
- [ ] Allocation chart has `aria-label` text summary
- [ ] Color contrast is acceptable
- [ ] Page is usable with keyboard navigation (Tab, Enter, Space)

**Keyboard Navigation Test:**
1. Press Tab to navigate through interactive elements
2. Press Enter or Space to activate buttons
3. Verify focus is visible on all interactive elements

---

## 3. Copywriting QA

### 3.1 Required Terms (Present)

- [x] Portfolio status
- [x] Mandate status
- [x] Objective / Benchmark
- [x] Attention points
- [x] Proposed discussion points
- [x] Committee memo
- [x] Review
- [x] Discuss
- [x] Prepare scenario
- [x] Monitor

### 3.2 Forbidden Terms (Absent)

- [x] No "Buy" language
- [x] No "Sell" language
- [x] No "Guaranteed return"
- [x] No "Urgent trade"
- [x] No "Trading signal"
- [x] No "Best investment"
- [x] No "Must rebalance now"

### 3.3 Required Disclaimers

**Main disclaimer (present in footer):**
```
Demo prototype. All portfolio values are fictional. This screen is not an investment recommendation, offer, forecast or guarantee of future performance.
```

**IC Memo disclaimer (present in memo):**
```
This memo is generated from fictional demo data and is not an investment recommendation.
```

---

## 4. Functional QA Checklist

### 4.1 Initial Load

- [ ] App opens via `index.html`
- [ ] Watch scenario loads by default
- [ ] No console errors
- [ ] Main sections render
- [ ] Disclaimer is visible

### 4.2 Scenario Switcher

For each scenario (Healthy, Watch, Action Required):

- [ ] Active chip updates visually
- [ ] Status card updates
- [ ] Mandate values render
- [ ] KPIs update
- [ ] Attention points update
- [ ] Discussion points update
- [ ] Allocation summary updates
- [ ] IC memo content updates after generation

### 4.3 KPI Explanations

- [ ] Each KPI can be tapped/clicked
- [ ] Explanation appears below KPI
- [ ] Explanation is readable on mobile
- [ ] Copy does not promise performance
- [ ] Event logs to console (check DevTools)

### 4.4 Attention Points

- [ ] Each attention point expands on tap
- [ ] Expanded content shows:
  - Current value
  - Reference
  - Explanation
  - Discussion point
- [ ] `aria-expanded` updates
- [ ] Event logs to console

### 4.5 IC Memo

- [ ] Generate button works
- [ ] Memo opens as bottom sheet
- [ ] Memo reflects selected scenario
- [ ] Memo includes:
  - Client name
  - Mandate
  - Valuation date
  - Status
  - Attention points
  - Discussion points
  - Non-recommendation note
- [ ] Copy button works (or shows fallback)
- [ ] Memo can be closed
- [ ] Backdrop closes memo on tap

---

## 5. Visual Polish Checklist

- [ ] Status card is visually dominant
- [ ] Layout feels calm and premium
- [ ] Cards have consistent padding (16px)
- [ ] Spacing between sections is consistent (12px)
- [ ] KPI cards are balanced
- [ ] Scenario chips do not look like trading buttons
- [ ] Semantic colors are restrained
- [ ] Text hierarchy is clear (H1 > H2 > body)
- [ ] The page does not look overloaded
- [ ] The first screen communicates value quickly

---

## 6. Demo Flow (3-5 minutes)

### Step 1 — Open Watch Scenario (30 seconds)

**Say:**
> This is a mobile-first institutional portfolio cockpit. It is designed for executives and investment committee preparation, not for trading.

**Show:**
- Status card
- Mandate Snapshot
- KPI strip

### Step 2 — Explain Mandate Context (45 seconds)

**Say:**
> The key point is that the portfolio is not evaluated generically. It is evaluated against the client mandate.

**Show:**
- Objective
- Risk profile
- Liquidity requirement
- Duration range

### Step 3 — Expand Attention Point (45 seconds)

**Action:** Tap on "Duration above mandate range"

**Say:**
> The cockpit focuses the discussion on the top three signals instead of forcing the client to read a long report.

### Step 4 — Generate IC Memo (60 seconds)

**Action:** Tap `Generate IC Memo`

**Say:**
> The wow moment is that the cockpit converts the dashboard into a committee-ready summary.

**Show:**
- Memo status
- Key attention points
- Proposed discussion points
- Demo-data note

### Step 5 — Switch Scenarios (60 seconds)

**Action:** Switch to Healthy

**Say:**
> In the healthy scenario, the same interface supports calm monitoring.

**Action:** Switch to Action Required

**Say:**
> In the escalation scenario, the same interface highlights mandate issues and prepares the discussion without sounding like a trading signal.

### Step 6 — Close (30 seconds)

**Say:**
> The value is faster executive understanding and better investment committee readiness.

---

## 7. Final Acceptance Criteria

- [ ] `index.html` opens locally in Chrome/Safari/Edge
- [ ] Dashboard is fully usable on a 360px mobile screen
- [ ] No horizontal scroll exists
- [ ] Status card is visible at the top
- [ ] Mandate Snapshot is visible without deep scrolling
- [ ] 5 core KPIs are visible and readable
- [ ] Scenario switcher works for Healthy, Watch and Action Required
- [ ] Attention points can expand
- [ ] IC Memo can be generated and copied
- [ ] Memo includes mock-data and non-recommendation note
- [ ] Allocation Summary is mobile-readable
- [ ] Disclaimer is visible
- [ ] Console has no serious runtime errors
- [ ] Visual style feels premium enough for a decision-maker demo
- [ ] No backend, framework, real API or build process is required

---

## 8. Known Acceptable MVP Limitations

These are acceptable for the first demo:

- [x] Static mock data only
- [x] No login
- [x] No PDF export
- [x] No real portfolio import
- [x] No AI-generated memo
- [x] No desktop-specific redesign
- [x] No advanced charts
- [x] No real analytics tracking
- [x] No deployment pipeline

---

## 9. Technical Implementation Summary

### Changes Made

**HTML (`index.html`):**
- Added accessibility landmarks (role attributes)
- Added skip link for keyboard users
- Added theme-color meta tag
- Improved viewport meta tag

**CSS (`styles.css`):**
- Added `--tap-target-min: 44px` CSS variable
- Increased minimum font sizes (13px base for xs)
- Reduced card padding for mobile (16px → 12px)
- Added focus-visible styles for keyboard navigation
- Added media query for 360px viewports
- Ensured all buttons meet 44px minimum tap target
- Added overflow-x: hidden to prevent horizontal scroll
- Added skip-link styles

**JavaScript (`app.js`):**
- Added ARIA labels to all interactive elements
- Added aria-expanded to attention toggles
- Added aria-pressed to scenario chips
- Added aria-label to KPI cards
- Added aria-label to allocation bar
- Added keyboard event handler for KPI cards
- Added role="dialog" to memo bottom sheet
- Added aria-controls to attention toggles
- Added aria-live to status badge
- All sections have aria-labelledby

---

## 10. Testing Commands

```bash
# Check JavaScript syntax
node --check app.js

# Start local server
python3 -m http.server 8888

# Test in Chrome (mobile simulation)
# Open DevTools > Toggle Device Toolbar > Select "iPhone 12 Pro"
```

---

## 11. Sign-off

- [ ] Developer QA complete
- [ ] Mobile testing complete
- [ ] Accessibility check complete
- [ ] Copy review complete
- [ ] Demo flow rehearsed
- [ ] Ready for decision-maker demo

**Date:** _______________  
**Signed by:** _______________
