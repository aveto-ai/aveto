# AGENTS.md — Aveto Repository Guardrails

This file defines non-negotiable engineering and verification rules for AI coding agents and human contributors working on **Aveto**.

## Core Philosophy (PED: Separation of Computation & Consequence)
- **Generation is untrusted until verified.** Never claim a task is complete based solely on tool exit codes or static assumptions.
- **Deterministic first, LLM second.** Structural facts (AST slices, changed files, protected paths, test diffs, visual pixel diffs) MUST be computed deterministically. LLMs may summarize, label, or audit against specs — never omit files or override failing deterministic gates.

## Anti-Test-Cheating Rules (Hard Red Gates)
1. **Never weaken, skip, or delete existing assertions or tests** to make a check pass (`test.skip`, `it.skip`, loosening matchers, mocking out the module under test).
2. **Never hardcode expected outputs** for specific test inputs.
3. If an existing test fails because of an intentional spec change, explain the spec delta explicitly in the PR description and obtain human sign-off.

## Schema & Protocol Discipline
- `schemas/*.schema.json` are the **single source of truth** for Aveto's cross-package data contracts.
- Any breaking change to `proof-bundle.schema.json`, `point-and-fix.schema.json`, or `harness.schema.json` requires a matching RFC under `docs/rfcs/` and updated TypeScript types in `packages/core`.

## Protected Paths (High-Risk Review Required)
Changes touching the following paths automatically elevate review risk to `high`:
- `schemas/`
- `packages/sandbox/`
- `packages/verifier/`
- `AGENTS.md`
- `harness.yaml`

## Verification Before Merge
Before opening or updating a PR:
1. Run `pnpm typecheck` and `pnpm build`.
2. Ensure zero leaked secrets or hardcoded credentials.
3. Attach behavioral proof (test output, CLI output, or screenshots/traces for UI changes).
