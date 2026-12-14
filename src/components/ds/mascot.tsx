import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export type MascotMood = "idle" | "happy" | "curious" | "sleepy" | "excited";

export const mascotVariants = cva("relative inline-block select-none", {
  variants: { size: { sm: "size-16", md: "size-24", lg: "size-40", xl: "size-64" } },
  defaultVariants: { size: "md" },
});

export interface MascotProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof mascotVariants> {
  /** Facial expression / animation. */
  mood?: MascotMood;
  /** Eyes follow the cursor. */
  followCursor?: boolean;
  /** Accessible description; omit to hide it from screen readers. */
  label?: string;
}

/**
 * "Orbi" — the portfolio's glossy 3D orb character with an antenna and a face.
 * Pure SVG, no 3D library: it looks around, blinks, and changes mood.
 */
export const Mascot = React.forwardRef<HTMLDivElement, MascotProps>(
  ({ mood = "idle", followCursor = true, label, size, className, ...props }, ref) => {
    const inner = React.useRef<HTMLDivElement>(null);
    React.useImperativeHandle(ref, () => inner.current as HTMLDivElement);
    const reduced = useReducedMotion();
    const [look, setLook] = React.useState({ x: 0, y: 0 });
    const id = React.useId().replace(/:/g, "");

    React.useEffect(() => {
      if (!followCursor || reduced) return;
      const on = (e: PointerEvent) => {
        const r = inner.current?.getBoundingClientRect();
        if (!r) return;
        const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        const d = Math.max(1, Math.hypot(dx, dy));
        const k = Math.min(1, d / 300);
        setLook({ x: (dx / d) * 6 * k, y: (dy / d) * 5 * k });
      };
      window.addEventListener("pointermove", on);
      return () => window.removeEventListener("pointermove", on);
    }, [followCursor, reduced]);

    const eyesClosed = mood === "sleepy";
    const bounce = mood === "excited" ? "animate-bounce" : mood === "sleepy" ? "" : "animate-float";

    return (
      <div
        ref={inner}
        role={label ? "img" : undefined}
        aria-label={label}
        aria-hidden={label ? undefined : true}
        className={cn(mascotVariants({ size }), className)}
        {...props}
      >
        <div className={cn("size-full", !reduced && bounce)}>
          <svg viewBox="0 0 120 130" className="size-full overflow-visible drop-shadow-[0_18px_24px_oklch(0_0_0/45%)]">
            <defs>
              <radialGradient id={`b${id}`} cx="35%" cy="30%" r="75%">
                <stop offset="0%" stopColor="oklch(0.99 0.005 95)" />
                <stop offset="60%" stopColor="oklch(0.88 0.02 85)" />
                <stop offset="100%" stopColor="oklch(0.62 0.05 75)" />
              </radialGradient>
              <radialGradient id={`g${id}`} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="var(--gold)" />
                <stop offset="100%" stopColor="var(--gold)" stopOpacity="0" />
              </radialGradient>
              <linearGradient id={`v${id}`} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="oklch(0.1 0 0)" />
                <stop offset="100%" stopColor="oklch(0.2 0.01 285)" />
              </linearGradient>
            </defs>
            {/* ground shadow */}
            <ellipse cx="60" cy="126" rx="28" ry="4" fill="black" opacity="0.25" />
            {/* antenna */}
            <g className={cn("origin-[60px_30px]", mood === "curious" && "rotate-12", "transition-transform duration-700")}>
              <line x1="60" y1="30" x2="60" y2="12" stroke="var(--muted-foreground)" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="60" cy="10" r="9" fill={`url(#g${id})`} opacity="0.6" />
              <circle cx="60" cy="10" r="4.5" fill="var(--gold)" />
            </g>
            {/* body */}
            <circle cx="60" cy="72" r="46" fill={`url(#b${id})`} stroke="var(--border)" strokeWidth="1" />
            <ellipse cx="44" cy="50" rx="14" ry="8" fill="white" opacity="0.7" transform="rotate(-25 44 50)" />
            {/* visor */}
            <rect x="26" y="52" width="68" height="40" rx="20" fill={`url(#v${id})`} stroke="var(--gold)" strokeOpacity="0.35" />
            {/* eyes */}
            <g style={{ transform: `translate(${look.x}px, ${look.y}px)` }} className="transition-transform duration-200 ease-out">
              {eyesClosed ? (
                <g stroke="var(--gold)" strokeWidth="3" strokeLinecap="round" fill="none">
                  <path d="M40 72 q6 4 12 0" /><path d="M68 72 q6 4 12 0" />
                </g>
              ) : mood === "happy" || mood === "excited" ? (
                <g stroke="var(--gold)" strokeWidth="3.5" strokeLinecap="round" fill="none">
                  <path d="M40 74 q6 -8 12 0" /><path d="M68 74 q6 -8 12 0" />
                </g>
              ) : (
                <g fill="var(--gold)" className={cn(!reduced && "animate-blink")} style={{ transformOrigin: "60px 72px" }}>
                  <ellipse cx="46" cy="72" rx="5.5" ry={mood === "curious" ? 8 : 7} />
                  <ellipse cx="74" cy="72" rx="5.5" ry={mood === "curious" ? 8 : 7} />
                  <circle cx="48" cy="69" r="1.8" fill="white" opacity="0.8" />
                  <circle cx="76" cy="69" r="1.8" fill="white" opacity="0.8" />
                </g>
              )}
            </g>
            {/* cheeks */}
            {mood !== "sleepy" ? (
              <g fill="var(--gold)" opacity="0.25"><ellipse cx="34" cy="96" rx="6" ry="3" /><ellipse cx="86" cy="96" rx="6" ry="3" /></g>
            ) : (
              <text x="92" y="40" fill="var(--muted-foreground)" fontSize="12" fontFamily="var(--font-mono)">z</text>
            )}
          </svg>
        </div>
      </div>
    );
  },
);
Mascot.displayName = "Mascot";

