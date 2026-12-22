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

## License
MIT
