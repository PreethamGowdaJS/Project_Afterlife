import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { initialProjects } from "./data/mockProjects";
import { supabase } from "./lib/supabaseClient";
import Navbar from "./components/Navbar";
import Marketplace from "./pages/Marketplace";
import ProjectDetail from "./pages/ProjectDetail";
import SubmitProject from "./pages/SubmitProject";

// Helper to map DB snake_case columns to React camelCase props
const toAppFormat = (row) => ({
  id: row.id,
  title: row.title,
  tagline: row.tagline,
  status: row.status,
  category: row.category,
  techStack: row.tech_stack || [],
  failureTag: row.failure_tag,
  attempted: row.attempted,
  worked: row.worked,
  failed: row.failed,
  unfinished: row.unfinished || [],
  assets: row.assets || { repoUrl: "", docsNote: "" },
  lineage: row.lineage || [],
});

const toDbFormat = (proj) => ({
  id: proj.id,
  title: proj.title,
  tagline: proj.tagline,
  status: proj.status,
  category: proj.category,
  tech_stack: proj.techStack,
  failure_tag: proj.failureTag,
  attempted: proj.attempted,
  worked: proj.worked,
  failed: proj.failed,
  unfinished: proj.unfinished,
  assets: proj.assets,
  lineage: proj.lineage,
});

export default function App() {
  const [projects, setProjects] = useState(initialProjects);
  const [loading, setLoading] = useState(true);

  const fetchProjects = async () => {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      if (data.length === 0) {
        // Seed initial demo projects into Supabase on first run
        const seeded = initialProjects.map(toDbFormat);
        await supabase.from("projects").insert(seeded);
        setProjects(initialProjects);
      } else {
        setProjects(data.map(toAppFormat));
      }
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleResetDemo = async () => {
    // Delete all rows and re-insert starter projects
    await supabase.from("projects").delete().neq("id", "");
    const seeded = initialProjects.map(toDbFormat);
    await supabase.from("projects").insert(seeded);
    setProjects(initialProjects);
  };

  const handleAddProject = async (newProject) => {
  const { error } = await supabase.from("projects").insert([toDbFormat(newProject)]);

  if (error) {
    console.error("Supabase insert error:", error);
    alert(`Could not save to cloud database: ${error.message}`);
    return;
  }

  setProjects((prev) => [newProject, ...prev]);
};

  const handleAdoptProject = async (projectId, adoptionData) => {
    const target = projects.find((p) => p.id === projectId);
    if (!target) return;

    const updatedLineage = [
      ...target.lineage,
      {
        generation: target.lineage.length + 1,
        team: adoptionData.team,
        period: adoptionData.period,
        outcome: `Adopted — ${adoptionData.planNote}`,
      },
    ];

    setProjects((prev) =>
      prev.map((proj) =>
        proj.id === projectId
          ? { ...proj, status: "Available for Continuation", lineage: updatedLineage }
          : proj
      )
    );

    await supabase
      .from("projects")
      .update({
        status: "Available for Continuation",
        lineage: updatedLineage,
      })
      .eq("id", projectId);
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-950 text-slate-100">
        <Navbar onReset={handleResetDemo} />
        <main>
          {loading ? (
            <div className="py-20 text-center text-sm text-slate-400">
              Loading Failure Library...
            </div>
          ) : (
            <Routes>
              <Route path="/" element={<Marketplace projects={projects} />} />
              <Route
                path="/project/:id"
                element={
                  <ProjectDetail
                    projects={projects}
                    onAdoptProject={handleAdoptProject}
                  />
                }
              />
              <Route
                path="/submit"
                element={<SubmitProject onAddProject={handleAddProject} />}
              />
            </Routes>
          )}
        </main>
      </div>
    </BrowserRouter>
  );
}