export interface ScrollMascotProps extends Omit<MascotProps, "mood"> {
  /** Seconds without scrolling before Orbi falls asleep. */
  sleepAfter?: number;
  /** Optional speech bubble per scroll progress range, e.g. [[0, "Hi!"], [0.5, "Halfway there"]]. */
  messages?: Array<[number, string]>;
}

/**
 * Orbi pinned to the side of the page. As you scroll it travels down the
 * screen, spins, gets excited when you scroll fast, and dozes off when idle.
 */
export const ScrollMascot = React.forwardRef<HTMLDivElement, ScrollMascotProps>(
  ({ sleepAfter = 6, messages = [], className, size = "sm", ...props }, ref) => {
    const reduced = useReducedMotion();
    const [p, setP] = React.useState(0);
    const [mood, setMood] = React.useState<MascotMood>("happy");
    React.useEffect(() => {
      let last = window.scrollY, idle: ReturnType<typeof setTimeout>, calm: ReturnType<typeof setTimeout>;
      const arm = () => { clearTimeout(idle); idle = setTimeout(() => setMood("sleepy"), sleepAfter * 1000); };
      const on = () => {
        const h = document.documentElement;
        setP(h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight));
        const v = Math.abs(window.scrollY - last); last = window.scrollY;
        setMood(v > 40 ? "excited" : "curious");
        clearTimeout(calm); calm = setTimeout(() => setMood("idle"), 700);
        arm();
      };
      arm(); on();
      window.addEventListener("scroll", on, { passive: true });
      return () => { window.removeEventListener("scroll", on); clearTimeout(idle); clearTimeout(calm); };
    }, [sleepAfter]);
    const msg = [...messages].reverse().find(([at]) => p >= at)?.[1];
    return (
      <div
        ref={ref}
        className={cn("pointer-events-none fixed right-6 z-40 transition-[top] duration-700 ease-luxe", className)}
        style={{ top: `calc(12vh + ${p * 66}vh)` }}
        {...props}
      >
        {msg ? (
          <div key={msg} className="absolute right-full top-2 mr-3 w-max max-w-48 animate-in fade-in slide-in-from-right-2 rounded-2xl rounded-tr-sm border border-border bg-popover px-3 py-2 text-xs text-popover-foreground shadow-soft">
            {msg}
          </div>
        ) : null}
        <div style={{ transform: reduced ? undefined : `rotate(${Math.sin(p * Math.PI * 4) * 10}deg)` }} className="pointer-events-auto transition-transform duration-500">
          <Mascot mood={mood} size={size} label="Orbi, the portfolio mascot" />
        </div>
      </div>
    );
  },
);
ScrollMascot.displayName = "ScrollMascot";
