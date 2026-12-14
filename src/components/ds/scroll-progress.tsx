import * as React from "react";
import { cn } from "@/lib/utils";

export interface ScrollProgressProps extends React.HTMLAttributes<HTMLDivElement> {}

/** Thin gold bar fixed to the top that fills as the page scrolls. */
export const ScrollProgress = React.forwardRef<HTMLDivElement, ScrollProgressProps>(({ className, ...props }, ref) => {
  const [p, setP] = React.useState(0);
  React.useEffect(() => {
    const on = () => { const h = document.documentElement; setP(h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)); };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div ref={ref} role="progressbar" aria-label="Page scroll progress" aria-valuenow={Math.round(p * 100)} aria-valuemin={0} aria-valuemax={100}
      className={cn("fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-gold", className)} style={{ transform: `scaleX(${p})` }} {...props} />
  );
});
ScrollProgress.displayName = "ScrollProgress";
