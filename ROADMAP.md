# Aveto Roadmap

Aveto is developed in public with a strict **dogfooding** rule: starting from `v0.1`, every pull request to `aveto-ai/aveto` must produce a verifiable Proof Bundle.

---

## v0.1 — Local Verification Loop & Minimal Proof Bundle
**Goal:** Run `aveto verify` against any local branch (`main` vs `agent-branch`) and generate a deterministic Behavioral Proof Bundle.

- [ ] **Core Schemas (`@aveto/core`)**: TypeScript types + JSON Schema validation for `ProofBundle`, `PointAndFixPayload`, and `HarnessConfig`.
- [ ] **Local Sandbox (`@aveto/sandbox`)**: `git worktree` isolation + Docker/DevContainer execution with scrubbed environment variables.
- [ ] **Proof Bundle v1 (`@aveto/proof-bundle`)**:
  - Dual-branch Playwright runner capturing side-by-side route screenshots + pixel/DOM layout diffs.
  - Test suite pass/fail delta, console error capture, and Playwright Trace archive.
- [ ] **CLI (`@aveto/cli`)**: `aveto init` and `aveto verify --base main --head <branch>`.
- [ ] **Demo Trap (`examples/ui-overflow`)**: Reproducible demo catching visual text overflow even when unit tests pass.

---

## v0.2 — Semantic Slicing & Anti-Test-Cheating Gates
**Goal:** Replace 2,000-line alphabetical diffs with risk-ranked semantic cards and block AI Reward Hacking deterministically.

- [ ] **Semantic Slicer (`@aveto/slicer`)**:
  - Tree-sitter AST parsing for TypeScript/JavaScript + Python.
  - Deterministic file/function dependency grouping (folding formatting/import-only noise).
  - Risk tagging (`high` / `medium` / `low`) based on protected paths and call-graph blast radius.
- [ ] **Anti-Test-Cheating Gate (`@aveto/verifier`)**:
  - Detect deleted/skipped tests (`it.skip`, `xit`, `pytest.mark.skip`), weakened assertions, and suspicious hardcoded mocks in agent diffs.
- [ ] **Deterministic PED Gates (`@aveto/verifier`)**:
  - Semgrep security scan + Gitleaks secret scan + protected path locks (`auth/`, `billing/`, etc.).
  - Independent zero-context Spec-to-Code red-team reviewer (supports heterogeneous models).

---

## v0.3 — Review Studio & Point-and-Fix MCP Loop
**Goal:** Enable 2-minute human sign-off and single-click structured pushback to upstream coding agents.

- [ ] **Review Studio (`@aveto/studio`)**:
  - Risk-based triage view: 1-click merge for green low-risk changes; focused evidence cards + relevant 30-line diff slice for yellow/red findings.
  - Interactive screenshot canvas for drawing bounding boxes and leaving pinpoint annotations.
- [ ] **Point-and-Fix MCP Server (`@aveto/mcp-server`)**:
  - Package annotated screenshot + DOM selector / AST symbol + failure trace + original spec into a high-signal `PointAndFixPayload`.
  - Push fixes back to Orca, Claude Code, Codex, or any MCP-compatible coding agent, then auto-reverify.

---

## v0.4 — Verification Memory & Eval Flywheel
**Goal:** Never review the same AI mistake twice.

- [ ] **Verification Memory (`@aveto/memory`)**:
  - One-click **"Promote to Guardrail"** on any human rejection.
  - Auto-generate minimal regression tests and append concise, verifiable rules to `AGENTS.md` and `harness.yaml`.
- [ ] **Cloud Enterprise Exploration (v1.0 prep)**:
  - Firecracker / gVisor MicroVM snapshots (overlayfs/btrfs <1s cold start) and eBPF egress allowlisting.
