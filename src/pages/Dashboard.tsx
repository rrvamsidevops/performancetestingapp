import { PERFORMANCE_STAGES } from "../data/performanceStages";
import StageCard from "../components/StageCard";
import { useRun } from "../context/RunContext";
import { ArrowUp, ArrowDown } from "lucide-react";


export default function Dashboard() {
  const { selectedRun, baselineRun } = useRun();
  // removed phase strip selection state when reverting layout
  // const [selectedPhase, setSelectedPhase] = useState<string | null>(null);
  const completedStages = PERFORMANCE_STAGES.filter((s) => s.status === "Complete").length;
  const activeStages = PERFORMANCE_STAGES.filter((s) => s.status === "Active").length;
  const totalProgress = Math.round(
    PERFORMANCE_STAGES.reduce((sum, s) => sum + s.progress, 0) / PERFORMANCE_STAGES.length
  );

  return (
    <div className="p-6 lg:p-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-slate-900">Performance Testing Dashboard</h1>
        <p className="mt-2 text-slate-600">
          Track all seven phases of the performance testing lifecycle
        </p>
      </div>

      {selectedRun && (
        <div className="mb-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="glass-panel rounded-2xl p-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Selected Run</p>
              <p className="mt-2 text-sm text-slate-700">{selectedRun.release} • {selectedRun.environment}</p>
              <p className="mt-3 text-xs text-slate-500">Executed at {new Date(selectedRun.executedAt).toLocaleString()}</p>
            </div>

            <div className="glass-panel rounded-2xl p-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Throughput</p>
              <p className="mt-3 text-3xl font-semibold text-slate-900">{selectedRun.aggregatedMetrics.throughput} r/s</p>
              <p className="mt-2 text-sm text-slate-600">Errors: {selectedRun.aggregatedMetrics.errors}</p>
            </div>

            <div className="glass-panel rounded-2xl p-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Latency (p50/p90)</p>
              <p className="mt-3 text-3xl font-semibold text-slate-900">{selectedRun.aggregatedMetrics.latency.p50} / {selectedRun.aggregatedMetrics.latency.p90} ms</p>
              <p className="mt-2 text-sm text-slate-600">Aggregated</p>
            </div>
          </div>

          {/* Delta KPIs vs baseline */}
          {baselineRun && (
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {/* Throughput delta */}
              {(() => {
                const base = baselineRun.aggregatedMetrics.throughput || 1;
                const delta = Math.round(((selectedRun.aggregatedMetrics.throughput - base) / base) * 100);
                const isBad = delta < 0;
                return (
                  <div className="glass-panel rounded-2xl p-4 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Throughput Δ</p>
                      <p className="mt-2 text-lg font-semibold text-slate-900">{delta}%</p>
                      <p className="mt-1 text-xs text-slate-500">vs baseline ({baselineRun.release})</p>
                    </div>
                    <div className={`rounded-full p-2 ${isBad ? 'bg-rose-50' : 'bg-emerald-50'}`}>
                      {isBad ? <ArrowDown className="h-5 w-5 text-rose-600" /> : <ArrowUp className="h-5 w-5 text-emerald-600" />}
                    </div>
                  </div>
                );
              })()}

              {/* Errors delta */}
              {(() => {
                const baseErr = baselineRun.aggregatedMetrics.errors || 0;
                const deltaErr = selectedRun.aggregatedMetrics.errors - baseErr;
                const isBad = deltaErr > 0;
                return (
                  <div className="glass-panel rounded-2xl p-4 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Errors Δ</p>
                      <p className="mt-2 text-lg font-semibold text-slate-900">{deltaErr >= 0 ? `+${deltaErr}` : deltaErr}</p>
                      <p className="mt-1 text-xs text-slate-500">vs baseline</p>
                    </div>
                    <div className={`rounded-full p-2 ${isBad ? 'bg-rose-50' : 'bg-emerald-50'}`}>
                      {isBad ? <ArrowDown className="h-5 w-5 text-rose-600" /> : <ArrowUp className="h-5 w-5 text-emerald-600" />}
                    </div>
                  </div>
                );
              })()}

              {/* Latency p90 delta */}
              {(() => {
                const baseLat = baselineRun.aggregatedMetrics.latency.p90 || 1;
                const deltaLat = Math.round(((selectedRun.aggregatedMetrics.latency.p90 - baseLat) / baseLat) * 100);
                const isBad = deltaLat > 0; // higher latency is bad
                return (
                  <div className="glass-panel rounded-2xl p-4 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Latency p90 Δ</p>
                      <p className="mt-2 text-lg font-semibold text-slate-900">{deltaLat}%</p>
                      <p className="mt-1 text-xs text-slate-500">vs baseline</p>
                    </div>
                    <div className={`rounded-full p-2 ${isBad ? 'bg-rose-50' : 'bg-emerald-50'}`}>
                      {isBad ? <ArrowUp className="h-5 w-5 text-rose-600" /> : <ArrowDown className="h-5 w-5 text-emerald-600" />}
                    </div>
                  </div>
                );
              })()}
            </div>
          )}
        </div>
      )}

      {/* Stats */}
      <div className="mb-8 grid gap-6 sm:grid-cols-3">
        <div className="glass-panel rounded-2xl p-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Total Progress
          </p>
          <p className="mt-3 text-3xl font-semibold text-slate-900">{totalProgress}%</p>
          <p className="mt-2 text-sm text-slate-600">Across all phases</p>
        </div>
        <div className="glass-panel rounded-2xl p-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Active Phases
          </p>
          <p className="mt-3 text-3xl font-semibold text-sky-600">{activeStages}</p>
          <p className="mt-2 text-sm text-slate-600">Currently in progress</p>
        </div>
        <div className="glass-panel rounded-2xl p-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Completed
          </p>
          <p className="mt-3 text-3xl font-semibold text-emerald-600">{completedStages}</p>
          <p className="mt-2 text-sm text-slate-600">Phases finished</p>
        </div>
      </div>

      {/* Stage Cards Grid */}
      <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {PERFORMANCE_STAGES.map((stage) => (
          <StageCard key={stage.id} stage={stage} />
        ))}
      </div>
    </div>
  );
}
