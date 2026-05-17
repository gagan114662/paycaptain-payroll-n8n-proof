# PayCaptain Payroll Ops n8n Proof Pack

Buyer route: https://community.n8n.io/t/looking-for-n8n-automation-specialist-for-our-remote-scale-up/75192

This buyer-specific proof package maps one payroll operations automation into a gated n8n delivery plan. It keeps sensitive payroll actions behind review and focuses on operational reliability, audit logs, and fast triage.

## Milestone Offer

Fixed pilot: automate one payroll operations triage workflow from inbound request to reviewed internal action.

Acceptance criteria:

- Employee or employer payroll request is classified without exposing sensitive data externally.
- Urgency and category are scored with deterministic rules.
- Internal Slack/CRM/task notification includes audit-safe summary.
- No payroll change, employee message, or external send happens automatically.
- QA evidence proves missing fields and high-risk categories stop at human review.

## Files

- `workflow/paycaptain-payroll-triage-proof.json` - n8n-style workflow definition.
- `sample-input.json` - representative payroll support request.
- `expected-output.json` - expected triage and QA packet.
- `scripts/validate-proof.mjs` - local proof validator.

## Run

```bash
node scripts/validate-proof.mjs
```

