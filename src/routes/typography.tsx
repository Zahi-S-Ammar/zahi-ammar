import { createFileRoute } from "@tanstack/react-router";
import { Shell, Caption } from "@/showcase/shell";
import { SectionHeading, Card } from "@/index";

export const Route = createFileRoute("/typography")({
  head: () => ({ meta: [{ title: "Typography — Obsidian Luxe" }, { name: "description", content: "Instrument Serif, Geist and JetBrains Mono: the type scale of Zahi Ammar's portfolio system." }, { property: "og:title", content: "Typography — Obsidian Luxe" }, { property: "og:description", content: "Instrument Serif, Geist and JetBrains Mono: the type scale of Zahi Ammar's portfolio system." }] }),
  component: Typography,
});

const fonts = [
  ["Instrument Serif", "font-display", "Regular, Italic", "Display & headlines", "Designing calm, cinematic interfaces"],
  ["Geist", "font-sans", "300 – 700", "Body & interface", "Product design, research and handoff"],
  ["JetBrains Mono", "font-mono", "400, 500", "Eyebrows, labels, meta", "CASE STUDY · 2026"],
] as const;

const scale = [
  ["font-display text-display", "Design that feels alive"],
  ["font-display text-headline", "Selected work, 2022 — 2026"],
  ["font-display text-5xl", "Adapt+ — AI learning for everyone"],
  ["font-display text-3xl", "Information architecture"],
  ["text-xl font-medium", "Turning static textbooks into accessible journeys"],
  ["text-lg leading-relaxed text-muted-foreground", "I design end-to-end digital products, scalable design systems and AI-powered web apps — from discovery to zero-friction developer handoff."],
  ["text-base", "Body copy sits in Geist at a comfortable 16px with relaxed leading."],
  ["font-mono text-eyebrow uppercase tracking-[0.18em] text-gold", "02 — Experience"],
  ["text-sm text-muted-foreground", "Caption: Rendered in Blender, composited in Photoshop."],
] as const;

function Typography() {
  return (
    <Shell>
      <SectionHeading eyebrow="02 — Type" title={<>An editorial <em className="text-gold">serif</em>, a precise sans</>} description="Two families, one weight each where possible, plus a mono for labels." />
      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {fonts.map(([name, cls, weights, use, sample]) => (
          <Card key={name} padding="lg" className="flex flex-col gap-6">
            <span className={`${cls} text-7xl`}>Aa</span>
            <div className="flex flex-col gap-1"><span className="text-lg">{name}</span><Caption>{cls} · {weights}</Caption><span className="text-sm text-muted-foreground">{use}</span></div>
            <p className={`${cls} text-lg`}>{sample}</p>
          </Card>
        ))}
      </div>
      <div className="mt-20 flex flex-col divide-y divide-border">
        {scale.map(([cls, text]) => (
          <div key={cls} className="flex flex-col gap-2 py-8"><Caption>{cls}</Caption><p className={cls}>{text}</p></div>
        ))}
        <div className="flex flex-col gap-4 py-8">
          <Caption>link · blockquote · code</Caption>
          <a href="#top" className="w-fit underline decoration-gold underline-offset-8 hover:text-gold">Read the Adapt+ case study</a>
          <blockquote className="border-l-2 border-gold pl-6 font-display text-3xl italic">“Accessibility isn't a feature — it's the foundation.”</blockquote>
          <code className="w-fit rounded-md bg-muted px-2 py-1 font-mono text-sm">{"<Button variant=\"gold\" />"}</code>
        </div>
      </div>
    </Shell>
  );
}
