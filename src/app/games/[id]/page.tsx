import { projects } from "@/data/projects";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { TagPill } from "@/components/ui/TagPill";
import { StatusBadge } from "@/components/ui/StatusBadge";
import Link from "next/link";
import { ArrowLeft, PlayCircle } from "lucide-react";

export async function generateStaticParams() {
  return projects
    .filter(p => p.type === 'Game')
    .map((project) => ({
      id: project.id,
    }));
}

export default async function GamePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = projects.find(p => p.id === id && p.type === 'Game');

  if (!project) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 pt-32 pb-24">
      <div className="mb-8">
        <Button variant="ghost" size="sm" asChild className="text-brand-offwhite/60 hover:text-white">
          <Link href="/#games">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Games
          </Link>
        </Button>
      </div>

      <div className="max-w-4xl mx-auto">
        {project.image && (
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden mb-12 border border-brand-border/50 shadow-2xl">
            <Image src={project.image} alt={project.name} fill className="object-cover" priority />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-background via-transparent to-transparent opacity-80" />
            
            {/* Game title overlay */}
            <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
              <div>
                <StatusBadge status={project.status} className="mb-4 bg-brand-background/80 backdrop-blur-md" />
                <h1 className="text-4xl md:text-6xl font-heading font-extrabold text-white text-shadow-lg">
                  {project.name}
                </h1>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-col md:flex-row gap-8 items-start justify-between mb-12 mt-8">
          <div>
            <p className="text-xl text-brand-offwhite/80 max-w-2xl leading-relaxed">
              {project.shortDescription}
            </p>
          </div>

          <div className="flex flex-col gap-3 min-w-[200px]">
            {project.links.demo && (
              <Button size="lg" asChild className="w-full">
                <Link href={project.links.demo} target="_blank">
                  <PlayCircle className="mr-2 h-5 w-5" /> Play Demo
                </Link>
              </Button>
            )}
            {project.links.primary && (
              <Button variant="outline" asChild className="w-full">
                <Link href={project.links.primary} target="_blank">
                  Official Website
                </Link>
              </Button>
            )}
          </div>
        </div>

        <div className="prose prose-invert prose-brand max-w-none">
          <h2 className="text-2xl font-heading font-bold text-white mb-4">About the Game</h2>
          <p className="text-brand-offwhite/80 text-lg leading-relaxed mb-8">
            {project.longDescription || project.shortDescription}
          </p>

          <h2 className="text-2xl font-heading font-bold text-white mb-4">Genres & Features</h2>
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
