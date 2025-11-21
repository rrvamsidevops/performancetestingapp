import { Link } from "react-router-dom";
import SAMPLE_RUNS, { PerformanceTestRun } from "../data/testRuns";

function RunCard({ run }: { run: PerformanceTestRun }) {
  return (
    <article className="glass-panel p-4">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-semibold">{run.release ?? run.id}</h3>
          <p className="text-xs text-slate-500">{run.environment} • {new Date(run.executedAt).toLocaleString()}</p>
        </div>
        <div className="text-right">
          <div className="text-sm font-semibold">{run.aggregatedMetrics.throughput} r/s</div>
          <div className="text-xs text-slate-500">Errors: {run.aggregatedMetrics.errors}</div>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <Link to={`/runs/${run.id}`} className="text-sm text-slate-700 hover:underline">View details</Link>
        {run.baseline && <span className="text-xs font-medium text-emerald-600">Baseline</span>}
      </div>
    </article>
  );
}

export default function Runs() {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold">Test Runs</h2>
      <p className="mt-2 text-sm text-slate-500">Recent performance test runs (by release / environment)</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SAMPLE_RUNS.map((r) => (
          <RunCard key={r.id} run={r} />
        ))}
      </div>
    </div>
  );
}
