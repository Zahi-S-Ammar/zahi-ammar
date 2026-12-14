import * as React from "react";
import { cn } from "@/lib/utils";

export interface SectionHeadingProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Small numbered label above the title, e.g. "01 — Work". */
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "start" | "center";
}

/** Eyebrow + serif headline + description block for page sections. */
export const SectionHeading = React.forwardRef<HTMLDivElement, SectionHeadingProps>(
  ({ eyebrow, title, description, align = "start", className, ...props }, ref) => (
    <div ref={ref} className={cn("flex max-w-3xl flex-col gap-4", align === "center" && "mx-auto items-center text-center", className)} {...props}>
      {eyebrow ? <span className="font-mono text-eyebrow uppercase tracking-[0.18em] text-gold">{eyebrow}</span> : null}
      <h2 className="font-display text-headline">{title}</h2>
      {description ? <p className="text-lg leading-relaxed text-muted-foreground">{description}</p> : null}
    </div>
  ),
);
SectionHeading.displayName = "SectionHeading";
