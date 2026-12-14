import * as React from "react";
import { cn } from "@/lib/utils";

export interface StatProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Target number to count up to. */
  value: number;
  suffix?: string;
  label: string;
}

/** Big number that counts up when scrolled into view. */
export const Stat = React.forwardRef<HTMLDivElement, StatProps>(({ value, suffix = "", label, className, ...props }, ref) => {
  const inner = React.useRef<HTMLDivElement>(null);
  React.useImperativeHandle(ref, () => inner.current as HTMLDivElement);
  const [n, setN] = React.useState(0);
  React.useEffect(() => {
    const el = inner.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / 1400);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);
  return (
    <div ref={inner} className={cn("flex flex-col gap-2", className)} {...props}>
      <span className="font-display text-6xl tabular-nums">{n}<span className="text-gold">{suffix}</span></span>
      <span className="font-mono text-eyebrow uppercase tracking-[0.18em] text-muted-foreground">{label}</span>
    </div>
  );
});
Stat.displayName = "Stat";
