import * as React from "react";
import { cn } from "@/utils/cn";
import { ProjectStatus } from "@/data/projects";

interface StatusBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  status: ProjectStatus;
}

export function StatusBadge({ status, className, ...props }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border tracking-wide whitespace-nowrap",
        {
          "bg-emerald-950/40 text-emerald-400 border-emerald-800/60": status === "Released",
          "bg-teal-950/40 text-teal-300 border-teal-800/60": status === "Public Beta",
          "bg-brand-accent/15 text-brand-accent border-brand-accent/30": status === "Active Development" || status === "In Development",
          "bg-amber-950/40 text-amber-400 border-amber-800/60": status === "Tech Demo",
          "bg-sky-950/40 text-sky-400 border-sky-800/60": status === "Prototype",
          "bg-brand-surface text-brand-offwhite border-brand-border": status === "Concept",
        },
        className
      )}
      {...props}
    >
      {status}
    </span>
  );
}
