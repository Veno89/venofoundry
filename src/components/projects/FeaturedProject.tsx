import * as React from "react";
import { getPrimaryMedia, getProjectDetailHref, getProjectExternalActions, type Project } from "@/data/projects";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { TagPill } from "@/components/ui/TagPill";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Code2, Download, ExternalLink } from "lucide-react";

interface FeaturedProjectProps {
  project: Project;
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

export function FeaturedProject({ project }: FeaturedProjectProps) {
  const detailHref = getProjectDetailHref(project);
  const media = getPrimaryMedia(project);
  const externalActions = getProjectExternalActions(project);

  return (
    <article className="group overflow-hidden border border-brand-border bg-brand-surface/95">
      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.8fr)]">
        <div className="p-7 md:p-10">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={project.status} />
            <AvailabilityBadge availability={project.availability} />
            <span className="text-xs font-mono font-semibold uppercase tracking-[0.12em] text-brand-ember">{project.category}</span>
          </div>
          
          <h3 className="mt-5 text-3xl font-heading font-bold text-white md:text-5xl">
            {project.name}
          </h3>
          
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-offwhite/85 md:text-lg">
            {project.shortDescription}
          </p>

          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-brand-offwhite/60">{project.availabilityDetail}</p>

          {project.features.length > 0 && (
            <ul className="mt-6 max-w-xl space-y-2 text-sm leading-relaxed text-brand-offwhite/75">
              {project.features.slice(0, 3).map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <span className="mt-1 text-brand-ember" aria-hidden="true">+</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.slice(0, 4).map((tag) => (
              <TagPill key={tag} className="bg-brand-surface/60 border-brand-border text-xs">
                {tag}
              </TagPill>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button variant="secondary" asChild>
              <Link href={detailHref}>
                Read case study <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            {externalActions.map((action, index) => (
              <Button key={action.href} variant={index === 0 ? "outline" : "ghost"} asChild>
                <a href={action.href} target="_blank" rel="noopener noreferrer">
                  <ActionIcon kind={action.kind} /> {action.label}
                </a>
              </Button>
            ))}
          </div>
        </div>

        {media && (
          <figure className="border-t border-brand-border bg-background/60 lg:border-l lg:border-t-0">
            <div className="relative aspect-[4/3] min-h-[260px] overflow-hidden">
                <Image 
                  src={media.src}
                  alt={media.alt}
                  fill 
                  className={media.fit === 'contain' ? 'object-contain p-5' : 'object-cover transition-transform duration-300 group-hover:scale-[1.02]'}
                  sizes="(max-width: 1024px) 100vw, 400px"
                />
            </div>
            <figcaption className="border-t border-brand-border px-5 py-3 text-xs leading-relaxed text-brand-offwhite/60">
              {media.kind}: {media.caption}
            </figcaption>
          </figure>
        )}
      </div>
    </article>
  );
}
