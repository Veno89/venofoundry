import { Hero } from "@/components/sections/Hero";
import { ContactSection } from "@/components/sections/ContactSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { FeaturedProject } from "@/components/projects/FeaturedProject";
import { getAvailableNow, getInTheForge, getProjectDetailHref, getSourceAvailable, getFeatured, projectFamilies, projects } from "@/data/projects";
import Link from "next/link";

export default function Home() {
  const featured = getFeatured();
  const availableNow = getAvailableNow();
  const sourceAvailable = getSourceAvailable();
  const inTheForge = getInTheForge();
  const everlastingOblivion = projects.filter((project) => project.projectFamily === "Everlasting Oblivion");

  return (
    <>
      <Hero />
      
      <div className="container relative z-10 mx-auto space-y-20 px-4 py-12 md:space-y-28 md:py-16">
        
        {featured.length > 0 && (
          <section id="featured" className="scroll-mt-24" aria-labelledby="featured-heading">
            <SectionHeading id="featured-heading" subtitle="Public betas, a live browser tool, and a source-available game systems demo.">
              Featured work
            </SectionHeading>
            <div className="space-y-6">
              {featured.map((project) => (
                <FeaturedProject key={project.id} project={project} />
              ))}
            </div>
          </section>
        )}

        <section id="work" className="scroll-mt-24" aria-labelledby="work-heading">
          <SectionHeading id="work-heading" subtitle="Every entry is grouped by what a visitor can do with it today. Type and current development status remain visible on each project.">
            Browse all work
          </SectionHeading>

          <div className="space-y-14">
            <section aria-labelledby="available-now-heading">
              <h3 id="available-now-heading" className="font-heading text-2xl font-bold text-white">Available now</h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-brand-offwhite/65">Download a public Windows beta or open a live browser application.</p>
              <div className="mt-6">
                <ProjectGrid projects={availableNow} compact />
              </div>
            </section>

            <section aria-labelledby="source-available-heading" className="border-t border-brand-border pt-10">
              <h3 id="source-available-heading" className="font-heading text-2xl font-bold text-white">Source available</h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-brand-offwhite/65">Inspectable technical work with a public repository. Availability of source is not a claim of hosted access or a public release.</p>
              <div className="mt-6">
                <ProjectGrid projects={sourceAvailable} compact />
              </div>
            </section>

            <section aria-labelledby="in-forge-heading" className="border-t border-brand-border pt-10">
              <h3 id="in-forge-heading" className="font-heading text-2xl font-bold text-white">In development</h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-brand-offwhite/65">Private builds and internal case studies with no public installer, demo, or source destination claimed.</p>
              <div className="mt-6">
                <ProjectGrid projects={inTheForge} compact />
              </div>
            </section>
          </div>
        </section>

        <section className="scroll-mt-24 border-y border-brand-border py-10 md:py-14" aria-labelledby="everlasting-oblivion-heading">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-ember">Project collection</p>
          <h2 id="everlasting-oblivion-heading" className="mt-3 font-heading text-3xl font-bold text-white">{projectFamilies["Everlasting Oblivion"].name}</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-brand-offwhite/75">{projectFamilies["Everlasting Oblivion"].description}</p>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {everlastingOblivion.map((project) => (
              <Link key={project.id} href={getProjectDetailHref(project)} className="group border-l-2 border-brand-muted pl-4 transition-colors hover:border-brand-ember focus-visible:border-brand-ember">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-ember">{project.category}</p>
                <h3 className="mt-2 font-heading text-lg font-bold text-white group-hover:text-brand-ember">{project.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-offwhite/65">{project.relationship}</p>
              </Link>
            ))}
          </div>
        </section>

        <section id="about" className="scroll-mt-24" aria-labelledby="about-heading">
          <SectionHeading id="about-heading" subtitle="Veno Foundry is an independent build lab and portfolio, not a studio or a product company.">
            How the work is made
          </SectionHeading>
          <div className="grid gap-8 border-t border-brand-border pt-8 md:grid-cols-3">
            <div>
              <h3 className="font-heading text-xl font-bold text-white">Useful systems first</h3>
              <p className="mt-3 leading-relaxed text-brand-offwhite/70">The work focuses on desktop software, developer infrastructure, and game systems that solve concrete workflow or interaction problems.</p>
            </div>
            <div>
              <h3 className="font-heading text-xl font-bold text-white">Local and privacy-conscious</h3>
              <p className="mt-3 leading-relaxed text-brand-offwhite/70">Local behavior, explicit data boundaries, and understandable operating models are preferred when the product calls for them.</p>
            </div>
            <div>
              <h3 className="font-heading text-xl font-bold text-white">Refined through iteration</h3>
              <p className="mt-3 leading-relaxed text-brand-offwhite/70">Projects are kept honest about their state while their technical foundations, interaction details, and documentation continue to improve.</p>
            </div>
          </div>
        </section>

      </div>
      
      <ContactSection />
    </>
  );
}
