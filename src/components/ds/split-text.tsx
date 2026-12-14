import * as React from "react";
import { cn } from "@/lib/utils";

export interface SplitTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** The text to reveal word by word. */
  text: string;
  /** Delay between words in ms. */
  stagger?: number;
}

/** Headline text that rises in word by word when it enters the viewport. */
export const SplitText = React.forwardRef<HTMLSpanElement, SplitTextProps>(
  ({ text, stagger = 60, className, ...props }, ref) => {
    const inner = React.useRef<HTMLSpanElement>(null);
    React.useImperativeHandle(ref, () => inner.current as HTMLSpanElement);
    const [shown, setShown] = React.useState(false);
    React.useEffect(() => {
      const el = inner.current;
      if (!el) return;
      const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { setShown(true); io.disconnect(); } }, { threshold: 0.3 });
      io.observe(el);
      return () => io.disconnect();
    }, []);
    return (
      <span ref={inner} aria-label={text} className={cn("inline", className)} {...props}>
        {text.split(" ").map((w, i) => (
          <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom">
            <span
              className={cn("inline-block transition-transform duration-1000 ease-luxe", shown ? "translate-y-0" : "translate-y-full")}
              style={{ transitionDelay: `${i * stagger}ms` }}
            >
              {w}&nbsp;
            </span>
          </span>
        ))}
      </span>
    );
  },
);
SplitText.displayName = "SplitText";
