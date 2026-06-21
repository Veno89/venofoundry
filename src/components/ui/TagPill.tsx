import * as React from "react";
import { cn } from "@/utils/cn";

interface TagPillProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
}

export function TagPill({ children, className, ...props }: TagPillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-1 rounded-md text-xs font-mono bg-brand-surface-hover text-brand-offwhite/80 border border-brand-border/50",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
