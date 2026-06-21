import * as React from "react";
import { Project } from "@/data/projects";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { TagPill } from "@/components/ui/TagPill";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Code2 } from "lucide-react";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group relative flex flex-col justify-between p-6 rounded-xl glass-panel transition-all duration-300 hover:border-brand-accent/50 hover:bg-brand-surface-hover hover:box-glow overflow-hidden">
      {/* Accent glow on hover */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(circle at 50% 0%, ${project.accent || 'var(--color-brand-accent)'}, transparent 70%)` }}
      />

      <div className="flex-1">
        {project.image && (
          <div className="relative w-full h-40 mb-4 rounded-lg overflow-hidden border border-brand-border/50">
            <Image src={project.image} alt={project.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
          </div>
        )}
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-heading font-bold text-white group-hover:text-brand-accent transition-colors">
            {project.name}
          </h3>
          <StatusBadge status={project.status} />
        </div>
        
        <p className="text-brand-offwhite/80 text-sm mb-6 line-clamp-3">
          {project.shortDescription}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag) => (
            <TagPill key={tag}>{tag}</TagPill>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3 pt-4 border-t border-brand-border/50">
        <Button variant="ghost" size="sm" asChild className="p-0 hover:bg-transparent hover:text-brand-accent group/btn">
          <Link href={project.type === 'Game' ? `/games/${project.id}` : `/projects/${project.id}`}>
            View Details <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
          </Link>
        </Button>
        {project.links.github && (
          <Button variant="ghost" size="sm" asChild className="p-0 text-brand-offwhite/50 hover:bg-transparent hover:text-white ml-auto">
            <Link href={project.links.github} target="_blank" rel="noopener noreferrer">
              <Code2 className="h-5 w-5" />
            </Link>
          </Button>
        )}
      </div>
    </div>
  );
}
