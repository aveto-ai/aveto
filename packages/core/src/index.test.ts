import assert from "node:assert/strict";
import test from "node:test";
import { computeVerdict, type SemanticSlice, type VerificationGate } from "./index.js";

test("computeVerdict returns green when all gates pass and no high-risk slices exist", () => {
  const gates: VerificationGate[] = [
    { id: "g1", kind: "unit-tests", blocking: true, status: "pass" },
    { id: "g2", kind: "anti-test-cheating", blocking: true, status: "pass" },
  ];
  const slices: SemanticSlice[] = [
    { id: "s1", title: "Adjust button color", risk: "low", category: "ui-style", files: ["src/Button.tsx"] },
  ];
  assert.equal(computeVerdict(gates, slices), "green");
});

test("computeVerdict returns red when any blocking gate fails (PED invariant)", () => {
  const gates: VerificationGate[] = [
    { id: "g1", kind: "unit-tests", blocking: true, status: "pass" },
    { id: "g2", kind: "anti-test-cheating", blocking: true, status: "fail", message: "Skipped test detected" },
  ];
  assert.equal(computeVerdict(gates, []), "red");
});

test("computeVerdict returns yellow when a high-risk slice exists even if gates pass", () => {
  const gates: VerificationGate[] = [
    { id: "g1", kind: "unit-tests", blocking: true, status: "pass" },
  ];
  const slices: SemanticSlice[] = [
    { id: "s1", title: "Modify billing calculator", risk: "high", category: "core-logic", files: ["src/billing.ts"] },
  ];
  assert.equal(computeVerdict(gates, slices), "yellow");
});
