import React from 'react';
import { FolderGit2, Layers3, Rocket } from 'lucide-react';
import MilestoneCard from './MilestoneCard';

const ProjectsView = ({ milestones, onDelete, onEdit }) => {
  const projects = milestones.filter((m) => m.type === 'project');

  // Collect all unique technologies used across projects
  const allTechs = [...new Set(projects.flatMap((p) => p.technologies ?? []))];

  if (projects.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-[2rem] border border-zinc-800/80 bg-zinc-900/30 py-20 text-center">
        <FolderGit2 className="mb-4 h-10 w-10 text-indigo-300/60" />
        <p className="text-base font-semibold text-white">No projects yet</p>
        <p className="mt-2 text-sm text-zinc-500">Add your first project to showcase your work.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Summary row */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-[2rem] border border-zinc-800/80 bg-zinc-900/50 p-5 backdrop-blur-md flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 ring-1 ring-indigo-500/20">
            <Rocket className="h-5 w-5 text-indigo-300" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Total Projects</p>
            <p className="mt-1 text-3xl font-semibold text-white">{projects.length}</p>
          </div>
        </div>
        <div className="rounded-[2rem] border border-zinc-800/80 bg-zinc-900/50 p-5 backdrop-blur-md flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 ring-1 ring-indigo-500/20">
            <Layers3 className="h-5 w-5 text-indigo-300" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Technologies Used</p>
            <p className="mt-1 text-3xl font-semibold text-white">{allTechs.length}</p>
          </div>
        </div>
      </div>

      {/* Tech stack overview */}
      {allTechs.length > 0 && (
        <div className="rounded-[2rem] border border-zinc-800/80 bg-zinc-900/50 p-5 backdrop-blur-md">
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-500 mb-3">Tech Stack Across Projects</p>
          <div className="flex flex-wrap gap-2">
            {allTechs.map((tech) => (
              <span key={tech} className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs text-indigo-300">
                {tech}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Project cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((m) => (
          <MilestoneCard key={m.id} milestone={m} onDelete={onDelete} onEdit={onEdit} />
        ))}
      </div>
    </div>
  );
};

export default ProjectsView;
