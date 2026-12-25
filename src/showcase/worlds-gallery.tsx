import { useLanguage } from "./language";
import * as React from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import church from "@/assets/work/fantasy_church_angle.jpg.asset.json";
import armor from "@/assets/work/gravewrought_bone_armor.jpg.asset.json";
import cavern from "@/assets/work/crystal_cavern.jpg.asset.json";
import lich from "@/assets/work/lich_body.jpg.asset.json";
import graveyard from "@/assets/work/graveyard_stronghold.jpg.asset.json";
import spade from "@/assets/work/gravewrought_spade.jpg.asset.json";
import passage from "@/assets/work/rune_passage.jpg.asset.json";
import staff from "@/assets/work/lich_staff.jpg.asset.json";
import dagger from "@/assets/work/night_elf_bone_dagger.jpg.asset.json";

const renders = [
  { src: church.url, name: "Fantasy church", world: "Environment", kind: "scene", fit: "contain", alt: "Detailed fantasy church model with a tall steeple, stone arches and weathered slate roofs" },
  { src: armor.url, name: "Bone armor", world: "Gravewrought", kind: "study", fit: "contain", alt: "Gravewrought bone armor set with skull pauldrons, front view" },
  { src: cavern.url, name: "Crystal cavern", world: "Environment", kind: "scene", fit: "cover", alt: "Atmospheric crystal cavern scene with a glowing orange relic, blue crystals and a ruined wooden walkway" },
  { src: lich.url, name: "Lich body", world: "Lich", kind: "study", fit: "contain", alt: "Pale undead Lich character body with glowing green eyes, front view" },
  { src: graveyard.url, name: "Graveyard stronghold", world: "Gravewrought", kind: "scene", fit: "cover", alt: "Gravewrought graveyard with graves, bare trees, a weathered concrete stronghold and a circular stone ritual site" },
  { src: spade.url, name: "Grave spade", world: "Gravewrought", kind: "study", fit: "contain", alt: "Gravewrought spade weapon made of spine and bone, front view" },
  { src: passage.url, name: "Rune passage", world: "Environment", kind: "scene", fit: "cover", alt: "Fantasy rune passage leading through a stone chamber toward glowing crystals and an orange portal" },
  { src: staff.url, name: "Soul staff", world: "Lich", kind: "study", fit: "contain", alt: "Lich staff with a glowing green orb held by dark claws" },
  { src: dagger.url, name: "Profaned dagger", world: "Night Elf", kind: "study", fit: "contain", alt: "Night Elf profaned bone dagger with a wrapped grip, side view" },
];

export type WorldsGalleryProps = React.HTMLAttributes<HTMLDivElement>;
type RenderItem = (typeof renders)[number];

function RenderCard({ item, index, progress, still, clone }: { item: RenderItem; index: number; progress: MotionValue<number>; still: boolean; clone: boolean }) {
  const { t: translate } = useLanguage();
  // Every render rises the same way; only the distance varies, so the gallery still has depth.
  const lift = 40 + (index % 3) * 20;
  const y = useTransform(progress, [0, 1], [lift, -lift]);
  const start = index * 0.045;
  const opacity = useTransform(progress, [start, start + 0.22], [0, 1]);
  return <motion.figure className="world-render" data-kind={item.kind} data-fit={item.fit} data-clone={clone || undefined} aria-hidden={clone || undefined} style={still ? undefined : { y, opacity }}>
    <img src={item.src} alt={clone ? "" : translate(item.alt)} loading="lazy" decoding="async" draggable={false} />
    <figcaption><span>{String(index + 1).padStart(2, "0")}</span>{translate(item.name)}<em>{translate(item.world)}</em></figcaption>
  </motion.figure>;
}

/** Scroll-revealed game art on desktop, a pausable infinite gallery on mobile. */
export const WorldsGallery = React.forwardRef<HTMLDivElement, WorldsGalleryProps>(({ className, ...props }, ref) => {
    const { t: translate } = useLanguage();
  const target = React.useRef<HTMLDivElement>(null);
  React.useImperativeHandle(ref, () => target.current!, []);
  const reduced = useReducedMotion();
  const [narrow, setNarrow] = React.useState(false);
  const [active, setActive] = React.useState(false);
  const [paused, setPaused] = React.useState(false);
  React.useEffect(() => {
    const mq = window.matchMedia("(max-width: 700px)");
    const sync = () => setNarrow(mq.matches);
    sync(); mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  React.useEffect(() => {
    const element = target.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setActive(entry?.isIntersecting ?? false), { rootMargin: "150px 0px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const { scrollYProgress } = useScroll({ target, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["2%", "-2%"]);
  return <div ref={target} className={["worlds-gallery", className].filter(Boolean).join(" ")} data-still={reduced || undefined} data-active={active || undefined} data-paused={paused || undefined} role="region" aria-label={translate("Game characters, props and fantasy environments")} onPointerEnter={(event) => { if (event.pointerType === "mouse") setPaused(true); }} onPointerLeave={() => setPaused(false)} onPointerDown={() => setPaused(true)} onPointerUp={() => setPaused(false)} onPointerCancel={() => setPaused(false)} {...props}>
    <motion.div className="worlds-track" style={reduced || narrow ? undefined : { x }}>
      {renders.map((item, i) => <RenderCard key={item.name} item={item} index={i} progress={scrollYProgress} still={reduced || narrow} clone={false} />)}
      {renders.map((item, i) => <RenderCard key={`${item.name}-clone`} item={item} index={i} progress={scrollYProgress} still clone />)}
    </motion.div>
  </div>;
});
WorldsGallery.displayName = "WorldsGallery";
