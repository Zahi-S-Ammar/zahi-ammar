import * as React from "react";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export interface MagneticProps extends React.HTMLAttributes<HTMLDivElement> {
  /** How strongly the child follows the cursor (0 to 1). */
  strength?: number;
}

/** Wrapper that pulls its child toward the cursor on hover. */
export const Magnetic = React.forwardRef<HTMLDivElement, MagneticProps>(
  ({ strength = 0.35, className, children, onMouseMove, onMouseLeave, ...props }, ref) => {
    const [t, setT] = React.useState({ x: 0, y: 0 });
    const reduced = useReducedMotion();
    return (
      <div
        ref={ref}
        className={cn("inline-block transition-transform duration-500 ease-luxe", className)}
        style={{ transform: `translate(${t.x}px, ${t.y}px)` }}
        onMouseMove={(e) => {
          onMouseMove?.(e);
          if (reduced) return;
          const r = e.currentTarget.getBoundingClientRect();
          setT({ x: (e.clientX - r.left - r.width / 2) * strength, y: (e.clientY - r.top - r.height / 2) * strength });
        }}
        onMouseLeave={(e) => { onMouseLeave?.(e); setT({ x: 0, y: 0 }); }}
        {...props}
      >
        {children}
      </div>
    );
  },
);
Magnetic.displayName = "Magnetic";
