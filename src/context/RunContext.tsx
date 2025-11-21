import React, { createContext, useContext, useState } from "react";
import SAMPLE_RUNS, { PerformanceTestRun } from "../data/testRuns";

type RunContextType = {
  runs: PerformanceTestRun[];
  selectedRunId: string | null;
  setSelectedRunId: (id: string | null) => void;
  selectedRun?: PerformanceTestRun;
  baselineRun?: PerformanceTestRun | null;
};

const RunContext = createContext<RunContextType | undefined>(undefined);

export const RunProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const runs = SAMPLE_RUNS;
  const [selectedRunId, setSelectedRunId] = useState<string | null>(runs[0]?.id ?? null);
  const selectedRun = runs.find((r) => r.id === selectedRunId);
  const baselineRun = runs.find((r) => r.baseline) ?? null;

  return (
    <RunContext.Provider value={{ runs, selectedRunId, setSelectedRunId, selectedRun, baselineRun }}>
      {children}
    </RunContext.Provider>
  );
};

export function useRun() {
  const ctx = useContext(RunContext);
  if (!ctx) throw new Error("useRun must be used within RunProvider");
  return ctx;
}

export default RunContext;
