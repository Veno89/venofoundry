import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/projects/ProjectDetail";
import { projects } from "@/data/projects";
import { getProjectMetadata } from "@/lib/project-metadata";

type ProjectPageProps = {
  params: Promise<{ id: string }>;
};

function getProject(id: string) {
  return projects.find((project) => project.id === id && (project.type === "App" || project.type === "Tool"));
}

export function generateStaticParams() {
  return projects
    .filter((project) => project.type === "App" || project.type === "Tool")
    .map((project) => ({ id: project.id }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = getProject(id);

  if (!project) {
    return {
      title: "Project not found",
      robots: { index: false, follow: false },
    };
  }

  return getProjectMetadata(project);
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = getProject(id);

  if (!project) {
    notFound();
  }

  return <ProjectDetail project={project} collectionLabel="Apps and tools" />;
}
