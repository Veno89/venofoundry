import * as React from "react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center pt-20">
      <div className="container mx-auto px-4 relative z-20">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-accent/30 bg-brand-accent/10 text-brand-accent text-xs font-semibold uppercase tracking-widest mb-8">
            <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" />
            The Forge is active
          </div>
          
          <h1 className="text-5xl md:text-7xl font-heading font-extrabold text-white mb-6 leading-tight tracking-tight">
            Forged in the <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-brand-ember text-glow">
              Dark.
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-brand-offwhite/80 max-w-2xl mb-12 font-light leading-relaxed">
            A home for experimental apps, indie games, and developer-built tools by Veno.
          </p>
          
          <div className="flex flex-wrap items-center gap-4">
            <Button size="lg" asChild>
              <Link href="#apps">Explore Projects</Link>
            </Button>
            <Button variant="secondary" size="lg" asChild>
              <Link href="#games">View Games</Link>
            </Button>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-brand-offwhite/40">
        <span className="text-xs uppercase tracking-widest font-mono">Scroll</span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </div>
    </section>
  );
}
