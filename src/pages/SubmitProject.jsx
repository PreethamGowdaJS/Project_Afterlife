import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Archive } from "lucide-react";

export default function SubmitProject({ onAddProject }) {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [tagline, setTagline] = useState("");
  const [team, setTeam] = useState("");
  const [status, setStatus] = useState("Available for Continuation");
  const [category, setCategory] = useState("Software & Web");
  const [failureTag, setFailureTag] = useState("Time / Scope Creep");
  const [techInput, setTechInput] = useState("React, Node.js");
  const [attempted, setAttempted] = useState("");
  const [worked, setWorked] = useState("");
  const [failed, setFailed] = useState("");
  const [unfinishedText, setUnfinishedText] = useState("");
  const [repoUrl, setRepoUrl] = useState("https://github.com/example/student-build");
  const [docsNote, setDocsNote] = useState("Source code + setup README included.");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !failed.trim()) return;

    const newProject = {
      id: `proj-${Date.now()}`,
      title: title.trim(),
      tagline:
        tagline.trim() || "Student build archived with full post-mortem notes.",
      status,
      category,
      failureTag: failureTag.trim() || "Technical Roadblock",
      techStack: techInput
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      attempted:
        attempted.trim() || "Built an initial working prototype for evaluation.",
      worked:
        worked.trim() || "Core module architecture and initial test scripts.",
      failed: failed.trim(),
      unfinished: unfinishedText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      assets: {
        repoUrl: repoUrl.trim() || "https://github.com/example/repo",
        docsNote: docsNote.trim() || "Archive notes attached.",
      },
      lineage: [
        {
          generation: 1,
          team: team.trim() || "Anonymous Student Team",
          period: "2026",
          outcome: `Archived with status: ${status}.`,
        },
      ],
    };

    onAddProject(newProject);
    navigate(`/project/${newProject.id}`);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="mb-6">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-400">
          <Archive className="h-3.5 w-3.5" />
          Preserve Your Work
        </span>
        <h1 className="mt-1 text-2xl font-extrabold text-white">
          Archive a Project to the Failure Library
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Don’t let your code, circuit logic, or hard-won mistakes vanish after submission.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl border border-slate-800 bg-slate-900/70 p-6"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-400">
              Project Title *
            </label>
            <input
              required
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Smart Queue Token System"
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-400">
              Original Team / Creators
            </label>
            <input
              type="text"
              value={team}
              onChange={(e) => setTeam(e.target.value)}
              placeholder="e.g., Team Debuggers"
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-400">
            One-Line Summary
          </label>
          <input
            type="text"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            placeholder="What was this project trying to do?"
            className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-400">
              Project State
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
            >
              <option value="Available for Continuation">
                Available for Continuation
              </option>
              <option value="Abandoned">Abandoned</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-400">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
            >
              <option value="Software & Web">Software & Web</option>
              <option value="Hardware & Robotics">Hardware & Robotics</option>
              <option value="AI & EdTech">AI & EdTech</option>
              <option value="Data Science">Data Science</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-400">
              Failure Tag
            </label>
            <input
              type="text"
              value={failureTag}
              onChange={(e) => setFailureTag(e.target.value)}
              placeholder="e.g., Memory Leak, API Quota"
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-400">
            What Failed & Why? (Crucial for the Failure Library) *
          </label>
          <textarea
            required
            rows={3}
            value={failed}
            onChange={(e) => setFailed(e.target.value)}
            placeholder="Describe the bugs, bottlenecks, hardware limits, or wrong assumptions so others don't repeat them..."
            className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-400">
              What Was Attempted
            </label>
            <textarea
              rows={2}
              value={attempted}
              onChange={(e) => setAttempted(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-400">
              What Actually Worked
            </label>
            <textarea
              rows={2}
              value={worked}
              onChange={(e) => setWorked(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-400">
            What Remains Unfinished (One item per line)
          </label>
          <textarea
            rows={3}
            value={unfinishedText}
            onChange={(e) => setUnfinishedText(e.target.value)}
            placeholder={"Add authentication middleware\nCalibrate sensor threshold"}
            className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold uppercase text-slate-400">
              Tech Stack (comma-separated)
            </label>
            <input
              type="text"
              value={techInput}
              onChange={(e) => setTechInput(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-slate-400">
              Repo / Docs Link
            </label>
            <input
              type="text"
              value={repoUrl}
              onChange={(e) => setRepoUrl(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-400">
            Documentation & Assets Note
          </label>
          <input
            type="text"
            value={docsNote}
            onChange={(e) => setDocsNote(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-amber-500 py-3 text-sm font-bold text-slate-950 hover:bg-amber-400 transition"
        >
          Publish to Project Afterlife
        </button>
      </form>
    </div>
  );
}