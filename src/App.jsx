import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { initialProjects } from "./data/mockProjects";
import Navbar from "./components/Navbar";
import Marketplace from "./pages/Marketplace";
import ProjectDetail from "./pages/ProjectDetail";
import SubmitProject from "./pages/SubmitProject";

const STORAGE_KEY = "project_afterlife_v1";

export default function App() {
  const [projects, setProjects] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : initialProjects;
    } catch {
      return initialProjects;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [projects]);

  const handleResetDemo = () => {
    localStorage.removeItem(STORAGE_KEY);
    setProjects(initialProjects);
  };

  const handleAddProject = (newProject) => {
    setProjects((prev) => [newProject, ...prev]);
  };

  const handleAdoptProject = (projectId, adoptionData) => {
    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id !== projectId) return proj;
        const nextGen = proj.lineage.length + 1;
        return {
          ...proj,
          status: "Available for Continuation",
          lineage: [
            ...proj.lineage,
            {
              generation: nextGen,
              team: adoptionData.team,
              period: adoptionData.period,
              outcome: `Adopted — ${adoptionData.planNote}`,
            },
          ],
        };
      })
    );
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-950 text-slate-100">
        <Navbar onReset={handleResetDemo} />
        <main>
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
        </main>
      </div>
    </BrowserRouter>
  );
}