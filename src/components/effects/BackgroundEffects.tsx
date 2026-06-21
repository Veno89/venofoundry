import * as React from "react";

export function BackgroundEffects() {
  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
      {/* Very subtle grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(to right, var(--color-brand-offwhite) 1px, transparent 1px), linear-gradient(to bottom, var(--color-brand-offwhite) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />
      
      {/* Ambient glows */}
      <div className="absolute top-0 right-0 w-[50vw] h-[50vh] bg-brand-accent/5 rounded-full blur-[120px] transform translate-x-1/4 -translate-y-1/4" />
      <div className="absolute bottom-0 left-0 w-[60vw] h-[60vh] bg-brand-muted/10 rounded-full blur-[150px] transform -translate-x-1/4 translate-y-1/4" />
      
      {/* Top gradient to fade the grid */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-background/80 via-transparent to-brand-background/80" />
    </div>
  );
}
