# eaapulse-check

Zero-dependency MIT CLI and GitHub Action for automated **WCAG 2.2 Level AA & EU European Accessibility Act (Directive 2019/882)** technical pre-audits via [EAAPulse](https://eaapulse.com).

> **Compliance Notice:** Automated technical pre-audit and CI regression monitor only — **NOT legal certification**, NOT legal advice, and NOT a JavaScript overlay widget.

## Quick Start
```bash
npx -y eaapulse-cli https://example.com --strict --max-critical 0
```

## GitHub Actions
```yaml
- name: EAAPulse WCAG 2.2 Technical Pre-Audit
  uses: eaapulse/eaapulse-check@v1
  with:
    url: https://your-app.vercel.app
    strict: "true"
    max-critical: "0"
```

## Exit Codes
- `0`: Passed configured accessibility thresholds
- `1`: Accessibility regression threshold exceeded
- `2`: Usage, network, or upstream API error

## Live Research & Free Browser Tools

- **2026 Primary Research:** [EU E-Commerce EAA Readiness Index](https://eaapulse.com/benchmarks/eu-ecommerce-eaa-index) — Across 52 reachable EU e-commerce storefronts, average technical score is **73.4/100**, **28.8%** have missing image alt text, and only **40.4%** link an accessibility statement.
- **Free Browser Utilities:**
  - [EAA Applicability Checker](https://eaapulse.com/tools/eaa-applicability) — Check EU Accessibility Act scope, microenterprise exemptions, and national enforcement timelines.
  - [WCAG 2.2 Contrast Audit](https://eaapulse.com/tools/wcag-contrast-audit) — Verify AA/AAA foreground-background contrast ratios for text and UI components.
- **Live Keyless Scanner:** [eaapulse.com](https://eaapulse.com) — Instant WCAG 2.2 AA & EAA technical pre-audit for any public URL.

## License
MIT
