import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-panel border-b-0 border-brand-border/50 bg-brand-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-heading font-bold text-white flex items-center gap-2 group">
          <span className="text-brand-accent group-hover:text-glow transition-all">VF</span>
          <span className="hidden sm:inline-block tracking-wide">VENO FOUNDRY</span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/#apps" className="text-sm font-medium text-brand-offwhite/80 hover:text-brand-accent transition-colors">
            Apps & Tools
          </Link>
          <Link href="/#games" className="text-sm font-medium text-brand-offwhite/80 hover:text-brand-accent transition-colors">
            Games
          </Link>
          <Link href="/#about" className="text-sm font-medium text-brand-offwhite/80 hover:text-brand-accent transition-colors">
            About
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" asChild className="hidden sm:inline-flex">
            <Link href="https://github.com/Veno89" target="_blank" rel="noopener noreferrer">
              GitHub
            </Link>
          </Button>
          <Button variant="outline" size="sm" asChild>
            <Link href="/#contact">Contact</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
