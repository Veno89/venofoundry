import * as React from "react";

export function BackgroundEffects() {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none" aria-hidden="true">
      <div 
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage: `linear-gradient(to right, var(--color-brand-offwhite) 1px, transparent 1px), linear-gradient(to bottom, var(--color-brand-offwhite) 1px, transparent 1px)`,
          backgroundSize: '48px 48px'
        }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(7,7,7,0.9),rgba(7,7,7,0.35)_40%,rgba(7,7,7,0.92))]" />
    </div>
  );
}
