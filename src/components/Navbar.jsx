import { Link } from "react-router-dom";
import { Ghost, PlusCircle, RotateCcw } from "lucide-react";

export default function Navbar({ onReset }) {
  return (
    <nav className="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
        <Link to="/" className="flex items-center gap-2.5 text-white">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/15 text-amber-400 border border-amber-500/30">
            <Ghost className="h-5 w-5" />
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight">Project Afterlife</span>
            <span className="ml-2 hidden rounded bg-slate-800 px-2 py-0.5 text-xs font-medium text-slate-300 sm:inline-block">
              The Failure Library
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          <button
            onClick={onReset}
            title="Reset demo data"
            className="flex items-center gap-1.5 rounded-lg border border-slate-800 px-3 py-2 text-xs font-medium text-slate-400 hover:bg-slate-900 hover:text-slate-200 transition"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Reset Demo</span>
          </button>

          <Link
            to="/submit"
            className="flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400 transition"
          >
            <PlusCircle className="h-4 w-4" />
            Archive a Project
          </Link>
        </div>
      </div>
    </nav>
  );
}