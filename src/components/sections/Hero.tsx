import { Button } from "@/components/ui/Button";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36">
      <div className="container mx-auto px-4 relative z-20">
        <div className="max-w-3xl">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.16em] text-brand-ember">
            Independent portfolio and build lab
          </p>
          
          <h1 className="mb-6 text-5xl font-heading font-extrabold leading-[0.95] text-white md:text-7xl">
            Forged in the <span className="text-brand-ember text-glow">Dark.</span>
          </h1>
          
          <p className="max-w-2xl text-xl leading-relaxed text-brand-offwhite/90 md:text-2xl">
            Independent Windows apps, developer tools, web products, and dark game projects, built and continuously refined by Veno.
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-offwhite/65 md:text-lg">
            Explore public betas and live tools alongside source-available experiments and development case studies.
          </p>
          
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button size="lg" asChild>
              <Link href="#featured">Explore featured work</Link>
            </Button>
            <Button variant="secondary" size="lg" asChild>
              <Link href="#work">Browse all projects</Link>
            </Button>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-brand-offwhite/65">
            <li>Public betas and live browser tools</li>
            <li>Source-available technical experiments</li>
            <li>Private development case studies</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
