import * as React from "react";
import { cn } from "@/utils/cn";

interface SectionHeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode;
  subtitle?: string;
}

export function SectionHeading({ children, subtitle, className, ...props }: SectionHeadingProps) {
  return (
    <div className={cn("mb-12", className)}>
      <h2 
        className="text-3xl md:text-4xl font-heading font-bold text-white mb-4 relative inline-block"
        {...props}
      >
        {children}
        <span className="absolute -bottom-2 left-0 w-1/3 h-1 bg-brand-accent rounded-full box-glow"></span>
      </h2>
      {subtitle && (
        <p className="text-brand-offwhite/70 text-lg max-w-2xl mt-4">
          {subtitle}
        </p>
      )}
    </div>
  );
}
