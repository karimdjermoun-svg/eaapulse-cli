#!/usr/bin/env node
/**
 * eaapulse-check v0.1.0 — Zero-dependency CLI for EAAPulse WCAG 2.2 AA & EU EAA technical pre-audits.
 * Exit codes: 0 = pass, 1 = accessibility threshold failed, 2 = usage / network / API error.
 * Note: Automated technical pre-audit only — NOT legal certification or legal advice.
 */

const VERSION = "0.1.0";
const DEFAULT_API = process.env.EAAPULSE_API_BASE || "https://eaapulse.com/api/check";

const HELP = `eaapulse-check v${VERSION} — Automated WCAG 2.2 AA & EU EAA Technical Pre-Audit CLI

Usage:
  npx eaapulse-check <url> [options]

Options:
  --strict                Fail (exit 1) if any critical or serious issues are found
  --max-critical <n>      Maximum allowed critical issues before exit 1 (default: 0 in --strict, unlimited otherwise)
  --min-score <n>         Minimum required score 0-100 before exit 1 (default: 0)
  --json                  Output raw JSON response to stdout
  --ref <tag>             Attribution tag (default: cli)
  -v, --version           Print version
  -h, --help              Print this help text

Exit Codes:
  0  Passed threshold checks
  1  Failed threshold checks (accessibility regression detected)
  2  Usage, network, or upstream API error

Notice:
  EAAPulse is an automated technical pre-audit and continuous regression monitor,
  NOT legal certification or a JavaScript overlay widget.
`;

function parseArgs(argv) {
  const opts = {
    url: null,
    strict: false,
    maxCritical: null,
    minScore: 0,
    json: false,
    ref: "cli",
    help: false,
    version: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "-h" || a === "--help") opts.help = true;
    else if (a === "-v" || a === "--version") opts.version = true;
    else if (a === "--strict") opts.strict = true;
    else if (a === "--json") opts.json = true;
    else if (a === "--max-critical") {
      const n = Number(argv[++i]);
      if (!Number.isInteger(n) || n < 0) throw new Error("--max-critical must be a non-negative integer");
      opts.maxCritical = n;
    } else if (a === "--min-score") {
      const n = Number(argv[++i]);
      if (!Number.isFinite(n) || n < 0 || n > 100) throw new Error("--min-score must be 0..100");
      opts.minScore = n;
    } else if (a === "--ref") {
      opts.ref = String(argv[++i] || "cli");
    } else if (!a.startsWith("-") && !opts.url) {
      opts.url = a;
    } else {
      throw new Error(`Unknown argument: ${a}`);
    }
  }
  return opts;
}

async function main() {
  let opts;
  try {
    opts = parseArgs(process.argv.slice(2));
  } catch (err) {
    console.error(`Error: ${err.message}\nRun --help for usage.`);
    process.exit(2);
  }

  if (opts.version) {
    console.log(VERSION);
    process.exit(0);
  }
  if (opts.help || !opts.url) {
    console.log(HELP);
    process.exit(opts.help ? 0 : 2);
  }

  let normalized;
  try {
    const candidate = /^https?:\/\//i.test(opts.url) ? opts.url : `https://${opts.url}`;
    normalized = new URL(candidate).toString();
  } catch {
    console.error(`Error: Invalid URL "${opts.url}"`);
    process.exit(2);
  }

  const endpoint = `${DEFAULT_API}?url=${encodeURIComponent(normalized)}&ref=${encodeURIComponent(opts.ref)}`;
  let data;
  try {
    const res = await fetch(endpoint, { headers: { Accept: "application/json", "User-Agent": `eaapulse-check/${VERSION}` } });
    if (!res.ok) {
      console.error(`Upstream API returned HTTP ${res.status}`);
      process.exit(2);
    }
    data = await res.json();
  } catch (err) {
    console.error(`Network/API error: ${err.message}`);
    process.exit(2);
  }

  const critical = Number(data?.counts?.critical ?? (Array.isArray(data?.critical_issues) ? data.critical_issues.length : 0));
  const serious = Number(data?.counts?.serious ?? 0);
  const score = Number(data?.score ?? 0);
  const reportUrl = data?.report_url || `https://eaapulse.com/report/${new URL(normalized).hostname}`;

  const maxCrit = opts.maxCritical !== null ? opts.maxCritical : opts.strict ? 0 : Infinity;
  const failed =
    critical > maxCrit ||
    (opts.strict && serious > 0) ||
    score < opts.minScore;

  if (opts.json) {
    console.log(JSON.stringify({ ...data, passed: !failed }, null, 2));
  } else {
    console.log(`EAAPulse Technical Pre-Audit: ${normalized}`);
    console.log(`  Score:    ${score}/100 (Grade: ${data?.grade ?? "N/A"})`);
    console.log(`  Issues:   ${critical} critical, ${serious} serious`);
    console.log(`  Report:   ${reportUrl}`);
    console.log(`  Status:   ${failed ? "FAIL (threshold exceeded)" : "PASS"}`);
    console.log(`  Notice:   Automated technical pre-audit only — not legal certification.`);
  }

  process.exit(failed ? 1 : 0);
}

main();
