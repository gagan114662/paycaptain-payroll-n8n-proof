import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const workflow = JSON.parse(fs.readFileSync(path.join(root, "workflow/paycaptain-payroll-triage-proof.json"), "utf8"));
const input = JSON.parse(fs.readFileSync(path.join(root, "sample-input.json"), "utf8"));
const expected = JSON.parse(fs.readFileSync(path.join(root, "expected-output.json"), "utf8"));

function fail(message) {
  console.error(JSON.stringify({ status: "FAIL", message }, null, 2));
  process.exit(1);
}

if (workflow.active !== false) fail("workflow must be inactive by default");
if (!workflow.nodes.some((node) => node.name === "Manual Review Required")) fail("missing manual review gate");
if (!workflow.nodes.some((node) => node.name === "Audit-Safe Operator Alert")) fail("missing audit-safe alert");
if (!input.sensitive_boundaries.every((boundary) => /Do not/i.test(boundary))) fail("sensitive boundaries must be explicit");
if (!expected.approval_gates.some((gate) => /record changes/i.test(gate))) fail("missing payroll record-change approval gate");
if (!expected.qa_checks.some((check) => /payroll-write node/i.test(check))) fail("missing payroll-write QA stop");
if (expected.pilot_price_recommendation.amount < 400) fail("pilot price too low for payroll risk");

console.log(JSON.stringify({
  status: "PASS",
  buyer: "PayCaptain",
  workflowNodes: workflow.nodes.length,
  deliverables: expected.deliverables.length,
  qaChecks: expected.qa_checks.length,
  pilotPrice: expected.pilot_price_recommendation
}, null, 2));

