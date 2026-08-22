import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Code2, Download, ExternalLink } from "lucide-react";
import {
  getProjectDetailHref,
  getProjectExternalActions,
  getRelatedProjects,
  projectFamilies,
  type Project,
} from "@/data/projects";
import { getProjectStructuredData, serializeJsonLd } from "@/lib/project-metadata";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { Button } from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { TagPill } from "@/components/ui/TagPill";

interface ProjectDetailProps {
  project: Project;
  collectionLabel: string;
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

export function ProjectDetail({ project, collectionLabel }: ProjectDetailProps) {
  const actions = getProjectExternalActions(project);
  const relatedProjects = getRelatedProjects(project);
  const structuredData = getProjectStructuredData(project);

  return (
    <article className="container mx-auto px-4 pb-20 pt-28 md:pb-28 md:pt-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />
      <nav aria-label="Breadcrumb" className="text-sm text-brand-offwhite/65">
        <ol className="flex flex-wrap items-center gap-2">
          <li><Link href="/" className="underline-offset-4 hover:text-brand-ember hover:underline">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/#work" className="underline-offset-4 hover:text-brand-ember hover:underline">All work</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-brand-offwhite/85">{project.name}</li>
        </ol>
      </nav>

      <div className="mt-8 border-y border-brand-border py-8 md:py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-ember">{collectionLabel}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <StatusBadge status={project.status} />
          <AvailabilityBadge availability={project.availability} />
        </div>
        <h1 className="mt-5 max-w-4xl font-heading text-4xl font-extrabold leading-tight text-white md:text-6xl">{project.name}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-brand-offwhite/85 md:text-xl">{project.shortDescription}</p>

        <dl className="mt-8 grid gap-x-8 gap-y-5 border-t border-brand-border pt-7 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="font-semibold uppercase tracking-[0.12em] text-brand-ember">Availability</dt>
            <dd className="mt-2 leading-relaxed text-brand-offwhite/75">{project.availabilityDetail}</dd>
          </div>
          <div>
            <dt className="font-semibold uppercase tracking-[0.12em] text-brand-ember">Audience</dt>
            <dd className="mt-2 leading-relaxed text-brand-offwhite/75">{project.primaryAudience}</dd>
          </div>
          <div>
            <dt className="font-semibold uppercase tracking-[0.12em] text-brand-ember">Role</dt>
            <dd className="mt-2 leading-relaxed text-brand-offwhite/75">{project.role}</dd>
          </div>
          <div>
            <dt className="font-semibold uppercase tracking-[0.12em] text-brand-ember">Last verified</dt>
            <dd className="mt-2 leading-relaxed text-brand-offwhite/75"><time dateTime={project.lastVerified}>{project.lastVerified}</time></dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-wrap gap-3">
          {actions.map((action, index) => (
            <Button key={action.href} variant={index === 0 ? "primary" : "outline"} asChild>
              <a href={action.href} target="_blank" rel="noopener noreferrer">
                <ActionIcon kind={action.kind} /> {action.label}
              </a>
            </Button>
          ))}
          <Button variant="ghost" asChild>
            <Link href="/#work"><ArrowLeft className="mr-2 h-4 w-4" /> Back to all work</Link>
          </Button>
        </div>
      </div>

      {project.media && project.media.length > 0 && (
        <section className="py-12 md:py-16" aria-labelledby="media-heading">
          <h2 id="media-heading" className="font-heading text-2xl font-bold text-white">Media</h2>
          <div className="mt-6 grid gap-8">
            {project.media.map((media) => (
              <figure key={media.src} className="max-w-5xl">
                <a href={media.src} target="_blank" rel="noopener noreferrer" className="group block border border-brand-border bg-brand-surface">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={media.src}
                      alt={media.alt}
                      fill
                      className={media.fit === "contain" ? "object-contain p-3" : "object-cover transition-transform duration-300 group-hover:scale-[1.01]"}
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 90vw, 960px"
                    />
                  </div>
                </a>
                <figcaption className="mt-3 flex flex-col gap-1 text-sm leading-relaxed text-brand-offwhite/65 sm:flex-row sm:items-baseline sm:gap-3">
                  <span className="font-semibold text-brand-ember">{media.kind}</span>
                  <span>{media.caption}</span>
                  <a href={media.src} target="_blank" rel="noopener noreferrer" className="text-brand-offwhite underline-offset-4 hover:text-brand-ember hover:underline">Open full size</a>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <div className="grid gap-x-14 gap-y-12 border-t border-brand-border py-12 md:grid-cols-[minmax(0,1.35fr)_minmax(260px,0.65fr)] md:py-16">
        <section aria-labelledby="purpose-heading">
          <h2 id="purpose-heading" className="font-heading text-2xl font-bold text-white">Purpose and context</h2>
          <p className="mt-5 max-w-3xl leading-relaxed text-brand-offwhite/80">{project.longDescription}</p>

          <h2 className="mt-12 font-heading text-2xl font-bold text-white">Implemented now</h2>
          <ul className="mt-5 space-y-3 text-sm leading-relaxed text-brand-offwhite/80 md:text-base">
            {project.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <span className="mt-1.5 text-brand-ember" aria-hidden="true">+</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </section>

        <aside className="border-t border-brand-border pt-8 md:border-l md:border-t-0 md:pl-8 md:pt-0" aria-label="Project facts">
          <h2 className="font-heading text-xl font-bold text-white">Platform and stack</h2>
          <h3 className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-brand-ember">Platforms</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.platforms.map((platform) => <TagPill key={platform}>{platform}</TagPill>)}
          </div>
          <h3 className="mt-7 text-xs font-semibold uppercase tracking-[0.14em] text-brand-ember">Technology</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.techStack.map((technology) => <TagPill key={technology}>{technology}</TagPill>)}
          </div>
        </aside>
      </div>

      {(project.limitations || project.nextMilestone) && (
        <section className="border-t border-brand-border py-12 md:py-16" aria-labelledby="current-state-heading">
          <h2 id="current-state-heading" className="font-heading text-2xl font-bold text-white">Current state</h2>
          <div className="mt-6 grid gap-8 md:grid-cols-2">
            {project.limitations && project.limitations.length > 0 && (
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-ember">Known limitations</h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-brand-offwhite/75">
                  {project.limitations.map((limitation) => <li key={limitation}>{limitation}</li>)}
                </ul>
              </div>
            )}
            {project.nextMilestone && (
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-ember">Next milestone</h3>
                <p className="mt-4 text-sm leading-relaxed text-brand-offwhite/75">{project.nextMilestone}</p>
              </div>
            )}
          </div>
        </section>
      )}

      {project.projectFamily && (
        <section className="border-t border-brand-border py-12 md:py-16" aria-labelledby="related-heading">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-ember">Related project collection</p>
          <h2 id="related-heading" className="mt-3 font-heading text-2xl font-bold text-white">{projectFamilies[project.projectFamily].name}</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-brand-offwhite/75">{project.relationship} {projectFamilies[project.projectFamily].description}</p>
          {relatedProjects.length > 0 && (
            <nav className="mt-7 grid gap-4 md:grid-cols-2" aria-label={`Other ${project.projectFamily} projects`}>
              {relatedProjects.map((relatedProject) => (
                <Link key={relatedProject.id} href={getProjectDetailHref(relatedProject)} className="border-l-2 border-brand-muted pl-4 transition-colors hover:border-brand-ember focus-visible:border-brand-ember">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-ember">{relatedProject.category}</p>
                  <h3 className="mt-2 font-heading text-lg font-bold text-white">{relatedProject.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-offwhite/65">{relatedProject.relationship}</p>
                </Link>
              ))}
            </nav>
          )}
        </section>
      )}
    </article>
  );
}