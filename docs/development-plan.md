# Aveto Engineering Development Plan & Stage Gate Plan

This document defines the 6-module engineering roadmap, strict **Stage Gate (Go / No-Go)** criteria, and technical execution sequence for building **Aveto (AVE)**.

---

## Stage Gate Overview (G0 → G5)

| Stage Gate | Target Window | Milestone | Core Deliverable | Hard Go / No-Go Exit Criteria |
| :--- | :--- | :--- | :--- | :--- |
| **G0: Protocol & Foundation** | Week 1 | `v0.0.1` | Repo scaffold, JSON Schemas, `@aveto/core` PED verdict engine | All 3 JSON Schemas valid; `pnpm build && pnpm test` passes cleanly; `harness.yaml` active |
| **G1: Sandbox + Minimal Proof Bundle** | Weeks 2–3 | `v0.1` | `@aveto/sandbox` (worktree + Docker) + `@aveto/proof-bundle` (Playwright dual-branch visual diff) + `aveto verify` CLI | Runs cleanly on `examples/ui-overflow`; catches intentional visual overflow while unit tests pass; outputs valid `proof-bundle.json` + diff PNG + trace |
| **G2: Semantic Slicer + Anti-Cheating Gates** | Weeks 4–6 | `v0.2` | `@aveto/slicer` (Tree-sitter AST + call graph) + `@aveto/verifier` (Anti-Test-Cheating + Semgrep/Gitleaks + zero-context Spec audit) | 0% dropped changed files across 20 test PRs; 100% catch rate on `examples/reward-hacking-tests` (`it.skip`, deleted assertions, hardcoded mocks); merge locked on `red` |
| **G3: Review Studio + Point-and-Fix MCP** | Weeks 7–9 | `v0.3` | `@aveto/studio` (2-minute triage Web UI + screenshot box annotation) + `@aveto/mcp-server` (structured pushback loop) | End-to-end closed loop: human draws box on broken UI → MCP pushes `PointAndFixPayload` to Claude Code / Codex / Orca → agent fixes → Aveto auto-reverifies green |
| **G4: Verification Memory Flywheel** | Weeks 10–12 | `v0.4` | `@aveto/memory` (1-click Promote to Guardrail → regression test + `AGENTS.md` / `harness.yaml`) + Aveto dogfooding on every PR | Re-running the same agent mistake on a fresh branch is deterministically blocked by the auto-generated guardrail |
| **G5: Cloud Enterprise Sandbox (V2)** | Months 4–6 | `v1.0` | Firecracker / gVisor MicroVM snapshots (<1s cold start) + eBPF egress allowlist + Team RBAC & Compliance Audit | Cold start < 1.5s from CoW snapshot; zero host secret leakage under red-team prompt injection tests; first 3–5 design partner teams live |

---

## 6-Module Engineering Specifications

### Module 1: Semantic Diff & Slicing (`@aveto/slicer`)
- **Stack**: TypeScript, `web-tree-sitter` (TS/JS/Python grammars), static import/symbol call-graph builder.
- **Inputs**: `baseSha`, `headSha`, `harness.yaml` (`protectedPaths`).
- **Outputs**: `SemanticSlice[]` (3–5 risk-ranked cards; formatting/import noise folded).
- **Hard Invariant**: Union of `slice.files` MUST equal 100% of `git diff --name-only`.

### Module 2: Verification Sandbox (`@aveto/sandbox`)
- **Stack**: Local V1 (`git worktree` + Dockerode / Docker CLI + env allowlist); Cloud V2 (Firecracker MicroVM + `overlayfs` snapshots + eBPF egress rules).
- **Inputs**: `baseRef`, `headRef`, `HarnessConfig.sandbox`.
- **Outputs**: Isolated workspace paths, clean execution stdout/stderr, scrubbed exit status.

### Module 3: Behavioral Proof Bundle (`@aveto/proof-bundle`)
- **Stack**: Playwright + Chrome DevTools Protocol (CDP), `pixelmatch` / `pngjs`, OpenAPI/Zod schema diff, Playwright Trace zip.
- **Inputs**: Running base & head app instances inside `@aveto/sandbox`.
- **Outputs**: `ProofBundle` directory (`proof-bundle.json`, `visual/*.png`, `traces/*.zip`, `telemetry.json`).

### Module 4: Adversarial Verifier & PED Gates (`@aveto/verifier`)
- **Stack**: AST diff inspector (anti-test-cheating), Semgrep CLI, Gitleaks CLI, heterogeneous LLM client (zero-context Spec-to-Code verifier).
- **Inputs**: `SemanticSlice[]`, raw `git diff`, `ProofBundle.evidence`, original task spec.
- **Outputs**: `VerificationGate[]` + deterministic `computeVerdict()` (`green` / `yellow` / `red`).

### Module 5: Review Studio & Point-and-Fix (`@aveto/studio`, `@aveto/mcp-server`)
- **Stack**: React / Vite / Tailwind (Review Studio UI with HTML5 Canvas bounding-box annotator) + `@modelcontextprotocol/sdk` (MCP Server).
- **Inputs**: `ProofBundle` + human visual/card annotations.
- **Outputs**: `PointAndFixPayload` pushed via MCP/CLI to upstream coding agents + auto-reverify trigger.

### Module 6: Verification Memory Flywheel (`@aveto/memory`)
- **Stack**: Test generator templates (Node test / Vitest / Playwright), deterministic `AGENTS.md` & `harness.yaml` patcher.
- **Inputs**: Rejected `ProofBundle` + resolved `PointAndFixPayload`.
- **Outputs**: Committed regression test PR + updated repository guardrail rule.
