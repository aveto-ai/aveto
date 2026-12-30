#!/usr/bin/env node
import { computeVerdict, type ProofBundle } from "@aveto/core";

export function printBanner(): void {
  const sampleVerdict = computeVerdict([], []);
  console.log(
    `Aveto (AVE) v0.1.0 — Agent Verification Environment [status=${sampleVerdict}]`,
  );
  console.log("Commands (v0.1 in progress):");
  console.log("  aveto init                          Initialize harness.yaml");
  console.log(
    "  aveto verify --base main --head <ref>  Run sandbox & build Proof Bundle",
  );
  console.log(
    "  aveto review <bundle.json>          Open 2-minute Review Studio",
  );
}

export type CliProofBundle = ProofBundle;

if (import.meta.url === `file://${process.argv[1]}`) {
  printBanner();
}
