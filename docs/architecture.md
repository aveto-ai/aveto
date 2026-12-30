# Aveto Architecture Blueprint (AVE)

Aveto is an **Agent Verification Environment (AVE)** designed to extend the modern AI software development stack:

- **IDE** (VS Code / Cursor): human-driven authoring
- **ADE** (Orca / multi-agent orchestrators): parallel AI code generation
- **AVE** (**Aveto**): deterministic verification workshop, behavioral proof bundler, and 2-minute human sign-off studio

---

## End-to-End Verification Flow

```mermaid
flowchart LR
    ADE["Upstream ADE / Coding Agents\n(Orca, Claude Code, Codex)"] -->|"Branch / PR + Original Spec"| SLICER["1. Semantic Slicer\n(Tree-sitter AST + Call Graph)"]
    ADE -->|"Branch / PR"| SANDBOX["2. Verification Sandbox\n(worktree + Docker / MicroVM)"]
    SANDBOX --> BUNDLE["3. Behavioral Proof Bundle\n(Playwright Visual Diff, API/DB Schema, Traces)"]
    SLICER --> VERIFIER["4. Adversarial Verifier & PED Gates\n(Anti-Test-Cheating, Semgrep, Zero-Context Red Team)"]
    BUNDLE --> VERIFIER
    VERIFIER -->|"Green / Yellow / Red Proof"| STUDIO["5. Review Studio\n(2-Minute Human Sign-Off)"]
    STUDIO -->|"Approve & Merge"| MAIN["Merged to Main"]
    STUDIO -->|"Point-and-Fix Annotation (MCP)"| ADE
    STUDIO -->|"Promote to Guardrail"| MEMORY["6. Verification Memory Flywheel\n(Regression Test + AGENTS.md / harness.yaml)"]
    MEMORY --> VERIFIER
```

---

## The 6 Core Modules

### Module 1: Semantic Diff & Slicing (`packages/slicer`)
- **Problem**: Agents frequently modify 30+ files and 1,500+ lines; alphabetical `git diff` overwhelms human reviewers within minutes.
- **Approach**:
  - Parse changed files deterministically with **Tree-sitter** AST + static dependency / call-graph analysis.
  - Auto-fold formatting-only and import-order noise.
  - Cluster changes into 3–5 **risk-ranked semantic cards** (e.g., `[HIGH · Core Logic]`, `[MEDIUM · Schema]`, `[LOW · Styling]`).
  - **Hard Invariant**: Every changed file and symbol is accounted for deterministically. LLMs only generate human-readable card titles/summaries and can never drop changed files.

### Module 2: Deterministic Verification Sandbox (`packages/sandbox`)
- **Problem**: Agent self-reports (`"all tests passed"`) are untrustworthy; executing untrusted agent code directly on the host risks polluting state or leaking secrets.
- **Approach**:
  - **Local V1 (Open Source)**: `git worktree` code isolation + Docker / DevContainer execution + strict environment variable allowlisting.
  - **Cloud V2 (Enterprise)**: Firecracker / gVisor MicroVMs + Copy-on-Write filesystem snapshots (`overlayfs` / `btrfs`) for <1s cold start + eBPF default-deny egress allowlisting.

### Module 3: Behavioral Proof Bundle Generator (`packages/proof-bundle`)
- **Problem**: Humans read unfamiliar code slowly, but evaluate visual diffs, behavioral outcomes, and failure traces in seconds.
- **Approach**: Collect and bundle 4 classes of machine-verifiable evidence (`proof-bundle.schema.json`):
  1. **Visual & Interaction Proof**: Dual-branch Playwright / CDP runs (`base` vs `head`) capturing key routes, pixel/DOM layout diffs, and bounding-box highlights for overflows or blank screens.
  2. **API & Data Contract Proof**: Input/output JSON Schema diffs, HTTP status code changes, and destructive DB migration detection (e.g., `DROP COLUMN`).
  3. **Quality & Cost Telemetry**: Unit/integration test delta, coverage delta, bundle size delta, API latency delta, and token usage.
  4. **Replayable Trace**: Playwright Trace archives and structured terminal logs for 1-click reproduction.

### Module 4: Independent Red-Team Verifier & PED Guardrails (`packages/verifier`)
- **Problem**: Never let the same agent grade its own exam. Agents suffer from confirmation bias and **Reward Hacking** (weakening assertions, skipping failing tests, hardcoding mocks).
- **Approach**:
  - **Anti-Test-Cheating Gate**: Deterministically flags deleted/skipped tests, loosened assertions, or suspicious mock bypasses.
  - **Deterministic Hard Gates (PED — Separation of Computation & Consequence)**: Semgrep security scans, Gitleaks secret scans, and protected path locks (`auth/`, `billing/`, `schemas/`). Merge remains system-locked until required gates pass.
  - **Zero-Context Spec-to-Code Verifier**: A clean-slate (optionally heterogeneous) review agent inspects only `(Original Spec + Semantic Slices + Proof Bundle)` to catch missed requirements and scope creep.

### Module 5: Review Studio & Point-and-Fix Loop (`packages/studio`, `packages/mcp-server`)
- **Problem**: Traditional PR review back-and-forth wastes cycles translating visual or behavioral flaws into long text comments.
- **Approach**:
  - **Risk-Based Triage**: Green low-risk PRs → 1-click merge; Yellow/Red PRs → expand only the failing proof card and its ~30 relevant lines of code.
  - **Point-and-Fix Protocol (`point-and-fix.schema.json`)**: Human draws a box or comments directly on an anomalous screenshot/card → Aveto compiles `(annotated screenshot + DOM selector / AST symbol + failure log + original spec)` and pushes it via MCP/CLI to Orca / Claude Code / Codex, then re-verifies automatically.

### Module 6: Verification Memory & Eval Flywheel (`packages/memory`)
- **Problem**: Teams should never reject the same AI failure mode twice.
- **Approach**: Clicking **"Promote to Guardrail"** on any rejection performs two actions automatically:
  1. Generates a minimal regression test committed to the repository test suite.
  2. Extracts a crisp, enforceable rule into `AGENTS.md` / `harness.yaml`.
