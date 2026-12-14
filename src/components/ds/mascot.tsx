import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export type MascotMood = "idle" | "happy" | "curious" | "sleepy" | "excited";

export const mascotVariants = cva("relative inline-block select-none", {
  variants: { size: { sm: "w-14", md: "w-24", lg: "w-36", xl: "w-56" } },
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

// 16×22 sprite of Zahi: swept dark hair, beard, white shirt, sage tie, charcoal jacket.
const SPRITE = [
  ".....HHHHHH.....",
  "...HHHHHHHHHH...",
  "..HHHHHHHHHHHH..",
  "..HHHHHHHHHHHHH.",
  "..HHSSSSSSSHHHH.",
  "..HSSSSSSSSSSH..",
  "..SSSSSSSSSSSS..",
  "..SHHHSSSSHHHS..",
  "..SSSSSSSSSSSS..",
  ".kSSSSSSSSSSSSk.",
  "..SSSSSkkSSSSS..",
  "..BSSSSSSSSSSB..",
  "..BBSSBBBBSSBB..",
  "..BBBBBBBBBBBB..",
  "...BBBBBBBBBB...",
  "....BBBBBBBB....",
  "......kkkk......",
  "..JJJWWTTWWJJJ..",
  ".JJJJJWTTWJJJJJ.",
  "JJJJJJWTTWJJJJJJ",
  "JJJJJJJTTJJJJJJJ",
  "JJJJJJJJJJJJJJJJ",
];
const FILL: Record<string, string> = {
  H: "var(--pixel-hair)", S: "var(--pixel-skin)", k: "var(--pixel-skin-shade)", B: "var(--pixel-beard)",
  W: "var(--pixel-shirt)", T: "var(--pixel-tie)", J: "var(--pixel-jacket)",
};
const CELLS = SPRITE.flatMap((row, y) => [...row].map((c, x) => (FILL[c] ? { x, y, f: FILL[c] } : null)).filter(Boolean)) as { x: number; y: number; f: string }[];

/**
 * "Pixel Zahi" — an 8-bit portrait of Zahi Ammar. Crisp SVG pixels: the eyes
 * follow the cursor, he blinks, breathes, tilts when curious, smiles, waves when
 * excited and dozes off when sleepy.
 */
export const Mascot = React.forwardRef<HTMLDivElement, MascotProps>(
  ({ mood = "idle", followCursor = true, label, size, className, ...props }, ref) => {
    const inner = React.useRef<HTMLDivElement>(null);
    React.useImperativeHandle(ref, () => inner.current as HTMLDivElement);
    const reduced = useReducedMotion();
    const [look, setLook] = React.useState({ x: 0, y: 0 });

    React.useEffect(() => {
      if (!followCursor || reduced) return;
      const on = (e: PointerEvent) => {
        const r = inner.current?.getBoundingClientRect();
        if (!r) return;
        const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 3);
        setLook({ x: Math.abs(dx) < 40 ? 0 : Math.sign(dx), y: dy < -80 ? -1 : 0 });
      };
      window.addEventListener("pointermove", on);
      return () => window.removeEventListener("pointermove", on);
    }, [followCursor, reduced]);

    const smiling = mood === "happy" || mood === "excited";
    const motion = reduced ? "" : mood === "excited" ? "animate-bounce" : mood === "sleepy" ? "" : "animate-float";

    return (
      <div
        ref={inner}
        role={label ? "img" : undefined}
        aria-label={label}
        aria-hidden={label ? undefined : true}
        className={cn(mascotVariants({ size }), className)}
        {...props}
      >
        <div className={cn("w-full", motion)}>
          <svg viewBox="-2 -3 20 27" shapeRendering="crispEdges" className="w-full overflow-visible drop-shadow-[0_10px_14px_oklch(0_0_0/18%)]">
            <rect x="2" y="23" width="12" height="1" fill="var(--foreground)" opacity="0.12" />
            <g
              className="transition-transform duration-700 ease-luxe"
              style={{ transformOrigin: "8px 16px", transform: mood === "curious" ? "rotate(-6deg)" : undefined }}
            >
              {CELLS.map((c) => <rect key={`${c.x}-${c.y}`} x={c.x} y={c.y} width="1.02" height="1.02" fill={c.f} />)}
              {/* eyes */}
              {mood === "sleepy" ? (
                <g fill="var(--pixel-eye)"><rect x="4" y="8.5" width="2" height="0.5" /><rect x="10" y="8.5" width="2" height="0.5" /></g>
              ) : smiling ? (
                <g fill="var(--pixel-eye)">
                  <rect x="4" y="8" width="0.5" height="0.5" /><rect x="4.5" y="7.6" width="1" height="0.5" /><rect x="5.5" y="8" width="0.5" height="0.5" />
                  <rect x="10" y="8" width="0.5" height="0.5" /><rect x="10.5" y="7.6" width="1" height="0.5" /><rect x="11.5" y="8" width="0.5" height="0.5" />
                </g>
              ) : (
                <g className={cn(!reduced && "animate-blink")} style={{ transformOrigin: "8px 8.5px" }}>
                  <rect x="4" y="8" width="2" height="1" fill="var(--pixel-shirt)" />
                  <rect x="10" y="8" width="2" height="1" fill="var(--pixel-shirt)" />
                  <g fill="var(--pixel-eye)" style={{ transform: `translate(${look.x * 0.5}px, ${look.y * 0.3}px)` }} className="transition-transform duration-200">
                    <rect x="4.5" y="8" width="1" height="1" /><rect x="10.5" y="8" width="1" height="1" />
                  </g>
                </g>
              )}
              {/* mouth */}
              {smiling ? <rect x="6" y="13" width="4" height="1" fill="var(--pixel-shirt)" /> : <rect x="7" y="13" width="2" height="0.6" fill="var(--pixel-skin-shade)" />}
            </g>
            {/* waving hand when excited */}
            {mood === "excited" ? (
              <g className={cn(!reduced && "animate-pulse")} fill="var(--pixel-skin)">
                <rect x="15" y="12" width="2" height="2" /><rect x="15" y="14" width="1" height="3" fill="var(--pixel-jacket)" />
              </g>
            ) : null}
            {mood === "sleepy" ? <text x="14" y="2" fontSize="3" fill="var(--muted-foreground)" fontFamily="var(--font-mono)">z</text> : null}
            {mood === "curious" ? <text x="14.5" y="2" fontSize="3.4" fill="var(--gold)" fontFamily="var(--font-mono)">?</text> : null}
          </svg>
        </div>
      </div>
    );
  },
);
Mascot.displayName = "Mascot";

export interface ScrollMascotProps extends Omit<MascotProps, "mood"> {
  /** Seconds without scrolling before Pixel Zahi falls asleep. */
  sleepAfter?: number;
  /** Optional speech bubble per scroll progress range, e.g. [[0, "Hi!"], [0.5, "Halfway there"]]. */
  messages?: Array<[number, string]>;
}

/**
 * Pixel Zahi pinned to the side of the page. As you scroll he travels down the
 * screen, gets excited when you scroll fast, talks at milestones and dozes off when idle.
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
        <div style={{ transform: reduced ? undefined : `translateX(${Math.sin(p * Math.PI * 4) * 6}px)` }} className="pointer-events-auto transition-transform duration-500">
          <Mascot mood={mood} size={size} label="Pixel Zahi, the portfolio character" />
        </div>
      </div>
    );
  },
);
ScrollMascot.displayName = "ScrollMascot";
