import * as React from "react";
import { Project } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

interface ProjectGridProps {
  projects: Project[];
  compact?: boolean;
}

export function ProjectGrid({ projects, compact = false }: ProjectGridProps) {
  if (projects.length === 0) {
    return (
      <div className="py-12 text-center text-brand-offwhite/50 italic border border-brand-border border-dashed rounded-xl">
        No projects available in this category yet.
      </div>
    );
  }

  return (
    <div className={compact ? "grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3" : "grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"}>
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} compact={compact} />
      ))}
    </div>
  );
}
