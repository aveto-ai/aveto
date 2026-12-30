export type RiskLevel = "low" | "medium" | "high";
export type Verdict = "green" | "yellow" | "red";

export type SliceCategory =
  | "core-logic"
  | "data-schema"
  | "api-contract"
  | "ui-style"
  | "tests"
  | "config"
  | "chore";

export interface SemanticSlice {
  id: string;
  title: string;
  risk: RiskLevel;
  category: SliceCategory;
  files: string[];
  symbols?: string[];
  impactedCallers?: string[];
  linesAdded?: number;
  linesRemoved?: number;
}

export type GateKind =
  | "anti-test-cheating"
  | "unit-tests"
  | "visual-diff"
  | "api-contract"
  | "db-migration"
  | "security-sast"
  | "secret-scan"
  | "protected-path"
  | "spec-verifier";

export type GateStatus = "pass" | "warn" | "fail" | "skipped";

export interface GateFinding {
  severity: "info" | "warn" | "error" | "critical";
  summary: string;
  file?: string;
  line?: number;
  ruleId?: string;
}

export interface VerificationGate {
  id: string;
  kind: GateKind;
  blocking: boolean;
  status: GateStatus;
  message?: string;
  findings?: GateFinding[];
}

export interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface VisualDiffEvidence {
  route: string;
  viewport?: string;
  baseImage: string;
  headImage: string;
  diffImage?: string;
  diffRatio: number;
  anomalies?: Array<{
    label: string;
    selector?: string;
    bbox?: BoundingBox;
  }>;
}

export interface ContractDiffEvidence {
  endpoint: string;
  method?: string;
  breaking: boolean;
  summary?: string;
}

export interface VerificationTelemetry {
  testsPassed?: number;
  testsFailed?: number;
  testsSkipped?: number;
  coverageDeltaPct?: number;
  bundleSizeDeltaBytes?: number;
  durationMs?: number;
  tokensUsed?: number;
}

export interface TraceArtifact {
  kind: "playwright-trace" | "terminal-log" | "network-har";
  path: string;
  label?: string;
}

export interface ProofBundle {
  schemaVersion: "0.1.0";
  bundleId: string;
  createdAt: string;
  repo: {
    name?: string;
    baseRef: string;
    headRef: string;
    baseSha: string;
    headSha: string;
    specRef?: string;
  };
  verdict: Verdict;
  summary?: string;
  slices: SemanticSlice[];
  gates: VerificationGate[];
  evidence: {
    visualDiffs?: VisualDiffEvidence[];
    contractDiffs?: ContractDiffEvidence[];
    telemetry?: VerificationTelemetry;
    traces?: TraceArtifact[];
  };
}

export interface PointAndFixAnnotation {
  id: string;
  severity: "blocker" | "major" | "minor";
  comment: string;
  sliceId?: string;
  codeLocation?: {
    file?: string;
    symbol?: string;
    startLine?: number;
    endLine?: number;
  };
  visualContext?: {
    route?: string;
    screenshotPath?: string;
    domSelector?: string;
    bbox?: BoundingBox;
  };
  failureLogs?: string[];
}

export interface PointAndFixPayload {
  schemaVersion: "0.1.0";
  feedbackId: string;
  bundleId: string;
  createdAt: string;
  targetAgent: string;
  specExcerpt?: string;
  promoteToGuardrail?: boolean;
  annotations: PointAndFixAnnotation[];
}

export interface HarnessConfig {
  version: "0.1";
  sandbox: {
    driver: "worktree-docker" | "worktree-local" | "firecracker" | "gvisor";
    image?: string;
    networkPolicy?: "deny-all" | "allowlist" | "open";
    allowedEnv?: string[];
  };
  protectedPaths?: string[];
  visual?: {
    startCommand?: string;
    baseUrl?: string;
    routes?: string[];
    maxDiffRatio?: number;
  };
  gates: {
    antiTestCheating?: boolean;
    secretScan?: boolean;
    sast?: boolean;
    testCommand?: string;
    typecheckCommand?: string;
    specVerifier?: {
      enabled?: boolean;
      heterogeneousModel?: string;
    };
  };
}

/**
 * Deterministic PED (Separation of Computation & Consequence) verdict resolver.
 * Any failing blocking gate locks the merge with a "red" verdict.
 */
export function computeVerdict(
  gates: VerificationGate[],
  slices: SemanticSlice[],
): Verdict {
  const hasBlockingFailure = gates.some(
    (gate) => gate.blocking && gate.status === "fail",
  );
  if (hasBlockingFailure) {
    return "red";
  }

  const hasWarningOrHighRisk =
    gates.some((gate) => gate.status === "fail" || gate.status === "warn") ||
    slices.some((slice) => slice.risk === "high");

  return hasWarningOrHighRisk ? "yellow" : "green";
}
