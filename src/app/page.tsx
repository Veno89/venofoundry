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
              <SectionHeading>Featured Forge Project</SectionHeading>
              <FeaturedProject project={featured[0]} />
            </section>
          </FadeIn>
        )}

        {/* Apps & Tools Section */}
        <FadeIn>
          <section id="apps">
            <SectionHeading subtitle="Software, developer tools, and desktop applications built to solve problems and improve workflows.">
              Apps & Tools
            </SectionHeading>
            <ProjectGrid projects={apps} />
          </section>
        </FadeIn>

        {/* Games Section */}
        <FadeIn>
          <section id="games">
            <SectionHeading subtitle="Indie games and interactive experiences pushing dark fantasy and action aesthetics.">
              Games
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
                  Veno Foundry is the personal build-lab of Veno — a place for experimental apps, desktop tools, web platforms, and dark indie game projects.
                </p>
                <p>
                  The name reflects the idea of a digital forge: raw code, concepts, and ideas brought together, heated up, and hammered into software under one unified identity.
                </p>
                <p>
                  Everything here is built with a focus on modern, performant, and uncompromising design.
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
