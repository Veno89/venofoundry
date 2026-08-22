import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/projects/ProjectDetail";
import { projects } from "@/data/projects";
import { getProjectMetadata } from "@/lib/project-metadata";

type GamePageProps = {
  params: Promise<{ id: string }>;
};

function getGame(id: string) {
  return projects.find((project) => project.id === id && project.type === "Game");
}

export function generateStaticParams() {
  return projects.filter((project) => project.type === "Game").map((project) => ({ id: project.id }));
}

export async function generateMetadata({ params }: GamePageProps): Promise<Metadata> {
  const { id } = await params;
  const game = getGame(id);

  if (!game) {
    return {
      title: "Project not found",
      robots: { index: false, follow: false },
    };
  }

  return getProjectMetadata(game);
}

export default async function GamePage({ params }: GamePageProps) {
  const { id } = await params;
  const game = getGame(id);

  if (!game) {
    notFound();
  }

  return <ProjectDetail project={game} collectionLabel="Games and interactive work" />;
}
