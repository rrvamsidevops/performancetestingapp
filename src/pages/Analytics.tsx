import { TrendingUp, Clock, Target, AlertCircle } from "lucide-react";

export default function Analytics() {
  return (
    <div className="p-6 lg:p-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-slate-900">Performance Analytics</h1>
        <p className="mt-2 text-slate-600">
          Track metrics, trends, and insights across all testing phases
        </p>
      </div>

      {/* Key Metrics */}
      <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="glass-panel rounded-2xl p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100">
              <TrendingUp className="h-6 w-6 text-emerald-600" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500">Success Rate</p>
              <p className="text-2xl font-semibold text-slate-900">94.2%</p>
            </div>
          </div>
          <p className="mt-3 text-xs text-emerald-600">↑ 5.3% from last cycle</p>
        </div>

        <div className="glass-panel rounded-2xl p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-100">
              <Clock className="h-6 w-6 text-sky-600" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500">Avg Cycle Time</p>
              <p className="text-2xl font-semibold text-slate-900">14 days</p>
            </div>
          </div>
          <p className="mt-3 text-xs text-sky-600">↓ 2 days improvement</p>
        </div>

        <div className="glass-panel rounded-2xl p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-100">
              <Target className="h-6 w-6 text-amber-600" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500">Test Coverage</p>
              <p className="text-2xl font-semibold text-slate-900">87%</p>
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-600">Target: 90%</p>
        </div>

        <div className="glass-panel rounded-2xl p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-100">
              <AlertCircle className="h-6 w-6 text-rose-600" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500">Issues Found</p>
              <p className="text-2xl font-semibold text-slate-900">23</p>
            </div>
          </div>
          <p className="mt-3 text-xs text-rose-600">8 critical</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Phase Completion Trend */}
        <div className="glass-panel rounded-3xl p-8">
          <h2 className="text-xl font-semibold text-slate-900">Phase Completion Trend</h2>
          <p className="mt-2 text-sm text-slate-600">Progress over the past 30 days</p>
          <div className="mt-8 flex h-64 items-end justify-around gap-2">
            {[65, 72, 68, 85, 78, 90, 88].map((height, idx) => (
              <div key={idx} className="flex flex-1 flex-col items-center">
                <div
                  className="w-full rounded-t-lg bg-gradient-to-t from-sky-400 to-sky-500"
                  style={{ height: `${height}%` }}
                />
                <span className="mt-2 text-xs text-slate-500">W{idx + 1}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Resource Allocation */}
        <div className="glass-panel rounded-3xl p-8">
          <h2 className="text-xl font-semibold text-slate-900">Resource Allocation</h2>
          <p className="mt-2 text-sm text-slate-600">Team member distribution by phase</p>
          <div className="mt-8 space-y-4">
            {[
              { phase: "Scripting", percentage: 35, color: "bg-sky-500" },
              { phase: "Execution", percentage: 28, color: "bg-emerald-500" },
              { phase: "Analysis", percentage: 22, color: "bg-amber-500" },
              { phase: "Planning", percentage: 15, color: "bg-violet-500" },
            ].map((item) => (
              <div key={item.phase}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-700">{item.phase}</span>
                  <span className="font-semibold text-slate-900">{item.percentage}%</span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="mt-8 glass-panel rounded-3xl p-8">
        <h2 className="text-xl font-semibold text-slate-900">Recent Activity</h2>
        <div className="mt-6 space-y-4">
          {[
            {
              action: "Performance Test Plan approved",
              user: "Sarah Johnson",
              time: "2 hours ago",
            },
            { action: "7 test scripts reviewed", user: "Emily Rodriguez", time: "4 hours ago" },
            {
              action: "Workload scenario updated",
              user: "David Park",
              time: "Yesterday",
            },
            { action: "Test execution completed", user: "Michael Chen", time: "2 days ago" },
          ].map((activity, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4"
            >
              <div>
                <p className="font-medium text-slate-900">{activity.action}</p>
                <p className="text-sm text-slate-600">by {activity.user}</p>
              </div>
              <span className="text-sm text-slate-500">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
