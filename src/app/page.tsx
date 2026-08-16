import { Hero } from "@/components/sections/Hero";
import { ContactSection } from "@/components/sections/ContactSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { FeaturedProject } from "@/components/projects/FeaturedProject";
import { FadeIn } from "@/components/ui/FadeIn";
import { getApps, getGames, getFeatured } from "@/data/projects";

export default function Home() {
  const apps = getApps();
  const games = getGames();
  const featured = getFeatured();

  return (
    <>
      <Hero />
      
      <div className="container mx-auto px-4 space-y-32 py-20 relative z-10">
        
        {/* Featured Section */}
        {featured.length > 0 && (
          <FadeIn>
            <section id="featured">
              <SectionHeading subtitle="Spotlight on active flagship applications and playable game prototypes.">
                Featured Forge Projects
              </SectionHeading>
              <div className="space-y-8">
                {featured.map((project) => (
                  <FeaturedProject key={project.id} project={project} />
                ))}
              </div>
            </section>
          </FadeIn>
        )}

        {/* Apps & Tools Section */}
        <FadeIn>
          <section id="apps">
            <SectionHeading subtitle="Desktop software, developer tools, and privacy-focused web platforms built to solve problems and streamline workflows.">
              Apps & Tools
            </SectionHeading>
            <ProjectGrid projects={apps} />
          </section>
        </FadeIn>

        {/* Games Section */}
        <FadeIn>
          <section id="games">
            <SectionHeading subtitle="Action games, 3D combat tech demos, and dark-fantasy roguelikes forged with distinct gameplay depth.">
              Games & Tech Demos
            </SectionHeading>
            <ProjectGrid projects={games} />
          </section>
        </FadeIn>

        {/* About Section */}
        <FadeIn>
          <section id="about" className="glass-panel p-8 md:p-12 rounded-2xl relative overflow-hidden">
            <div className="absolute inset-y-0 left-0 w-1/3 bg-brand-accent/5 blur-3xl rounded-full transform -translate-x-1/2" />
            
            <div className="relative z-10 max-w-3xl">
              <SectionHeading>About Veno Foundry</SectionHeading>
              <div className="space-y-6 text-brand-offwhite/80 text-lg leading-relaxed">
                <p>
                  Veno Foundry is the personal build-lab of Veno — a portfolio for desktop applications, developer infrastructure, web platforms, and indie game prototypes.
                </p>
                <p>
                  The name reflects the idea of a digital forge: raw code, ideas, and architecture brought together, iterated upon, and hammered into software under one unified identity.
                </p>
                <p>
                  Everything here is built with a focus on local performance, architectural integrity, and clean user experience.
                </p>
              </div>
            </div>
          </section>
        </FadeIn>

      </div>
      
      <ContactSection />
    </>
  );
}
