import { projects } from "@/data/projects";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { TagPill } from "@/components/ui/TagPill";
import { StatusBadge } from "@/components/ui/StatusBadge";
import Link from "next/link";
import { ArrowLeft, Code2 } from "lucide-react";

export async function generateStaticParams() {
  return projects
    .filter(p => p.type === 'App' || p.type === 'Tool')
    .map((project) => ({
      id: project.id,
    }));
}

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = projects.find(p => p.id === id && (p.type === 'App' || p.type === 'Tool'));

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
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden mb-12 border border-brand-border/50 shadow-2xl">
            <Image src={project.image} alt={project.name} fill className="object-cover" priority />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-background to-transparent opacity-60" />
          </div>
        )}

        <div className="flex flex-col md:flex-row gap-8 items-start justify-between mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <StatusBadge status={project.status} />
              <span className="text-xs uppercase tracking-wider text-brand-accent font-semibold">{project.category}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
              {project.name}
            </h1>
            <p className="text-xl text-brand-offwhite/80 max-w-2xl leading-relaxed">
              {project.shortDescription}
            </p>
          </div>

          <div className="flex flex-col gap-3 min-w-[200px]">
            {project.links.primary && (
              <Button asChild className="w-full">
                <Link href={project.links.primary} target="_blank">
                  Visit Project
                </Link>
              </Button>
            )}
            {project.links.github && (
              <Button variant="secondary" asChild className="w-full">
                <Link href={project.links.github} target="_blank">
                  <Code2 className="mr-2 h-4 w-4" /> Source Code
                </Link>
              </Button>
            )}
          </div>
        </div>

        <div className="prose prose-invert prose-brand max-w-none">
          <h2 className="text-2xl font-heading font-bold text-white mb-4">About</h2>
          <p className="text-brand-offwhite/80 text-lg leading-relaxed mb-8">
            {project.longDescription || project.shortDescription}
          </p>

          <h2 className="text-2xl font-heading font-bold text-white mb-4">Tech Stack & Tags</h2>
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tags.map(tag => (
              <TagPill key={tag} className="text-sm px-3 py-1.5">{tag}</TagPill>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
