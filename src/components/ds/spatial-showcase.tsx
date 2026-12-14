import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const SpatialScene = React.lazy(() => import("./spatial-scene"));

export const spatialShowcaseVariants = cva(
  "relative isolate overflow-hidden rounded-2xl border border-border",
  {
    variants: {
      surface: { plain: "bg-surface", elevated: "bg-elevated shadow-lift", stage: "bg-[radial-gradient(ellipse_at_center,var(--gold-soft),transparent_70%)] bg-surface" },
      size: { md: "h-80", lg: "h-[28rem]", xl: "h-[36rem]" },
    },
    defaultVariants: { surface: "stage", size: "lg" },
  },
);

export interface SpatialShowcaseProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof spatialShowcaseVariants> {
  /** Which 3D piece to render: a live luxury watch, or a gold sculpture. */
  scene?: "watch" | "artifact";
  /** Accessible description of the 3D piece. */
  label: string;
  /** Optional overlay caption (eyebrow, title) rendered on top of the canvas. */
  children?: React.ReactNode;
}

/**
 * Interactive 3D stage for case studies. Drag to rotate. Loads three.js only
 * in the browser; with reduced motion the piece stays still.
 */
export const SpatialShowcase = React.forwardRef<HTMLDivElement, SpatialShowcaseProps>(
  ({ scene = "watch", label, surface, size, className, children, ...props }, ref) => {
    const reduced = useReducedMotion();
    const [mounted, setMounted] = React.useState(false);
    const [ready, setReady] = React.useState(false);
    React.useEffect(() => setMounted(true), []);
    return (
      <div ref={ref} role="img" aria-label={label} data-scene-ready={ready ? "" : undefined}
        className={cn(spatialShowcaseVariants({ surface, size }), className)} {...props}>
        {!ready ? <div aria-hidden className="absolute inset-0 grid place-items-center"><span className="size-16 animate-pulse rounded-full bg-gold-soft" /></div> : null}
        {mounted ? (
          <React.Suspense fallback={null}>
            <div className={cn("absolute inset-0 transition-opacity duration-1000 ease-luxe", ready ? "opacity-100" : "opacity-0")}>
              <SpatialScene scene={scene} animate={!reduced} onReady={() => setReady(true)} />
            </div>
          </React.Suspense>
        ) : null}
        {children ? <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6">{children}</div> : null}
        <span className="pointer-events-none absolute right-5 top-5 font-mono text-eyebrow uppercase tracking-[0.18em] text-muted-foreground">Drag to rotate</span>
      </div>
    );
  },
);
SpatialShowcase.displayName = "SpatialShowcase";
