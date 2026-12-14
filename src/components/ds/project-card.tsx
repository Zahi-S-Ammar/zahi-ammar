import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { TiltCard } from "./tilt-card";
import { Badge } from "./badge";

export interface ProjectCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  category: string;
  year: string;
  tags?: string[];
  /** Image URL or visual node shown in the card media area. */
  media?: React.ReactNode;
  href?: string;
}

/** Portfolio case-study card: tilting media, title, meta and tags. */
export const ProjectCard = React.forwardRef<HTMLDivElement, ProjectCardProps>(
  ({ title, category, year, tags = [], media, href, className, ...props }, ref) => (
    <TiltCard ref={ref} className={cn("group", className)} {...props}>
      <div className="aspect-[4/3] overflow-hidden bg-elevated">
        <div className="size-full transition-transform duration-1000 ease-luxe group-hover:scale-105">{media}</div>
      </div>
      <div className="flex items-start justify-between gap-4 p-6">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-eyebrow uppercase tracking-[0.18em] text-muted-foreground">{category} · {year}</span>
          <h3 className="font-display text-3xl">
            {href ? <a href={href} className="outline-none after:absolute after:inset-0 focus-visible:underline decoration-gold">{title}</a> : title}
          </h3>
          {tags.length ? <div className="flex flex-wrap gap-2 pt-2">{tags.map((t) => <Badge key={t}>{t}</Badge>)}</div> : null}
        </div>
        <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full border border-border transition-all duration-500 ease-luxe group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold group-hover:text-gold-foreground">
          <ArrowUpRight className="size-4" />
        </span>
      </div>
    </TiltCard>
  ),
);
ProjectCard.displayName = "ProjectCard";
