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
        "inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border",
        {
          "bg-green-950/30 text-green-400 border-green-900/50": status === "Released",
          "bg-brand-muted/30 text-brand-accent border-brand-accent/30": status === "In Development",
          "bg-blue-950/30 text-blue-400 border-blue-900/50": status === "Prototype",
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
