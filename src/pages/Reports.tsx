import { FileText, Download, Calendar } from "lucide-react";

type Report = {
  id: string;
  title: string;
  phase: string;
  date: string;
  author: string;
  status: "Draft" | "Published";
};

const MOCK_REPORTS: Report[] = [
  {
    id: "1",
    title: "Performance Testing Risk Assessment Document",
    phase: "Risk Assessment",
    date: "2025-11-05",
    author: "Sarah Johnson",
    status: "Published",
  },
  {
    id: "2",
    title: "Non-Functional Requirement Document",
    phase: "Requirement Gathering & Analysis",
    date: "2025-11-07",
    author: "Michael Chen",
    status: "Published",
  },
  {
    id: "3",
    title: "Performance Test Plan Document",
    phase: "Performance Test Planning",
    date: "2025-11-13",
    author: "Sarah Johnson",
    status: "Draft",
  },
  {
    id: "4",
    title: "Performance Test Scripts Documentation",
    phase: "Performance Test Design (Scripting)",
    date: "2025-11-15",
    author: "Emily Rodriguez",
    status: "Draft",
  },
];

export default function Reports() {
  return (
    <div className="p-6 lg:p-8">
      {/* Page Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Reports & Deliverables</h1>
          <p className="mt-2 text-slate-600">
            Access all phase documents and performance test reports
          </p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
          <FileText className="h-4 w-4" />
          Create Report
        </button>
      </div>

      {/* Stats */}
      <div className="mb-8 grid gap-6 sm:grid-cols-4">
        <div className="glass-panel rounded-2xl p-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Total Reports
          </p>
          <p className="mt-3 text-3xl font-semibold text-slate-900">{MOCK_REPORTS.length}</p>
        </div>
        <div className="glass-panel rounded-2xl p-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Published</p>
          <p className="mt-3 text-3xl font-semibold text-emerald-600">
            {MOCK_REPORTS.filter((r) => r.status === "Published").length}
          </p>
        </div>
        <div className="glass-panel rounded-2xl p-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">Drafts</p>
          <p className="mt-3 text-3xl font-semibold text-amber-600">
            {MOCK_REPORTS.filter((r) => r.status === "Draft").length}
          </p>
        </div>
        <div className="glass-panel rounded-2xl p-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">This Week</p>
          <p className="mt-3 text-3xl font-semibold text-sky-600">2</p>
        </div>
      </div>

      {/* Reports List */}
      <div className="glass-panel rounded-3xl p-8">
        <h2 className="text-xl font-semibold text-slate-900">Recent Reports</h2>
        <div className="mt-6 space-y-4">
          {MOCK_REPORTS.map((report) => (
            <div
              key={report.id}
              className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-6 transition hover:shadow-md"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-sky-100">
                  <FileText className="h-6 w-6 text-sky-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">{report.title}</h3>
                  <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-slate-600">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {new Date(report.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                    <span>By {report.author}</span>
                    <span className="rounded-full bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700">
                      {report.phase}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    report.status === "Published"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-amber-50 text-amber-700"
                  }`}
                >
                  {report.status}
                </span>
                <button className="rounded-full bg-slate-900 p-2 text-white transition hover:bg-slate-800">
                  <Download className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
