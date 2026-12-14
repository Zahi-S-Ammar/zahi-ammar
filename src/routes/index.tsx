import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Shell } from "@/showcase/shell";
import { Avatar, Badge, Button, Magnetic, Marquee, Mascot, Reveal, SplitText, Stat } from "@/index";
import portrait from "@/assets/photography/zahi-portrait.jpg";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Obsidian Luxe — Zahi Ammar Design System" }, { name: "description", content: "The dark, cinematic design system behind Zahi Ammar's immersive 3D UI/UX portfolio." }, { property: "og:title", content: "Obsidian Luxe — Zahi Ammar Design System" }, { property: "og:description", content: "The dark, cinematic design system behind Zahi Ammar's immersive 3D UI/UX portfolio." }] }),
  component: Overview,
});

function Overview() {
  return (
    <Shell>
      <section className="grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div className="flex flex-col gap-8">
          <Badge variant="gold" dot className="w-fit">Design system · v1.0</Badge>
          <h1 className="font-display text-display">
            <SplitText text="Obsidian" /><br /><em className="text-gradient-gold">Luxe</em>
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
            A cinematic, dark-first system for the portfolio of Zahi Ammar — UI/UX & Product Designer crafting design systems, AI-native products and 3D spatial work.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Magnetic><Button variant="gold" size="lg" asChild><Link to="/components">Explore components <ArrowRight /></Link></Button></Magnetic>
            <Button variant="outline" size="lg" asChild><Link to="/colors">See the palette</Link></Button>
          </div>
        </div>
        <Reveal from="scale" className="relative">
          <Avatar src={portrait} alt="Portrait of Zahi Ammar" size="portrait" shape="rounded" className="shadow-lift" />
          <div className="absolute -bottom-8 -left-8"><Mascot size="lg" mood="happy" label="Orbi waving hello" /></div>
        </Reveal>
      </section>
      <div className="my-24"><Marquee items={["Design Systems", "AI-Native Products", "3D in Blender", "WCAG 2.2 AA", "RTL & LTR", "React + Tailwind"]} /></div>
      <section className="grid gap-10 sm:grid-cols-3">
        <Stat value={4} suffix="+" label="Years designing products" />
        <Stat value={5} suffix="+" label="Shipped web apps" />
        <Stat value={15} suffix="" label="Components in this system" />
      </section>
    </Shell>
  );
}
