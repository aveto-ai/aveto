<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/brand/aveto-lockup-white.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./assets/brand/aveto-lockup-black.svg" />
    <img alt="Aveto — Agent Verification Environment (AVE)" src="./assets/brand/aveto-lockup-black.svg" width="320" />
  </picture>
</p>

<h3 align="center">The Open-Source Agent Verification Environment (AVE)</h3>

> **IDE** helps you write code.  
> **ADE** orchestrates AI agents to generate 2,000 lines of code in 10 minutes.  
> **AVE** turns 2,000 lines of unfamiliar AI code into **2-minute verifiable proof** — so you can merge and ship with confidence.

[![License](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](./LICENSE)
[![Status](https://img.shields.io/badge/Status-v0.1_In_Active_Development-orange.svg)](./ROADMAP.md)
[![Stack](https://img.shields.io/badge/Stack-TypeScript_%7C_Playwright_%7C_MCP_%7C_Tree--sitter-3178C6.svg)](./docs/architecture.md)
[![Development Plan](https://img.shields.io/badge/Plan-Stage_Gate_Roadmap-111111.svg)](./docs/development-plan.md)

---

## Why AVE? / 为什么需要代理验收环境？

Every coding agent tool call can return `success: true` while the actual product is visually broken, silently regressed, or passing only because the agent weakened a test assertion.

In the era of multi-agent software engineering (**IDE → ADE → AVE**), **generation is abundant; verification is the bottleneck**.

**Aveto** sits right after your coding agents (Orca, Claude Code, Codex, Cursor, etc.) as an automated quality inspection workshop, behavioral proof packer, and 2-minute human sign-off studio:

1. **Never trust `"tests passed"` blindly** — run changes inside a deterministic, isolated verification sandbox.
2. **Review proof, not 2,000 lines of alphabetical `git diff`** — inspect AST-sliced semantic risk cards, visual UI diffs, API schema diffs, and replayable traces.
3. **Catch Reward Hacking & Test Cheating** — automatically flag deleted/weakened assertions, hardcoded mocks, and out-of-scope edits before any human ever looks.
4. **Point-and-Fix Loop via MCP** — annotate a broken screenshot or risk card once; Aveto compiles a high-signal fix bundle and pushes it directly back to your upstream agent until every gate turns green.
5. **Compounding Verification Memory** — turn every human rejection into a permanent regression test and repository guardrail (`AGENTS.md` / `harness.yaml`).

---

## Architecture: The 6 Pillars of Aveto

See the full design in [`docs/architecture.md`](./docs/architecture.md).

| # | Pillar | Package | What It Solves |
| :-: | :--- | :--- | :--- |
| **1** | **Semantic Diff & Slicing** | `packages/slicer` | Deterministic Tree-sitter AST + Call Graph clustering into 3–5 risk-ranked semantic cards |
| **2** | **Verification Sandbox** | `packages/sandbox` | Isolated execution (`git worktree` + Docker for local V1; Firecracker/gVisor + CoW + eBPF for cloud V2) |
| **3** | **Behavioral Proof Bundle** | `packages/proof-bundle` | Machine-verifiable evidence: Playwright/CDP visual & DOM diffs, API/DB schema diffs, telemetry, trace replay |
| **4** | **Adversarial Verifier & Harness** | `packages/verifier` | Anti-Test-Cheating Gate (Reward Hacking detection), Semgrep/Gitleaks deterministic gates, zero-context Spec-to-Code audit |
| **5** | **Review Studio & Point-and-Fix** | `packages/studio` & `packages/mcp-server` | Risk-based 2-minute sign-off UI + structured MCP feedback pushed back to Orca / Claude Code / Codex |
| **6** | **Verification Memory Flywheel** | `packages/memory` | One-click promotion of rejections into regression tests + `AGENTS.md` / `harness.yaml` rules |

---

## Core Schemas (Protocol-First)

Aveto is built **schema-first** so any ADE, CI runner, or coding agent can produce and consume verification artifacts cleanly:

- [`schemas/proof-bundle.schema.json`](./schemas/proof-bundle.schema.json) — Machine-verifiable Behavioral Proof Bundle
- [`schemas/point-and-fix.schema.json`](./schemas/point-and-fix.schema.json) — Structured Point-and-Fix Feedback Payload
- [`schemas/harness.schema.json`](./schemas/harness.schema.json) — Declarative Repository Verification Harness (`harness.yaml`)

---

## Monorepo Layout

```text
aveto/
├── docs/                  # Architecture blueprint & RFCs
├── schemas/               # JSON Schemas for Proof Bundles, Point-and-Fix, and Harness
├── packages/
│   ├── core/              # Shared TypeScript types & schema validators
│   ├── cli/               # `aveto verify` / `aveto review` CLI
│   ├── slicer/            # Module 1: AST & Call Graph semantic diff slicer
│   ├── sandbox/           # Module 2: git worktree + Docker isolated sandbox
│   ├── proof-bundle/      # Module 3: Playwright/CDP visual diff, contract & trace bundler
│   ├── verifier/          # Module 4: Anti-test-cheating & independent red-team verifier
│   ├── studio/            # Module 5: 2-minute human sign-off Review Studio UI
│   ├── mcp-server/        # Module 5: MCP server for upstream coding agent fix loops
│   └── memory/            # Module 6: Verification memory & eval flywheel
└── examples/              # Seeded failure demos (UI overflow, test-cheating agent)
```

---

## Roadmap

We build Aveto in public and dogfood Aveto on its own PRs from `v0.1`:

- **v0.1** — Local Sandbox (`git worktree` + Docker) + Minimal Behavioral Proof Bundle (Playwright visual diff + test telemetry)
- **v0.2** — Tree-sitter Semantic Slicer + Anti-Test-Cheating Gate + Deterministic PED Guardrails
- **v0.3** — Review Studio (2-minute triage UI) + Point-and-Fix MCP Server loop
- **v0.4** — Verification Memory Flywheel (rejection → regression test + `AGENTS.md` / `harness.yaml`)

Read the full milestone plan in [`ROADMAP.md`](./ROADMAP.md).

---

## License

Apache License 2.0 — see [`LICENSE`](./LICENSE).
