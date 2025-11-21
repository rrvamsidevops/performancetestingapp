export type LatencySummary = {
  p50: number;
  p75?: number;
  p90: number;
  p95?: number;
  p99?: number;
};

export type RunMetric = {
  name: string;
  throughput: number; // req/s
  errors: number;
  latency: LatencySummary;
  detailsUrl?: string; // optional artifact link
  history?: number[]; // throughput over recent runs/time for sparkline
};

export type StageRun = {
  stageId: string;
  metrics: RunMetric;
};

export type PerformanceTestRun = {
  id: string;
  appId?: string;
  release?: string;
  environment?: string;
  executedAt: string; // ISO
  executor?: string;
  status: "Completed" | "Failed" | "Running" | "Queued";
  aggregatedMetrics: {
    throughput: number;
    errors: number;
    latency: LatencySummary;
  };
  stages?: StageRun[];
  artifacts?: { name: string; url: string }[];
  notes?: string;
  tags?: string[];
  baseline?: boolean;
};

export const SAMPLE_RUNS: PerformanceTestRun[] = [
  {
    id: "run_20251121_001",
    appId: "performance-app",
    release: "v1.2.0",
    environment: "staging",
    executedAt: "2025-11-21T14:12:00Z",
    executor: "Jenkins #234",
    status: "Completed",
    aggregatedMetrics: {
      throughput: 1200,
      errors: 0,
      latency: { p50: 120, p90: 450, p95: 600 },
    },
    stages: [
      {
        stageId: "03",
        metrics: {
          name: "Performance Test Design",
          throughput: 300,
          errors: 0,
          latency: { p50: 100, p90: 350, p95: 420 },
          history: [250, 270, 290, 300, 310],
        },
      },
    ],
    artifacts: [{ name: "k6-report", url: "/artifacts/run_20251121_001/k6-report.html" }],
    notes: "Baseline run for release v1.2.0",
    tags: ["baseline", "smoke"],
    baseline: true,
  },
  {
    id: "run_20251122_002",
    appId: "performance-app",
    release: "v1.2.1",
    environment: "staging",
    executedAt: "2025-11-22T10:00:00Z",
    executor: "GitHub Actions #456",
    status: "Completed",
    aggregatedMetrics: {
      throughput: 980,
      errors: 2,
      latency: { p50: 140, p90: 520, p95: 720 },
    },
    stages: [
      {
        stageId: "04",
        metrics: {
          name: "Test Execution",
          throughput: 250,
          errors: 2,
          latency: { p50: 130, p90: 480, p95: 650 },
          history: [300, 290, 280, 260, 250],
        },
      },
    ],
    artifacts: [{ name: "k6-report", url: "/artifacts/run_20251122_002/k6-report.html" }],
    notes: "Regression run after small fixes",
    tags: ["regression"],
    baseline: false,
  },
];

export default SAMPLE_RUNS;
