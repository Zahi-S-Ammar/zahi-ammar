import * as React from "react";
import { cn } from "@/lib/utils";

export interface RevealProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Entry direction of the reveal. */
  from?: "up" | "fade" | "scale";
  /** Delay in ms, for staggering siblings. */
  delay?: number;
}

const hidden = { up: "translate-y-10 opacity-0", fade: "opacity-0", scale: "scale-95 opacity-0" } as const;

/** Animates its children into view when scrolled to. */
export const Reveal = React.forwardRef<HTMLDivElement, RevealProps>(
  ({ from = "up", delay = 0, className, style, children, ...props }, ref) => {
    const inner = React.useRef<HTMLDivElement>(null);
    React.useImperativeHandle(ref, () => inner.current as HTMLDivElement);
    const [shown, setShown] = React.useState(false);
    React.useEffect(() => {
      const el = inner.current;
      if (!el) return;
      const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { setShown(true); io.disconnect(); } }, { threshold: 0.15 });
      io.observe(el);
      return () => io.disconnect();
    }, []);
    return (
      <div
        ref={inner}
        className={cn("transition-all duration-1000 ease-luxe", !shown && hidden[from], className)}
        style={{ transitionDelay: `${delay}ms`, ...style }}
        {...props}
      >
        {children}
      </div>
    );
  },
);
Reveal.displayName = "Reveal";
