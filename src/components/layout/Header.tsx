"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Menu, X } from "lucide-react";

const navItems = [
  { href: "/#featured", label: "Featured" },
  { href: "/#work", label: "All work" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const menuRef = React.useRef<HTMLElement>(null);
  const menuButtonRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && isMenuOpen) {
        event.preventDefault();
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  React.useEffect(() => {
    if (isMenuOpen) {
      menuRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    }
  }, [isMenuOpen]);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-brand-border bg-brand-background/95 backdrop-blur-sm">
      <div className="container mx-auto flex h-[4.5rem] items-center justify-between px-4">
        <Link href="/" className="group flex min-h-11 items-center gap-3 font-heading font-bold text-white" aria-label="Veno Foundry home">
          <span className="grid h-9 w-9 place-items-center border border-brand-accent/70 bg-brand-primary text-sm tracking-[0.08em] text-white transition-colors group-hover:border-brand-ember group-hover:bg-brand-surface-hover">
            VF
          </span>
          <span className="text-lg tracking-[0.08em] sm:text-xl">VENO FOUNDRY</span>
        </Link>
        
        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-brand-offwhite/80 underline-offset-4 transition-colors hover:text-brand-ember hover:underline">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" asChild className="hidden md:inline-flex">
            <Link href="https://github.com/Veno89" target="_blank" rel="noopener noreferrer">
              GitHub
            </Link>
          </Button>
          <button
            ref={menuButtonRef}
            type="button"
            className="grid h-11 w-11 place-items-center border border-brand-border bg-brand-surface text-brand-offwhite transition-colors hover:border-brand-ember hover:text-brand-ember md:hidden"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            title={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav ref={menuRef} id="mobile-navigation" className="border-t border-brand-border bg-brand-surface px-4 py-3 md:hidden" aria-label="Mobile navigation">
          <div className="container mx-auto grid gap-1">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="flex min-h-11 items-center px-3 text-sm font-medium text-brand-offwhite/85 transition-colors hover:bg-brand-surface-hover hover:text-brand-ember" onClick={closeMenu}>
                {item.label}
              </Link>
            ))}
            <a href="https://github.com/Veno89" target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center px-3 text-sm font-medium text-brand-offwhite/85 transition-colors hover:bg-brand-surface-hover hover:text-brand-ember" onClick={closeMenu}>
              GitHub
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
