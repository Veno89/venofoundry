import type * as React from "react";
import type { ProjectAvailability } from "@/data/projects";
import { cn } from "@/utils/cn";

interface AvailabilityBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  availability: ProjectAvailability;
}

const availabilityStyles: Record<ProjectAvailability, string> = {
  "Download public beta": "border-emerald-700/70 bg-emerald-950/40 text-emerald-200",
  "Open live application": "border-emerald-700/70 bg-emerald-950/40 text-emerald-200",
  "Source available": "border-amber-700/70 bg-amber-950/40 text-amber-200",
  "Private development build": "border-brand-border bg-brand-surface-hover text-brand-offwhite/80",
  "Development case study": "border-brand-border bg-brand-surface-hover text-brand-offwhite/80",
  "Not publicly available": "border-brand-border bg-brand-surface-hover text-brand-offwhite/80",
};

export function AvailabilityBadge({ availability, className, ...props }: AvailabilityBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center border px-2 py-0.5 text-xs font-medium leading-5",
        availabilityStyles[availability],
        className,
      )}
      {...props}
    >
      {availability}
    </span>
  );
}