import * as React from "react";
import { Project } from "@/data/projects";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { TagPill } from "@/components/ui/TagPill";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import Image from "next/image";
import { PlayCircle, ArrowRight, Download, Code2 } from "lucide-react";

interface FeaturedProjectProps {
  project: Project;
}

export function FeaturedProject({ project }: FeaturedProjectProps) {
  const detailHref = project.type === 'Game' ? `/games/${project.id}` : `/projects/${project.id}`;

  return (
    <div className="group relative rounded-2xl overflow-hidden border border-brand-border/50 glass-panel mb-8">
      {/* Background glow and gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-surface via-brand-surface/95 to-brand-surface/60 z-10" />
      <div 
        className="absolute inset-y-0 right-0 w-full md:w-2/3 bg-brand-muted/10"
        style={{ 
          background: `linear-gradient(to left, ${project.accent ? project.accent + '25' : 'var(--color-brand-accent)20'}, transparent)`,
          backgroundSize: 'cover'
        }}
      />
      
      {/* Content */}
      <div className="relative z-20 p-8 md:p-12 flex flex-col lg:flex-row gap-8 items-center">
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <StatusBadge status={project.status} />
            <span className="text-xs uppercase tracking-wider text-brand-accent font-semibold">{project.category}</span>
            {project.platforms && project.platforms[0] && (
              <span className="text-xs font-mono text-brand-offwhite/50">• {project.platforms[0]}</span>
            )}
          </div>
          
          <h3 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4">
            {project.name}
          </h3>
          
          <p className="text-brand-offwhite/80 text-base md:text-lg mb-6 max-w-2xl leading-relaxed">
            {project.shortDescription}
          </p>

          {project.features && project.features.length > 0 && (
            <ul className="mb-6 space-y-2 text-sm text-brand-offwhite/75 max-w-xl">
              {project.features.slice(0, 3).map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-brand-accent mt-0.5">✦</span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="flex flex-wrap gap-2 mb-8">
            {project.tags.map((tag) => (
              <TagPill key={tag} className="bg-brand-surface/60 border-brand-border text-xs">
                {tag}
              </TagPill>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Button asChild>
              <Link href={detailHref}>
                Explore Project <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            {project.links.demo && (
              <Button variant="outline" asChild>
                <Link href={project.links.demo} target="_blank" rel="noopener noreferrer">
                  <PlayCircle className="mr-2 h-4 w-4" /> Play Demo
                </Link>
              </Button>
            )}
            {project.links.download && (
              <Button variant="outline" asChild>
                <Link href={project.links.download} target="_blank" rel="noopener noreferrer">
                  <Download className="mr-2 h-4 w-4" /> Download Release
                </Link>
              </Button>
            )}
            {project.links.github && (
              <Button variant="ghost" asChild className="text-brand-offwhite/70 hover:text-white">
                <Link href={project.links.github} target="_blank" rel="noopener noreferrer">
                  <Code2 className="mr-2 h-4 w-4" /> Source Code
                </Link>
              </Button>
            )}
          </div>
        </div>

        {/* Visual Showcase */}
        <div className="w-full lg:w-96 flex-shrink-0 flex justify-center items-center">
           <div className="w-full aspect-video md:aspect-[4/3] rounded-xl bg-brand-background/60 border border-brand-border/50 flex items-center justify-center shadow-2xl relative overflow-hidden group-hover:border-brand-accent/40 transition-colors">
              {project.image ? (
                <Image 
                  src={project.image} 
                  alt={project.imageAlt || `${project.name} preview`} 
                  fill 
                  className={project.imageFit === 'contain' ? 'object-contain' : 'object-cover'}
                  sizes="(max-width: 1024px) 100vw, 400px"
                  priority
                  unoptimized
                />
              ) : (
                <>
                  <div className="absolute inset-0 bg-brand-accent/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="font-heading font-bold text-2xl text-brand-offwhite/20 tracking-widest rotate-[-10deg]">{project.name}</div>
                </>
              )}
           </div>
        </div>
      </div>
    </div>
  );
}
