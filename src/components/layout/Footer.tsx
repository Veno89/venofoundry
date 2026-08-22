import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-brand-border bg-brand-surface py-12">
      <div className="container mx-auto flex flex-col items-center justify-between gap-6 px-4 md:flex-row">
        <div className="flex flex-col items-center gap-2 md:items-start">
          <Link href="/" className="font-heading text-xl font-bold tracking-[0.08em] text-white">
            VENO <span className="text-brand-ember">FOUNDRY</span>
          </Link>
          <p className="text-sm text-brand-offwhite/70">
            Independent apps, developer tools, and dark game projects.
          </p>
        </div>
        
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm font-medium" aria-label="Footer navigation">
          <Link href="/#featured" className="text-brand-offwhite/80 underline-offset-4 hover:text-brand-ember hover:underline">
            Featured
          </Link>
          <Link href="/#work" className="text-brand-offwhite/80 underline-offset-4 hover:text-brand-ember hover:underline">
            All work
          </Link>
          <Link href="/#contact" className="text-brand-offwhite/80 underline-offset-4 hover:text-brand-ember hover:underline">
            Contact
          </Link>
          <Link href="https://github.com/Veno89" target="_blank" rel="noopener noreferrer" className="text-brand-offwhite/80 underline-offset-4 hover:text-brand-ember hover:underline">
            GitHub
          </Link>
        </nav>
      </div>
      
      <div className="container mx-auto mt-8 flex flex-col items-center justify-between border-t border-brand-border/70 px-4 pt-8 text-center md:flex-row md:text-left">
        <p className="text-xs text-brand-offwhite/65">
          &copy; {new Date().getFullYear()} Veno Foundry. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
