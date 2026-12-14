import * as React from "react";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Maximum tilt in degrees. */
  max?: number;
}

/** 3D card that tilts toward the cursor with a moving gold light. */
export const TiltCard = React.forwardRef<HTMLDivElement, TiltCardProps>(
  ({ max = 8, className, children, onMouseMove, onMouseLeave, ...props }, ref) => {
    const [s, setS] = React.useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
    const reduced = useReducedMotion();
    return (
      <div className="[perspective:1000px]">
        <div
          ref={ref}
          className={cn("relative overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-transform duration-300 ease-luxe [transform-style:preserve-3d] hover:shadow-lift", className)}
          style={{ transform: `rotateX(${s.rx}deg) rotateY(${s.ry}deg)` }}
          onMouseMove={(e) => {
            onMouseMove?.(e);
            if (reduced) return;
            const r = e.currentTarget.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
            setS({ rx: (0.5 - py) * max * 2, ry: (px - 0.5) * max * 2, gx: px * 100, gy: py * 100 });
          }}
          onMouseLeave={(e) => { onMouseLeave?.(e); setS({ rx: 0, ry: 0, gx: 50, gy: 50 }); }}
          {...props}
        >
          {children}
          <div aria-hidden className="pointer-events-none absolute inset-0 opacity-60 transition-opacity" style={{ background: `radial-gradient(400px circle at ${s.gx}% ${s.gy}%, var(--gold-soft), transparent 60%)` }} />
        </div>
      </div>
    );
  },
);
TiltCard.displayName = "TiltCard";
