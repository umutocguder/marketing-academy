# WORKLOG — Marketing & Growth Engineering Academy

## 2026-10-29 14:05 — Initial Platform Architecture, Simulators, Homework Lab & Production Release
- **Task & Goal:** Build a comprehensive interactive project (`marketing-academy`) to learn Marketing & Growth Engineering from first principles through hands-on math simulators and real-world homework exercises.
- **Technical Decisions & Architecture:**
  - Built a pure ES Module deterministic engine ([`marketingEngine.js`](file:///Users/umut/mycodespaces/marketing-academy/src/lib/marketingEngine.js)) implementing:
    1. **8 Structured Modules:** AARRR Pirate Funnel, Unit Economics (CAC/LTV/ROAS/Payback), ICP & PAS Copywriting, SEO/Programmatic SEO/GEO, Paid Acquisition (Meta/Google/ASA), Mobile App ASO & Paywall Psychology, B2B Cold Outreach & Pricing Psychology, Product Launches & Viral Loops (K-Factor).
    2. **AARRR Funnel & Unit Economics Simulator:** Live calculation of Visitors, Signups, Activated Users, Paying Customers, CAC, LTV, LTV:CAC Ratio, Payback Months, and automated bottleneck diagnosis.
    3. **Viral Growth (K-Factor) Calculator:** Multi-cycle viral cohort simulation.
    4. **Copywriting & Hero Section Grader:** Evaluates Clarity, Specificity, Social Proof, and CTA Strength with instant actionable feedback.
    5. **4 Hands-on Homework Assignments:** Interactive checklist and persistent scratchpad notes (`localStorage`) with toggleable reference solutions.
    6. **6-Question Mastery Quiz:** Instant grading and detailed explanations.
- **Affected Files:**
  - [`src/lib/marketingEngine.js`](file:///Users/umut/mycodespaces/marketing-academy/src/lib/marketingEngine.js)
  - [`src/app.js`](file:///Users/umut/mycodespaces/marketing-academy/src/app.js)
  - [`public/index.html`](file:///Users/umut/mycodespaces/marketing-academy/public/index.html)
  - [`tests/marketingEngine.test.js`](file:///Users/umut/mycodespaces/marketing-academy/tests/marketingEngine.test.js)
- **Verification:**
  - `npm run build` -> SHA-256 snapshot verified.
  - `npm run lint` -> 0 warnings, 0 errors.
  - `npm test` -> 8/8 unit tests passing (100%).
- **Next Steps:**
  - Expand with an A/B Statistical Significance (p-value) calculator in v1.1.
