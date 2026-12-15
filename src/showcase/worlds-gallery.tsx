import * as React from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import armor from "@/assets/work/gravewrought_bone_armor.jpg.asset.json";
import spade from "@/assets/work/gravewrought_spade.jpg.asset.json";
import lich from "@/assets/work/lich_body.jpg.asset.json";
import staff from "@/assets/work/lich_staff.jpg.asset.json";
import dagger from "@/assets/work/night_elf_bone_dagger.jpg.asset.json";

const renders = [
  { src: armor.url, name: "Bone armor", world: "Gravewrought", alt: "Gravewrought bone armor set with skull pauldrons, front view" },
  { src: lich.url, name: "Lich body", world: "Lich", alt: "Pale undead Lich character body with glowing green eyes, front view" },
  { src: spade.url, name: "Grave spade", world: "Gravewrought", alt: "Gravewrought spade weapon made of spine and bone, front view" },
  { src: staff.url, name: "Soul staff", world: "Lich", alt: "Lich staff with a glowing green orb held by dark claws" },
  { src: dagger.url, name: "Profaned dagger", world: "Night Elf", alt: "Night Elf profaned bone dagger with a wrapped grip, side view" },
];

export type WorldsGalleryProps = React.HTMLAttributes<HTMLDivElement>;

function RenderCard({ item, index, progress, still }: { item: (typeof renders)[number]; index: number; progress: MotionValue<number>; still: boolean }) {
  // Neighbours drift in opposite directions so the row breathes while it slides.
  const dir = index % 2 === 0 ? 1 : -1;
  const y = useTransform(progress, [0, 1], [70 * dir, -70 * dir]);
  const rotate = useTransform(progress, [0, 1], [5 * dir, -5 * dir]);
  const start = index * 0.07;
  const opacity = useTransform(progress, [start, start + 0.22], [0, 1]);
  return <motion.figure className="world-render" style={still ? undefined : { y, rotate, opacity }}>
    <img src={item.src} alt={item.alt} decoding="async" draggable={false} />
    <figcaption><span>{String(index + 1).padStart(2, "0")}</span>{item.name}<em>{item.world}</em></figcaption>
  </motion.figure>;
}

/** Scroll-driven strip of character and prop renders from the game worlds. */
export const WorldsGallery = React.forwardRef<HTMLDivElement, WorldsGalleryProps>(({ className, ...props }, ref) => {
  const target = React.useRef<HTMLDivElement>(null);
  React.useImperativeHandle(ref, () => target.current!, []);
  const reduced = useReducedMotion();
  const [narrow, setNarrow] = React.useState(false);
  React.useEffect(() => {
    const mq = window.matchMedia("(max-width: 700px)");
    const sync = () => setNarrow(mq.matches);
    sync(); mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  const { scrollYProgress } = useScroll({ target, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], narrow ? ["6%", "-56%"] : ["5%", "-5%"]);
  return <div ref={target} className={["worlds-gallery", className].filter(Boolean).join(" ")} data-still={reduced || undefined} {...props}>
    <motion.div className="worlds-track" style={reduced ? undefined : { x }}>
      {renders.map((item, i) => <RenderCard key={item.name} item={item} index={i} progress={scrollYProgress} still={reduced} />)}
    </motion.div>
  </div>;
});
WorldsGallery.displayName = "WorldsGallery";
