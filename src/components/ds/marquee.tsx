import * as React from "react";
import { cn } from "@/lib/utils";

export interface MarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  items: string[];
}

/** Infinite scrolling band of words, e.g. skills or clients. Pauses on hover. */
export const Marquee = React.forwardRef<HTMLDivElement, MarqueeProps>(({ items, className, ...props }, ref) => (
  <div ref={ref} className={cn("group overflow-hidden border-y border-border py-6", className)} {...props}>
    <div className="flex w-max animate-marquee gap-12 group-hover:[animation-play-state:paused]">
      {[...items, ...items].map((it, i) => (
        <span key={i} aria-hidden={i >= items.length} className="flex items-center gap-12 font-display text-4xl text-muted-foreground transition-colors hover:text-foreground">
          {it}<span className="text-gold">✦</span>
        </span>
      ))}
    </div>
  </div>
));
Marquee.displayName = "Marquee";
