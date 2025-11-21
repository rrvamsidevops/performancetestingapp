import { Users, Mail, UserPlus } from "lucide-react";
import { useState } from "react";

type TeamMember = {
  id: string;
  name: string;
  role: string;
  email: string;
  avatar: string;
  assignments: string[];
};

const MOCK_TEAM: TeamMember[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    role: "Performance Test Lead",
    email: "sarah.j@company.com",
    avatar: "SJ",
    assignments: ["Risk Assessment", "Performance Test Planning", "Reporting and Recommendation"],
  },
  {
    id: "2",
    name: "Michael Chen",
    role: "Test Manager",
    email: "michael.c@company.com",
    avatar: "MC",
    assignments: ["Requirement Gathering & Analysis", "Performance Test Planning"],
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    role: "Test Engineer",
    email: "emily.r@company.com",
    avatar: "ER",
    assignments: ["Performance Test Design (Scripting)", "Workload Modelling"],
  },
  {
    id: "4",
    name: "David Park",
    role: "Test Analyst",
    email: "david.p@company.com",
    avatar: "DP",
    assignments: ["Workload Modelling", "Performance Test Execution & Result Analysis"],
  },
];

export default function Team() {
  const [showInvite, setShowInvite] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");

  const handleInvite = () => {
    // Mock invite functionality
    alert(`Invitation sent to ${inviteEmail}`);
    setInviteEmail("");
    setShowInvite(false);
  };

  return (
    <div className="p-6 lg:p-8">
      {/* Page Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Team Management</h1>
          <p className="mt-2 text-slate-600">Manage team members and their phase assignments</p>
        </div>
        <button
          onClick={() => setShowInvite(true)}
          className="inline-flex items-center gap-2 rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-600"
        >
          <UserPlus className="h-4 w-4" />
          Invite Member
        </button>
      </div>

      {/* Stats */}
      <div className="mb-8 grid gap-6 sm:grid-cols-3">
        <div className="glass-panel rounded-2xl p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-100">
              <Users className="h-6 w-6 text-sky-600" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500">Total Members</p>
              <p className="text-2xl font-semibold text-slate-900">{MOCK_TEAM.length}</p>
            </div>
          </div>
        </div>
        <div className="glass-panel rounded-2xl p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100">
              <Users className="h-6 w-6 text-emerald-600" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500">Active Assignments</p>
              <p className="text-2xl font-semibold text-slate-900">
                {MOCK_TEAM.reduce((sum, m) => sum + m.assignments.length, 0)}
              </p>
            </div>
          </div>
        </div>
        <div className="glass-panel rounded-2xl p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-100">
              <Users className="h-6 w-6 text-amber-600" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500">Roles</p>
              <p className="text-2xl font-semibold text-slate-900">
                {new Set(MOCK_TEAM.map((m) => m.role)).size}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Team Members Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {MOCK_TEAM.map((member) => (
          <div key={member.id} className="glass-panel rounded-3xl p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-sky-600 font-semibold text-white">
                {member.avatar}
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-slate-900">{member.name}</h3>
                <p className="text-sm text-slate-600">{member.role}</p>
                <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                  <Mail className="h-4 w-4" />
                  {member.email}
                </div>
              </div>
            </div>
            <div className="mt-4 border-t border-slate-200 pt-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Phase Assignments
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {member.assignments.map((assignment, idx) => (
                  <span
                    key={idx}
                    className="rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700"
                  >
                    {assignment}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Invite Modal */}
      {showInvite && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl">
            <h2 className="text-2xl font-semibold text-slate-900">Invite Team Member</h2>
            <p className="mt-2 text-sm text-slate-600">
              Send an invitation to join the performance testing team
            </p>
            <div className="mt-6">
              <label className="text-sm font-semibold text-slate-700">Email Address</label>
              <input
                type="email"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                placeholder="colleague@company.com"
                className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              />
            </div>
            <div className="mt-6 flex gap-3">
              <button
                onClick={handleInvite}
                className="flex-1 rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-600"
              >
                Send Invitation
              </button>
              <button
                onClick={() => setShowInvite(false)}
                className="flex-1 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
