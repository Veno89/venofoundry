import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-brand-surface border-t border-brand-border py-12 mt-24">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <Link href="/" className="text-xl font-heading font-bold text-white tracking-wide">
            VENO <span className="text-brand-accent">FOUNDRY</span>
          </Link>
          <p className="text-brand-offwhite/60 text-sm">
            Apps, developer tools, and dark indie games forged by Veno.
          </p>
        </div>
        
        <div className="flex gap-6 text-sm font-medium">
          <Link href="/#apps" className="text-brand-offwhite/80 hover:text-brand-accent transition-colors">
            Apps & Tools
          </Link>
          <Link href="/#games" className="text-brand-offwhite/80 hover:text-brand-accent transition-colors">
            Games
          </Link>
          <Link href="https://github.com/Veno89" target="_blank" rel="noopener noreferrer" className="text-brand-offwhite/80 hover:text-brand-accent transition-colors">
            GitHub
          </Link>
        </div>
      </div>
      
      <div className="container mx-auto px-4 mt-8 pt-8 border-t border-brand-border/50 text-center md:text-left flex flex-col md:flex-row justify-between items-center">
        <p className="text-brand-offwhite/40 text-xs">
          &copy; {new Date().getFullYear()} Veno Foundry. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
