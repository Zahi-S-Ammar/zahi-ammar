import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import type { SpatialSceneName } from "./spatial-scene";

const SpatialScene = React.lazy(() => import("./spatial-scene"));

/** Catches a failed WebGL start (old phones, blocked GPU) so the stage stays calm instead of breaking the page. */
class SceneBoundary extends React.Component<{ onFail: () => void; children: React.ReactNode }, { failed: boolean }> {
  override state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  override componentDidCatch() { this.props.onFail(); }
  override render() { return this.state.failed ? null : this.props.children; }
}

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
  /** Which 3D piece to render: a watch, sculpture, game relic, or product film study. */
  scene?: SpatialSceneName;
  /** Accessible description of the 3D piece. */
  label: string;
  /** Localized drag instruction; defaults to English for library consumers. */
  interactionHint?: string;
  /** Optional overlay caption (eyebrow, title) rendered on top of the canvas. */
  children?: React.ReactNode;
}

/**
 * Interactive 3D stage for case studies. Drag to rotate. Loads three.js only
 * in the browser; with reduced motion the piece stays still.
 */
export const SpatialShowcase = React.forwardRef<HTMLDivElement, SpatialShowcaseProps>(
  ({ scene = "watch", label, interactionHint = "Drag to rotate", surface, size, className, children, ...props }, ref) => {
    const reduced = useReducedMotion();
    const target = React.useRef<HTMLDivElement>(null);
    const [nearby, setNearby] = React.useState(false);
    const [visible, setVisible] = React.useState(false);
    const [ready, setReady] = React.useState(false);
    const [failed, setFailed] = React.useState(false);
    React.useImperativeHandle(ref, () => target.current!, []);
    React.useEffect(() => {
      const el = target.current; if (!el) return;
      // Touch devices start each scene later and one at a time, so building it never lands on top of another.
      const touch = window.matchMedia("(pointer: coarse)").matches;
      const load = new IntersectionObserver(([entry]) => {
        if (entry?.isIntersecting) { setNearby(true); load.disconnect(); }
      }, { rootMargin: touch ? "150px 0px" : "600px 0px" });
      const activity = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? false), { rootMargin: touch ? "0px" : "100px 0px" });
      load.observe(el); activity.observe(el);
      return () => { load.disconnect(); activity.disconnect(); };
    }, []);
    return (
      <div ref={target} role="img" aria-label={label} data-scene-ready={ready ? "" : undefined}
        className={cn(spatialShowcaseVariants({ surface, size }), className)} {...props}>
        {!ready ? <div aria-hidden className="absolute inset-0 grid place-items-center"><span className={cn("size-16 rounded-full bg-gold-soft", !failed && "animate-pulse")} /></div> : null}
        {nearby && !failed ? (
          <SceneBoundary onFail={() => setFailed(true)}><React.Suspense fallback={null}>
            <div className={cn("absolute inset-0 transition-opacity duration-1000 ease-luxe", ready ? "opacity-100" : "opacity-0")}>
              <SpatialScene scene={scene} animate={!reduced} active={visible} onReady={() => setReady(true)} />
            </div>
          </React.Suspense></SceneBoundary>
        ) : null}
        {children ? <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6">{children}</div> : null}
        {failed ? null : <span className="pointer-events-none absolute right-5 top-5 font-mono text-eyebrow uppercase tracking-[0.18em] text-muted-foreground">{interactionHint}</span>}
      </div>
    );
  },
);
SpatialShowcase.displayName = "SpatialShowcase";
