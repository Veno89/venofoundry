import * as React from "react";
import { Project } from "@/data/projects";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { TagPill } from "@/components/ui/TagPill";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Code2, Download, ExternalLink } from "lucide-react";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const detailHref = project.type === 'Game' ? `/games/${project.id}` : `/projects/${project.id}`;

  return (
    <div className="group relative flex flex-col justify-between p-6 rounded-xl glass-panel transition-all duration-300 hover:border-brand-accent/50 hover:bg-brand-surface-hover hover:box-glow overflow-hidden">
      {/* Accent glow on hover */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(circle at 50% 0%, ${project.accent || 'var(--color-brand-accent)'}, transparent 70%)` }}
      />

      <div className="flex-1">
        {project.image && (
          <div className="relative w-full h-44 mb-4 rounded-lg overflow-hidden border border-brand-border/50 bg-brand-background/40">
            <Image 
              src={project.image} 
              alt={project.imageAlt || `${project.name} preview`} 
              fill 
              className={project.imageFit === 'contain' ? 'object-contain' : 'object-cover group-hover:scale-105 transition-transform duration-500'}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              unoptimized
            />
          </div>
        )}

        <div className="flex justify-between items-start gap-2 mb-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-brand-accent/90 block mb-1">
              {project.category}
            </span>
            <h3 className="text-xl font-heading font-bold text-white group-hover:text-brand-accent transition-colors">
              {project.name}
            </h3>
          </div>
          <StatusBadge status={project.status} />
        </div>
        
        <p className="text-brand-offwhite/80 text-sm mb-4 line-clamp-3 leading-relaxed">
          {project.shortDescription}
        </p>

        {project.features && project.features.length > 0 && (
          <ul className="mb-4 space-y-1.5 text-xs text-brand-offwhite/70">
            {project.features.slice(0, 2).map((feat, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <span className="text-brand-accent mt-0.5">•</span>
                <span className="line-clamp-1">{feat}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.tags.slice(0, 4).map((tag) => (
            <TagPill key={tag} className="text-xs px-2 py-0.5">{tag}</TagPill>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3 pt-4 border-t border-brand-border/50">
        <Button variant="ghost" size="sm" asChild className="p-0 hover:bg-transparent hover:text-brand-accent group/btn">
          <Link href={detailHref} aria-label={`View details for ${project.name}`}>
            View Details <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
          </Link>
        </Button>

        <div className="flex items-center gap-2 ml-auto">
          {project.links.demo && (
            <Button variant="ghost" size="sm" asChild className="p-1 text-brand-offwhite/60 hover:bg-transparent hover:text-brand-accent" title={`Open ${project.name}`}>
              <Link href={project.links.demo} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name}`}>
                <ExternalLink className="h-4 w-4" />
              </Link>
            </Button>
          )}
          {project.links.download && (
            <Button variant="ghost" size="sm" asChild className="p-1 text-brand-offwhite/60 hover:bg-transparent hover:text-brand-accent" title="Download Release">
              <Link href={project.links.download} target="_blank" rel="noopener noreferrer" aria-label={`Download ${project.name}`}>
                <Download className="h-4 w-4" />
              </Link>
            </Button>
          )}
          {project.links.github && (
            <Button variant="ghost" size="sm" asChild className="p-1 text-brand-offwhite/60 hover:bg-transparent hover:text-white" title="View Source on GitHub">
              <Link href={project.links.github} target="_blank" rel="noopener noreferrer" aria-label={`View source code for ${project.name} on GitHub`}>
                <Code2 className="h-4 w-4" />
              </Link>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
