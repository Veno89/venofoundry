import { projects } from "@/data/projects";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { TagPill } from "@/components/ui/TagPill";
import { StatusBadge } from "@/components/ui/StatusBadge";
import Link from "next/link";
import { ArrowLeft, Code2, Download, ExternalLink } from "lucide-react";

export async function generateStaticParams() {
  return projects
    .filter((p) => p.type === 'App' || p.type === 'Tool')
    .map((project) => ({
      id: project.id,
    }));
}

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id && (p.type === 'App' || p.type === 'Tool'));

  if (!project) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 pt-32 pb-24">
      <div className="mb-8">
        <Button variant="ghost" size="sm" asChild className="text-brand-offwhite/60 hover:text-white">
          <Link href="/#apps">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Projects
          </Link>
        </Button>
      </div>

      <div className="max-w-4xl mx-auto">
        {project.image && (
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden mb-12 border border-brand-border/50 shadow-2xl bg-brand-background/60">
            <Image 
              src={project.image} 
              alt={project.imageAlt || `${project.name} preview`} 
              fill 
              className={project.imageFit === 'contain' ? 'object-contain' : 'object-cover'}
              priority 
              sizes="(max-width: 1200px) 100vw, 900px"
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-background via-brand-background/40 to-transparent opacity-90" />
            
            {/* Title overlay */}
            <div className="absolute bottom-8 left-8 right-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <StatusBadge status={project.status} className="bg-brand-background/80 backdrop-blur-md" />
                  <span className="text-xs font-mono uppercase text-brand-accent tracking-wider font-semibold">
                    {project.category}
                  </span>
                </div>
                <h1 className="text-3xl md:text-5xl font-heading font-extrabold text-white text-shadow-lg">
                  {project.name}
                </h1>
              </div>
            </div>
          </div>
        )}

        {!project.image && (
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <StatusBadge status={project.status} />
              <span className="text-xs font-mono uppercase text-brand-accent tracking-wider font-semibold">
                {project.category}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-white mb-4">
              {project.name}
            </h1>
          </div>
        )}

        <div className="flex flex-col md:flex-row gap-8 items-start justify-between mb-12">
          <div className="flex-1">
            <p className="text-xl text-brand-offwhite/90 leading-relaxed">
              {project.shortDescription}
            </p>
          </div>

          <div className="flex flex-col gap-3 min-w-[220px] w-full md:w-auto">
            {project.links.download && (
              <Button size="lg" asChild className="w-full">
                <Link href={project.links.download} target="_blank" rel="noopener noreferrer">
                  <Download className="mr-2 h-5 w-5" /> Download Release
                </Link>
              </Button>
            )}
            {project.links.demo && (
              <Button size="lg" asChild className="w-full">
                <Link href={project.links.demo} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-5 w-5" /> Open Live App
                </Link>
              </Button>
            )}
            {project.links.github && (
              <Button variant="secondary" asChild className="w-full">
                <Link href={project.links.github} target="_blank" rel="noopener noreferrer">
                  <Code2 className="mr-2 h-4 w-4" /> Source Code
                </Link>
              </Button>
            )}
            {project.links.primary && (
              <Button variant="outline" asChild className="w-full">
                <Link href={project.links.primary} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-4 w-4" /> Official Site
                </Link>
              </Button>
            )}
          </div>
        </div>

        <div className="space-y-10">
          <section className="glass-panel p-8 rounded-xl">
            <h2 className="text-2xl font-heading font-bold text-white mb-4">About the Project</h2>
            <p className="text-brand-offwhite/80 text-base md:text-lg leading-relaxed">
              {project.longDescription}
            </p>
          </section>

          {project.features && project.features.length > 0 && (
            <section className="glass-panel p-8 rounded-xl">
              <h2 className="text-2xl font-heading font-bold text-white mb-6">Key Implemented Capabilities</h2>
              <ul className="grid md:grid-cols-2 gap-4">
                {project.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-brand-offwhite/85 text-sm md:text-base leading-snug">
                    <span className="text-brand-accent mt-1 flex-shrink-0">✦</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="glass-panel p-8 rounded-xl">
            <h2 className="text-2xl font-heading font-bold text-white mb-4">Platform & Tech Stack</h2>
            
            {project.platforms && project.platforms.length > 0 && (
              <div className="mb-6">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-accent mb-2">Target Platforms</h3>
                <div className="flex flex-wrap gap-2">
                  {project.platforms.map((plat) => (
                    <TagPill key={plat} className="bg-brand-background/60 border-brand-accent/30 text-brand-offwhite font-mono text-xs">
                      {plat}
                    </TagPill>
                  ))}
                </div>
              </div>
            )}

            {project.techStack && project.techStack.length > 0 && (
              <div className="mb-6">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-accent mb-2">Technology Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <TagPill key={tech} className="bg-brand-surface border-brand-border text-brand-offwhite text-xs">
                      {tech}
                    </TagPill>
                  ))}
                </div>
              </div>
            )}

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-accent mb-2">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <TagPill key={tag} className="text-xs px-3 py-1">{tag}</TagPill>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
