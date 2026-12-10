import { useState } from "react";
import { Search } from "lucide-react";
import ProjectCard from "../components/ProjectCard";

const TABS = ["All", "Available for Continuation", "Abandoned", "Completed"];

export default function Marketplace({ projects }) {
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = projects.filter((p) => {
    const matchesTab = activeTab === "All" || p.status === activeTab;
    const q = search.toLowerCase();
    const matchesQuery =
      p.title.toLowerCase().includes(q) ||
      p.failed.toLowerCase().includes(q) ||
      p.failureTag.toLowerCase().includes(q) ||
      p.techStack.some((t) => t.toLowerCase().includes(q));
    return matchesTab && matchesQuery;
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {/* Hero Banner with Presentation Hook */}
      <div className="mb-8 rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/20 p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
          Student Project Repository & Post-Mortem Archive
        </p>
        <h1 className="mt-2 max-w-3xl text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
          “What if the most valuable college project isn’t the one that succeeded, but the one that failed in a way nobody has documented?”
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-slate-400">
          Browse unfinished prototypes, salvage working code and hardware schematics, and adopt abandoned builds instead of starting from scratch.
        </p>
      </div>

      {/* Filters & Search */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                activeTab === tab
                  ? "bg-amber-500 text-slate-950"
                  : "bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search stack, failure, keyword..."
            className="w-full rounded-lg border border-slate-800 bg-slate-900 py-2 pl-9 pr-3 text-sm text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Project Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-800 py-16 text-center text-sm text-slate-400">
          No projects match your current filter.
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}