import { Link } from "react-router-dom";
import { AlertTriangle, ArrowRight, CheckCircle2, GitFork, Skull } from "lucide-react";

const statusStyles = {
  "Available for Continuation": {
    badge: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    icon: GitFork,
  },
  Abandoned: {
    badge: "bg-rose-500/15 text-rose-300 border-rose-500/30",
    icon: Skull,
  },
  Completed: {
    badge: "bg-sky-500/15 text-sky-300 border-sky-500/30",
    icon: CheckCircle2,
  },
};

export default function ProjectCard({ project }) {
  const style = statusStyles[project.status] || statusStyles.Abandoned;
  const StatusIcon = style.icon;

  return (
    <div className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/70 p-5 hover:border-slate-700 transition">
      <div>
        <div className="mb-3 flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${style.badge}`}
          >
            <StatusIcon className="h-3.5 w-3.5" />
            {project.status}
          </span>
          <span className="text-xs font-medium text-slate-400">
            Gen {project.lineage.length}
          </span>
        </div>

        <h3 className="text-lg font-bold text-white leading-snug">{project.title}</h3>
        <p className="mt-1 text-sm text-slate-400">{project.tagline}</p>

        {/* Failure Hook Callout */}
        <div className="mt-4 rounded-lg border border-amber-500/20 bg-amber-500/5 p-3">
          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-400">
            <AlertTriangle className="h-3.5 w-3.5" />
            Failure Lesson: {project.failureTag}
          </div>
          <p className="mt-1 line-clamp-2 text-xs text-slate-300 leading-relaxed">
            {project.failed}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-slate-800 px-2 py-0.5 text-xs text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <Link
        to={`/project/${project.id}`}
        className="mt-5 flex items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-800/80 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800 transition"
      >
        Inspect Post-Mortem
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}