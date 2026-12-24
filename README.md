# eaapulse-cli

<!-- live-badge-marketplace-mesh -->
[![EAAPulse Live Trust Badge](https://eaapulse.com/badge/eaapulse.com.svg)](https://eaapulse.com/badges) [![GitHub Marketplace](https://img.shields.io/badge/GitHub%20Marketplace-EAAPulse%20WCAG%2FEAA%20Action-2088FF?logo=githubactions&logoColor=white)](https://github.com/marketplace/actions/eaapulse-wcag-2-2-eaa-pre-audit)

> **Embed your own live badge:** [Generate a free SVG trust badge at eaapulse.com/badges](https://eaapulse.com/badges) · **CI/CD Gate:** [Install from GitHub Marketplace](https://github.com/marketplace/actions/eaapulse-wcag-2-2-eaa-pre-audit)
<!-- /live-badge-marketplace-mesh -->


Zero-dependency MIT CLI for automated **WCAG 2.2 Level AA & EU European Accessibility Act (Directive 2019/882)** technical pre-audits via [EAAPulse](https://eaapulse.com).

> **How It Works & Privacy Notice:** This CLI sends the target public URL you pass as an argument to the hosted EAAPulse API (`https://eaapulse.com`) for live scanning. Do not pass private or internal URLs that should not be fetched by a public scanner.
> **Compliance & Pricing Notice:** Automated technical pre-audit and CI regression monitor only — **NOT legal certification**, NOT legal advice, and NOT a JavaScript overlay widget. The public scanner and CLI checks are free with no account required; the downloadable pre-audit evidence pack and weekly continuous monitoring are optional paid services.

## Quick Start
```bash
npx -y eaapulse-cli https://example.com --strict --max-critical 0
```

## GitHub Actions
Run the published CLI directly in any workflow:
```yaml
- name: EAAPulse WCAG 2.2 Technical Pre-Audit
  run: npx -y eaapulse-cli https://your-app.vercel.app --strict --max-critical 0
```

## Exit Codes
- `0`: Passed configured accessibility thresholds
- `1`: Accessibility regression threshold exceeded
- `2`: Usage, network, or upstream API error

## Run in CI + Live Badge

Add this workflow to `.github/workflows/eaapulse.yml` in your repository:

```yaml
name: EAAPulse WCAG 2.2 & EAA Pre-Audit
on: [push, pull_request]
jobs:
  eaapulse:
    runs-on: ubuntu-latest
    steps:
      - uses: karimdjermoun-svg/eaapulse-cli@v0.1.0
        with:
          url: https://your-app.vercel.app
          strict: "true"
```

Show a live badge in your README (the image shows the latest stored result for that target, or 'Check Score' if none is stored yet):

```markdown
[![EAAPulse WCAG 2.2 technical pre-audit badge](https://eaapulse.com/badge/eaapulse.com.svg?size=micro)](https://eaapulse.com/badges)
```

Create your own badge at [eaapulse.com/badges](https://eaapulse.com/badges). EAAPulse is an automated technical pre-audit, not legal certification, not legal advice, and not an accessibility overlay (see notice above).

## Live Research & Free Browser Tools

- **2026 Primary Research:** [EU E-Commerce EAA Readiness Index](https://eaapulse.com/benchmarks/eu-ecommerce-eaa-index) — Across 52 reachable EU e-commerce storefronts, average technical score is **73.4/100**, **28.8%** have missing image alt text, and only **40.4%** link an accessibility statement.
- **Free Browser Utilities:**
  - [EAA Applicability Checker](https://eaapulse.com/tools/eaa-applicability) — Check EU Accessibility Act scope, microenterprise exemptions, and national enforcement timelines.
  - [WCAG 2.2 Contrast Audit](https://eaapulse.com/tools/wcag-contrast-audit) — Verify AA/AAA foreground-background contrast ratios for text and UI components.
- **Live Keyless Scanner:** [eaapulse.com](https://eaapulse.com) — Instant WCAG 2.2 AA & EAA technical pre-audit for any public URL (optional pre-audit pack and weekly monitoring are paid).

## License
MIT
