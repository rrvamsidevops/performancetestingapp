import { Link } from "react-router-dom";
import { ArrowRight, Info } from "lucide-react";
import type { LifecycleStage, LifecycleStatus } from "../data/performanceStages";
import { useRun } from "../context/RunContext";
import Sparkline from "./Sparkline";

const STATUS_STYLES: Record<LifecycleStatus, { pill: string; bar: string }> = {
  Complete: {
    pill: "bg-emerald-50 text-emerald-700 border border-emerald-100",
    bar: "from-emerald-400 to-emerald-500",
  },
  Active: {
    pill: "bg-sky-50 text-sky-700 border border-sky-100",
    bar: "from-sky-400 to-sky-500",
  },
  Queued: {
    pill: "bg-amber-50 text-amber-700 border border-amber-100",
    bar: "from-amber-400 to-amber-500",
  },
  Pending: {
    pill: "bg-slate-100 text-slate-600 border border-slate-200",
    bar: "from-slate-300 to-slate-400",
  },
};

interface StageCardProps {
  stage: LifecycleStage;
}

export default function StageCard({ stage }: StageCardProps) {
  const styles = STATUS_STYLES[stage.status];
  const { selectedRun, baselineRun } = useRun();
  const stageRun = selectedRun?.stages?.find((s) => s.stageId === stage.id);
  const baselineStage = baselineRun?.stages?.find((s) => s.stageId === stage.id);

  const throughputHealth = (() => {
    if (!stageRun) return "neutral";
    if (stageRun.metrics.errors && stageRun.metrics.errors > 0) return "bad";
    if (baselineStage && baselineStage.metrics.throughput) {
      const base = baselineStage.metrics.throughput;
      if (stageRun.metrics.throughput < base * 0.9) return "bad"; // dropped >10%
    }
    return "good";
  })();

  const throughputClass = throughputHealth === "bad" ? "text-rose-600" : throughputHealth === "good" ? "text-emerald-600" : "text-slate-700";

  return (
    <article className="glass-panel flex h-full flex-col rounded-3xl p-6 shadow-lg transition-transform hover:scale-[1.02]">
      <div className="flex items-start justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">
            Phase {stage.id}
          </span>
          <h4 className="mt-3 text-xl font-semibold text-slate-900">{stage.title}</h4>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${styles.pill}`}>
          {stage.status}
        </span>
      </div>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">{stage.description}</p>

      {stageRun && (
        <div className="mt-3 flex items-center justify-between gap-4 text-sm">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500">Throughput</span>
              <span title="Numbers shown are for the selected run" aria-hidden>
                <Info className="h-4 w-4 text-slate-400" />
              </span>
            </div>
            <div className={`font-semibold ${throughputClass}`}>{stageRun.metrics.throughput} r/s</div>
          </div>
          <div>
            <span className="text-xs text-slate-500">Latency (p50)</span>
            <div className="font-semibold text-slate-700">{stageRun.metrics.latency.p50} ms</div>
          </div>
          <div>
            <span className="text-xs text-slate-500">Errors</span>
            <div className="font-semibold text-slate-700">{stageRun.metrics.errors}</div>
          </div>
          <div className="flex items-center">
            {stageRun.metrics.history && <Sparkline data={stageRun.metrics.history} />}
          </div>
        </div>
      )}
      <div className="mt-6 space-y-3">
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className={`h-full rounded-full bg-gradient-to-r ${styles.bar}`}
            style={{ width: `${stage.progress}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span className="font-medium">{stage.accountability}</span>
          <span>{stage.dueDate}</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-slate-700">{stage.signal}</span>
          <span className="font-semibold text-slate-700">
            {stage.progress}%
            {stageRun && (
              <span className="ml-2 text-xs font-medium text-slate-500">• {stageRun.metrics.throughput} r/s</span>
            )}
          </span>
        </div>
      </div>
      <div className="mt-4 rounded-xl bg-slate-50 p-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Deliverable</p>
        <p className="mt-1 text-xs text-slate-700">{stage.deliverable}</p>
      </div>
      <Link
        to={`/stage/${stage.id}`}
        className="mt-4 flex items-center justify-center gap-2 rounded-full bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
      >
        View Details <ArrowRight className="h-4 w-4" />
      </Link>
    </article>
  );
}
