import * as React from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ArrowDown } from "lucide-react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import elegance from "@/assets/work/elegance_dashboard.png.asset.json";
import study from "@/assets/work/yallastudy_homepage.png.asset.json";
import nolo from "@/assets/work/nolo_storefront.jpg.asset.json";
import mqdar from "@/assets/work/mqdar_storefront.jpg.asset.json";

interface ProcessImageProps {
  progress: MotionValue<number>;
  image: string;
  name: string;
  index: number;
  reduced: boolean;
}

function ProcessImage({ progress, image, name, index, reduced }: ProcessImageProps) {
  const direction = index % 2 === 0 ? -1 : 1;
  const start = index * 0.055;
  const x = useTransform(progress, [start, start + 0.32, 0.85, 1], [direction * 180, 0, 0, direction * 24]);
  const y = useTransform(progress, [start, start + 0.32, 1], [90, 0, -24]);
  const rotate = useTransform(progress, [start, start + 0.32, 1], [direction * 16, direction * 6, direction * 3]);
  const opacity = useTransform(progress, [start, start + 0.15], [0, 1]);
  return <motion.figure className={`process-banner-image process-banner-image-${index}`} style={reduced ? undefined : { x, y, rotate, opacity }}>
    <img src={image} alt={`${name} interface designed by Zahi Ammar`} loading="lazy" />
    <figcaption>{name}</figcaption>
  </motion.figure>;
}

export type ProcessTransitionProps = React.HTMLAttributes<HTMLElement>;

/** Preview-only, scroll-pinned introduction to the portfolio's design process. */
export const ProcessTransition = React.forwardRef<HTMLElement, ProcessTransitionProps>(
  ({ className, ...props }, forwardedRef) => {
    const target = React.useRef<HTMLElement>(null);
    const reduced = useReducedMotion();
    const { scrollYProgress } = useScroll({ target, offset: ["start start", "end end"] });
    const titleY = useTransform(scrollYProgress, [0, 0.5], [36, 0]);
    return <section {...props} className={["process-transition", className].filter(Boolean).join(" ")} data-still={reduced || undefined} aria-labelledby="process-banner-title" ref={node => {
      target.current = node;
      if (typeof forwardedRef === "function") forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    }}>
      <div className="process-banner">
        <span className="folio-label process-banner-eyebrow">FROM THE WORK / TO THE PROCESS</span>
        <div className="process-banner-images">
          {[{ asset: elegance, name: "Elegance Moments" }, { asset: study, name: "yallastudy.sa" }, { asset: nolo, name: "nolo.sa" }, { asset: mqdar, name: "mqdar.sa" }].map((item, index) => <ProcessImage key={item.name} image={item.asset.url} name={item.name} index={index} progress={scrollYProgress} reduced={reduced} />)}
        </div>
        <motion.div className="process-banner-copy" style={reduced ? undefined : { y: titleY }}>
          <h2 id="process-banner-title">Before the pixels.<br /><em>There’s a process.</em></h2>
          <p>Research. Intent. Iteration.</p>
        </motion.div>
        <a href="#design-process" className="process-banner-next"><span>THE WAY I WORK</span><ArrowDown size={20} aria-hidden="true" /></a>
      </div>
    </section>;
  },
);
ProcessTransition.displayName = "ProcessTransition";