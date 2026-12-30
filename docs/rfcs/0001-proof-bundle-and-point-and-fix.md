# RFC 0001: Behavioral Proof Bundle & Point-and-Fix Protocol

- **Status**: Draft
- **Created**: 2026-12-30
- **Authors**: Aveto Core

## Context

Multi-agent development environments (ADEs) multiply code generation throughput by an order of magnitude, but verification remains stuck in manual `git diff` review. Tool calls reporting `success: true` frequently mask broken UI layouts, subtle contract regressions, or test-cheating (Reward Hacking).

To decouple **Generation** from **Verification**, Aveto defines two open, machine-verifiable JSON protocols:

1. **Behavioral Proof Bundle (`schemas/proof-bundle.schema.json`)**: Produced by `@aveto/sandbox`, `@aveto/slicer`, `@aveto/proof-bundle`, and `@aveto/verifier` for every candidate branch.
2. **Point-and-Fix Payload (`schemas/point-and-fix.schema.json`)**: Produced by `@aveto/studio` when a reviewer annotates an issue, and pushed via `@aveto/mcp-server` back to upstream coding agents.

## Design Invariants

1. **Deterministic Backbone**: Changed files, AST slices, test diffs, pixel diffs, and security/anti-cheating gates MUST be produced deterministically. LLM judgments are additive audit signals, never a substitute for deterministic checks.
2. **PED (Separation of Computation & Consequence)**: A bundle with any failing `blocking` gate MUST resolve to `verdict: "red"` and lock merge/deploy actions until fixed or explicitly overridden with an audited reason.
3. **High-Signal Pushback**: Every `PointAndFixPayload` MUST carry machine-locatable pointers (file path + AST symbol and/or route + DOM selector + screenshot bounding box) so the upstream agent can fix the root cause without guessing.

## Next Steps

- Implement strict TypeScript types and validators in `packages/core`.
- Implement the local dual-branch Playwright + test telemetry collector in `packages/proof-bundle` for `v0.1`.
