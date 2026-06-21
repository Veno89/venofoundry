import * as React from "react";
import { Project } from "@/data/projects";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { TagPill } from "@/components/ui/TagPill";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import Image from "next/image";
import { PlayCircle, ArrowRight } from "lucide-react";

interface FeaturedProjectProps {
  project: Project;
}

export function FeaturedProject({ project }: FeaturedProjectProps) {
  return (
    <div className="group relative rounded-2xl overflow-hidden border border-brand-border/50 glass-panel mb-12">
      {/* Abstract Background/Image placeholder */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-surface via-brand-surface/95 to-brand-surface/50 z-10" />
      <div 
        className="absolute inset-y-0 right-0 w-2/3 bg-brand-muted/10"
        style={{ 
          background: `linear-gradient(to left, ${project.accent ? project.accent + '20' : 'var(--color-brand-accent)20'}, transparent)`,
          backgroundSize: 'cover'
        }}
      />
      
      {/* Content */}
      <div className="relative z-20 p-8 md:p-12 flex flex-col md:flex-row gap-8 items-center">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-4">
            <StatusBadge status={project.status} />
            <span className="text-xs uppercase tracking-wider text-brand-accent font-semibold">{project.category}</span>
          </div>
          
          <h3 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4">
            {project.name}
          </h3>
          
          <p className="text-brand-offwhite/80 text-lg mb-6 max-w-xl leading-relaxed">
            {project.longDescription || project.shortDescription}
          </p>

          <div className="flex flex-wrap gap-2 mb-8">
            {project.tags.map((tag) => (
              <TagPill key={tag} className="bg-brand-surface/50 border-brand-border">
                {tag}
              </TagPill>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Button asChild>
              <Link href={project.type === 'Game' ? `/games/${project.id}` : `/projects/${project.id}`}>
                Explore Project <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            {project.type === 'Game' && project.links.demo && (
              <Button variant="outline" asChild>
                <Link href={project.links.demo}>
                  <PlayCircle className="mr-2 h-4 w-4" /> Play Demo
                </Link>
              </Button>
            )}
          </div>
        </div>

        {/* Visual placeholder for desktop */}
        <div className="hidden md:flex flex-1 justify-center items-center">
           <div className="w-full max-w-sm aspect-square md:aspect-video rounded-xl bg-brand-background/50 border border-brand-border/50 flex items-center justify-center shadow-2xl relative overflow-hidden group-hover:border-brand-accent/30 transition-colors">
              {project.image ? (
                <Image src={project.image} alt={project.name} fill className="object-cover" />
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
