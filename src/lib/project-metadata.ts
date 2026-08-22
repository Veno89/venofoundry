import type { Metadata } from "next";
import { getPrimaryMedia, getProjectDetailHref, type Project } from "@/data/projects";
import { absoluteUrl, siteName } from "@/lib/site";

export function getProjectMetadata(project: Project): Metadata {
  const canonicalPath = getProjectDetailHref(project);
  const media = getPrimaryMedia(project);

  return {
    title: project.name,
    description: project.shortDescription,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "website",
      url: canonicalPath,
      title: `${project.name} | ${siteName}`,
      description: project.shortDescription,
      siteName,
      ...(media ? {
        images: [{
          url: media.src,
          alt: media.alt,
        }],
      } : {}),
    },
    twitter: {
      card: media ? "summary_large_image" : "summary",
      title: `${project.name} | ${siteName}`,
      description: project.shortDescription,
      ...(media ? { images: [media.src] } : {}),
    },
  };
}

export function getProjectStructuredData(project: Project) {
  const canonicalPath = getProjectDetailHref(project);
  const media = getPrimaryMedia(project);
  const isGame = project.type === "Game";

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": isGame ? "VideoGame" : "SoftwareApplication",
        name: project.name,
        description: project.shortDescription,
        url: absoluteUrl(canonicalPath),
        ...(media ? { image: absoluteUrl(media.src) } : {}),
        ...(project.links.github ? { sameAs: [project.links.github] } : {}),
        ...(isGame
          ? { gamePlatform: project.platforms }
          : {
              applicationCategory: project.category,
              operatingSystem: project.platforms.join(", "),
            }),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: absoluteUrl("/"),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "All work",
            item: absoluteUrl("/#work"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.name,
            item: absoluteUrl(canonicalPath),
          },
        ],
      },
    ],
  };
}

export function serializeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}