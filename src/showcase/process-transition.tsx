import { useLanguage } from "./language";
import * as React from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ArrowDown } from "lucide-react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import imagine from "@/assets/illustrations/vision-imagine.jpg.asset.json";
import explore from "@/assets/illustrations/vision-explore.jpg.asset.json";
import refine from "@/assets/illustrations/vision-refine.jpg.asset.json";
import create from "@/assets/illustrations/vision-create.jpg.asset.json";

const visionImages = [
  { asset: imagine, name: "01 / Imagine", description: "A sunlit architectural doorway opening onto blue sky and an olive tree" },
  { asset: explore, name: "02 / Explore", description: "Pencil-drawn design explorations in an open sketchbook" },
  { asset: refine, name: "03 / Refine", description: "Folded white paper studies exploring shape and structure" },
  { asset: create, name: "04 / Create", description: "Ribbed glass, brushed metal and sage fabric in a tactile material study" },
];

interface ProcessImageProps {
  progress: MotionValue<number>;
  image: string;
  name: string;
  description: string;
  index: number;
  reduced: boolean;
}

function ProcessImage({ progress, image, name, description, index, reduced }: ProcessImageProps) {
  const { t: translate } = useLanguage();
  const direction = index % 2 === 0 ? -1 : 1; // resting tilt only; every image travels the same way
  const start = index * 0.055;
  const x = useTransform(progress, [start, start + 0.32, 0.85, 1], [180, 0, 0, -24]);
  const rotate = useTransform(progress, [start, start + 0.32, 1], [direction * 16, direction * 6, direction * 3]);
  const opacity = useTransform(progress, [start, start + 0.15], [0, 1]);
  return <motion.figure className={`process-banner-image process-banner-image-${index}`} style={reduced ? undefined : { x, rotate, opacity }}>
    <img src={image} alt={translate(description)} loading="lazy" />
    <figcaption>{translate(name)}</figcaption>
  </motion.figure>;
}

export type ProcessTransitionProps = React.HTMLAttributes<HTMLElement>;

/** Preview-only, scroll-pinned introduction to the portfolio's design process. */
export const ProcessTransition = React.forwardRef<HTMLElement, ProcessTransitionProps>(
  ({ className, ...props }, forwardedRef) => {
    const { t: translate } = useLanguage();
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
        <span className="folio-label process-banner-eyebrow">{translate("FROM VISION / TO CREATION")}</span>
        <div className="process-banner-images">
          {visionImages.map((item, index) => <ProcessImage key={item.name} image={item.asset.url} name={item.name} description={item.description} index={index} progress={scrollYProgress} reduced={reduced} />)}
        </div>
        <motion.div className="process-banner-copy" style={reduced ? undefined : { y: titleY }}>
          <h2 id="process-banner-title">{translate("Before the pixels.")}<br /><em>{translate("There’s a process.")}</em></h2>
          <p>{translate("Imagine. Explore. Refine. Create.")}</p>
        </motion.div>
        <a href="#design-process" className="process-banner-next"><span>{translate("THE WAY I WORK")}</span><ArrowDown size={20} aria-hidden="true" /></a>
      </div>
    </section>;
  },
);
ProcessTransition.displayName = "ProcessTransition";