import * as React from "react";
import { getPrimaryMedia, getProjectDetailHref, getProjectPrimaryAction, type Project } from "@/data/projects";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { TagPill } from "@/components/ui/TagPill";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Code2, Download, ExternalLink } from "lucide-react";

interface ProjectCardProps {
  project: Project;
  compact?: boolean;
}

function ActionIcon({ kind }: { kind: "download" | "demo" | "source" | "site" }) {
  if (kind === "download") {
    return <Download className="mr-2 h-4 w-4" />;
  }

  if (kind === "source") {
    return <Code2 className="mr-2 h-4 w-4" />;
  }

  return <ExternalLink className="mr-2 h-4 w-4" />;
}

export function ProjectCard({ project, compact = false }: ProjectCardProps) {
  const detailHref = getProjectDetailHref(project);
  const media = getPrimaryMedia(project);
  const primaryAction = getProjectPrimaryAction(project);

  return (
    <article className="group relative flex h-full flex-col border border-brand-border bg-brand-surface/90 p-5 transition-[border-color,background-color,transform] duration-200 hover:-translate-y-0.5 hover:border-brand-ember/60 hover:bg-brand-surface-hover">
      <div className="flex-1">
        {!compact && media && (
          <figure className="mb-5">
            <div className="relative aspect-[16/10] overflow-hidden border border-brand-border/70 bg-background/60">
            <Image 
              src={media.src}
              alt={media.alt}
              fill 
              className={media.fit === 'contain' ? 'object-contain p-2' : 'object-cover transition-transform duration-300 group-hover:scale-[1.02]'}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            </div>
            <figcaption className="mt-2 text-xs leading-relaxed text-brand-offwhite/55">{media.kind}: {media.caption}</figcaption>
          </figure>
        )}

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.12em] text-brand-ember">
            {project.category}
          </span>
          <StatusBadge status={project.status} />
          <AvailabilityBadge availability={project.availability} />
        </div>

        <h3 className="mt-4 text-xl font-heading font-bold text-white transition-colors group-hover:text-brand-ember">
          {project.name}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-brand-offwhite/80">
          {project.shortDescription}
        </p>

        {!compact && project.features.length > 0 && (
          <ul className="mt-5 space-y-2 text-sm leading-relaxed text-brand-offwhite/70">
            {project.features.slice(0, 2).map((feature) => (
              <li key={feature} className="flex items-start gap-2">
                <span className="mt-1 text-brand-ember" aria-hidden="true">+</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tags.slice(0, 3).map((tag) => (
            <TagPill key={tag} className="text-xs px-2 py-0.5">{tag}</TagPill>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-brand-border/70 pt-4">
        <Button variant="ghost" size="sm" asChild className="px-0 hover:bg-transparent hover:text-brand-ember group/btn">
          <Link href={detailHref}>
            Read case study <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
          </Link>
        </Button>

        {primaryAction && (
          <Button variant="outline" size="sm" asChild>
            <a href={primaryAction.href} target="_blank" rel="noopener noreferrer">
              <ActionIcon kind={primaryAction.kind} /> {primaryAction.label}
            </a>
          </Button>
        )}
      </div>
    </article>
  );
}
