import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  FileText,
  GitBranch,
  GitFork,
  Layers,
  Wrench,
} from "lucide-react";
import AdoptionModal from "../components/AdoptionModal";

export default function ProjectDetail({ projects, onAdoptProject }) {
  const { id } = useParams();
  const [showModal, setShowModal] = useState(false);
  const [bannerMsg, setBannerMsg] = useState("");

  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <p className="text-lg font-semibold text-white">Project not found.</p>
        <Link
          to="/"
          className="mt-4 inline-flex items-center gap-2 text-sm text-amber-400 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Marketplace
        </Link>
      </div>
    );
  }

  const handleConfirm = (adoptionData) => {
    onAdoptProject(project.id, adoptionData);
    setShowModal(false);
    setBannerMsg(
      `Adopted by ${adoptionData.team}! Status updated to "Available for Continuation" (Gen ${
        project.lineage.length + 1
      } added to lineage).`
    );
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 hover:text-white transition"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Failure Library & Marketplace
      </Link>

      {bannerMsg && (
        <div className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm font-medium text-emerald-300">
          {bannerMsg}
        </div>
      )}

      {/* Header */}
      <div className="mt-5 flex flex-col justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900 p-6 md:flex-row md:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-xs font-semibold text-amber-300">
              {project.status}
            </span>
            <span className="text-xs text-slate-400">{project.category}</span>
          </div>
          <h1 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
            {project.title}
          </h1>
          <p className="mt-1 text-sm text-slate-400">{project.tagline}</p>
        </div>

        {project.status !== "Completed" && (
          <button
            onClick={() => setShowModal(true)}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-emerald-400 transition"
          >
            <GitFork className="h-4 w-4" />
            Adopt This Project
          </button>
        )}
      </div>

      {/* Main Post-Mortem Grid */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {/* What Failed (Failure Library Spotlight) */}
          <section className="rounded-2xl border border-rose-500/30 bg-rose-950/15 p-6">
            <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-rose-400">
              <AlertTriangle className="h-4 w-4" />
              What Failed — {project.failureTag}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-200">
              {project.failed}
            </p>
          </section>

          {/* What Was Attempted & What Worked */}
          <div className="grid gap-6 sm:grid-cols-2">
            <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
                <Layers className="h-4 w-4 text-sky-400" />
                What Was Attempted
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                {project.attempted}
              </p>
            </section>

            <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                What Actually Worked
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                {project.worked}
              </p>
            </section>
          </div>

          {/* What Remains Unfinished */}
          <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
              <Wrench className="h-4 w-4" />
              What Remains Unfinished (Continuation Roadmap)
            </div>
            {project.unfinished && project.unfinished.length > 0 ? (
              <ul className="mt-3 space-y-2">
                {project.unfinished.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-slate-300"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-slate-400">
                No remaining tasks—this build reached completion.
              </p>
            )}
          </section>
        </div>

        {/* Right Sidebar: Salvageable Assets + Lineage */}
        <div className="space-y-6">
          <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
              <FileText className="h-4 w-4 text-amber-400" />
              Code & Documentation
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
              {project.assets.docsNote}
            </p>
            <a
              href={project.assets.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:underline"
            >
              View Repository / Assets
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <div className="mt-4 border-t border-slate-800 pt-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Tech Stack
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-slate-800 px-2.5 py-1 text-xs text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* Project Lineage */}
          <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
              <GitBranch className="h-4 w-4 text-emerald-400" />
              Project Lineage
            </div>
            <div className="mt-4 space-y-4 border-l-2 border-slate-700 pl-4">
              {project.lineage.map((entry) => (
                <div key={entry.generation} className="relative">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                    Gen {entry.generation} • {entry.period}
                  </span>
                  <p className="text-sm font-semibold text-white">{entry.team}</p>
                  <p className="mt-0.5 text-xs text-slate-400">{entry.outcome}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {showModal && (
        <AdoptionModal
          project={project}
          onClose={() => setShowModal(false)}
          onConfirmAdopt={handleConfirm}
        />
      )}
    </div>
  );
}