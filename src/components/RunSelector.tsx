import { useRun } from "../context/RunContext";

export default function RunSelector() {
  const { runs, selectedRunId, setSelectedRunId } = useRun();

  return (
    <div className="flex items-center gap-3">
      <label className="text-xs text-slate-500">Run</label>
      <select
        value={selectedRunId ?? ""}
        onChange={(e) => setSelectedRunId(e.target.value)}
        className="rounded-md border border-slate-200 bg-white px-2 py-1 text-sm text-slate-700"
      >
        {runs.map((r) => (
          <option key={r.id} value={r.id}>
            {r.release ?? r.id} — {r.environment}
          </option>
        ))}
      </select>
    </div>
  );
}
