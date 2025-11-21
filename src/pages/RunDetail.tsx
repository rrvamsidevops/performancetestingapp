import { useParams, Link } from "react-router-dom";
import SAMPLE_RUNS from "../data/testRuns";

export default function RunDetail() {
  const { id } = useParams();
  const run = SAMPLE_RUNS.find((r) => r.id === id);

  if (!run) {
    return (
      <div className="p-6">
        <h2 className="text-xl font-semibold">Run not found</h2>
        <p className="mt-2 text-sm text-slate-500">No performance test run found for id: {id}</p>
        <Link to="/runs" className="mt-4 inline-block text-sm text-sky-600 hover:underline">Back to runs</Link>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">{run.release ?? run.id}</h2>
          <p className="text-sm text-slate-500">{run.environment} • {new Date(run.executedAt).toLocaleString()}</p>
        </div>
        <div className="text-right">
          <div className="text-sm font-semibold">{run.aggregatedMetrics.throughput} r/s</div>
          <div className="text-xs text-slate-500">Errors: {run.aggregatedMetrics.errors}</div>
        </div>
      </div>

      <section className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="glass-panel p-4">
          <h3 className="font-semibold">Aggregated Metrics</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            <li>Throughput: {run.aggregatedMetrics.throughput} req/s</li>
            <li>Errors: {run.aggregatedMetrics.errors}</li>
            <li>Latency (p50/p90/p95): {run.aggregatedMetrics.latency.p50} / {run.aggregatedMetrics.latency.p90} / {run.aggregatedMetrics.latency.p95 ?? "-"} ms</li>
          </ul>
        </div>

        <div className="glass-panel p-4">
          <h3 className="font-semibold">Artifacts</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {run.artifacts?.map((a) => (
              <li key={a.name}><a className="text-sky-600 hover:underline" href={a.url}>{a.name}</a></li>
            ))}
            {!run.artifacts?.length && <li className="text-slate-500">No artifacts</li>}
          </ul>
        </div>
      </section>

      <section className="mt-6">
        <h3 className="text-lg font-semibold">Stage metrics</h3>
        <div className="mt-3 grid gap-3">
          {run.stages?.map((s) => (
            <div key={s.stageId} className="glass-panel p-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Stage {s.stageId}</div>
                  <div className="text-xs text-slate-500">{s.metrics.name}</div>
                </div>
                <div className="text-sm text-slate-700">{s.metrics.throughput} r/s</div>
              </div>
            </div>
          ))}
          {!run.stages?.length && <div className="text-sm text-slate-500">No stage metrics available</div>}
        </div>
      </section>
    </div>
  );
}
