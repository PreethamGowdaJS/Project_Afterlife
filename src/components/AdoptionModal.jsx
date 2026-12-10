import { useState } from "react";
import { CheckSquare, GitFork, Square, X } from "lucide-react";

const HANDOVER_CHECKS = [
  "I have read the Failure Log so we don't repeat the same dead ends.",
  "I will credit the original creators as Generation 1 co-contributors.",
  "We plan to document our own attempts, wins, and setbacks on this thread.",
];

export default function AdoptionModal({ project, onClose, onConfirmAdopt }) {
  const [teamName, setTeamName] = useState("");
  const [period, setPeriod] = useState("Dec 2026 – Apr 2027");
  const [planNote, setPlanNote] = useState("");
  const [checked, setChecked] = useState([false, false, false]);
  const [error, setError] = useState("");

  const allChecked = checked.every(Boolean);

  const toggleCheck = (index) => {
    setChecked((prev) => prev.map((item, i) => (i === index ? !item : item)));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!teamName.trim()) {
      setError("Please enter your team or builder name.");
      return;
    }
    if (!allChecked) {
      setError("Please complete all handover checklist items first.");
      return;
    }
    onConfirmAdopt({
      team: teamName.trim(),
      period: period.trim() || "Current Semester",
      planNote:
        planNote.trim() ||
        "Adopted project for continuation and post-mortem documentation.",
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs">
      <div className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-400">
              <GitFork className="h-3.5 w-3.5" />
              Handover & Adoption Flow
            </span>
            <h2 className="mt-1 text-xl font-bold text-white">
              Adopt: {project.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
              Adopting Team / Builder Name *
            </label>
            <input
              type="text"
              value={teamName}
              onChange={(e) => {
                setTeamName(e.target.value);
                setError("");
              }}
              placeholder="e.g., Team Phoenix / Riya & Kabirs"
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
              Target Timeline
            </label>
            <input
              type="text"
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
              How Will You Tackle What Remained Unfinished?
            </label>
            <textarea
              rows={2}
              value={planNote}
              onChange={(e) => setPlanNote(e.target.value)}
              placeholder="e.g., Moving to a lightweight aluminum frame and adding async queue workers..."
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Handover Checklist
            </p>
            {HANDOVER_CHECKS.map((label, idx) => {
              const isDone = checked[idx];
              return (
                <button
                  type="button"
                  key={label}
                  onClick={() => toggleCheck(idx)}
                  className="flex w-full items-start gap-2.5 text-left text-xs text-slate-300 hover:text-white transition"
                >
                  {isDone ? (
                    <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  ) : (
                    <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                  )}
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          {error && (
            <p className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-400 transition"
            >
              Confirm Adoption
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}