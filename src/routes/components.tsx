import * as React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Mail, Search } from "lucide-react";
import { Shell, Caption } from "@/showcase/shell";
import {
  Avatar, Badge, Button, Card, CardDescription, CardTitle, Input, Label, Magnetic, Marquee, Mascot,
  ProjectCard, Reveal, SectionHeading, SplitText, Stat, Textarea, TiltCard, type MascotMood,
  SpatialShowcase,
} from "@/index";
import portrait from "@/assets/photography/zahi-portrait.jpg";

export const Route = createFileRoute("/components")({
  head: () => ({
    meta: [
      { title: "Components — Ivory Luxe" },
      { name: "description", content: "Every interactive component of Zahi Ammar's portfolio design system, with variants, states and code." },
      { property: "og:title", content: "Components — Ivory Luxe" },
      { property: "og:description", content: "Every interactive component of Zahi Ammar's portfolio design system, with variants, states and code." },
    ],
  }),
  component: Components,
});

const Media = ({ hue }: { hue: string }) => (
  <div className="grid size-full place-items-center" style={{ background: `radial-gradient(circle at 30% 30%, ${hue}, var(--background) 70%)` }}>
    <div className="size-24 rotate-12 rounded-3xl border border-border bg-elevated/80 shadow-lift backdrop-blur" />
  </div>
);

function Spec({ id, name, children, code }: { id: string; name: string; children: React.ReactNode; code: string }) {
  return (
    <section id={id} className="scroll-mt-24 border-b border-border py-14">
      <div className="mb-8 flex items-baseline justify-between gap-4"><h2 className="font-display text-4xl">{name}</h2><Caption>{`import { ${name} } from "@/design-system/obsidian-luxe"`}</Caption></div>
      <div className="flex flex-col gap-8">{children}</div>
      <details className="mt-8 rounded-xl border border-border bg-surface">
        <summary className="cursor-pointer px-4 py-3 font-mono text-xs text-muted-foreground outline-none focus-visible:text-gold">Show code</summary>
        <pre className="overflow-x-auto px-4 pb-4 font-mono text-xs text-foreground"><code>{code}</code></pre>
      </details>
    </section>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="flex flex-col gap-3"><Caption>{label}</Caption><div className="flex flex-wrap items-center gap-4">{children}</div></div>;
}

const items = ["Button", "Badge", "Card", "Field", "SectionHeading", "Reveal", "SplitText", "Magnetic", "TiltCard", "ProjectCard", "Marquee", "Stat", "Avatar", "Mascot", "ScrollMascot", "SpatialShowcase", "ScrollProgress", "Composition"];

function Components() {
  const [q, setQ] = React.useState("");
  const [mood, setMood] = React.useState<MascotMood>("idle");
  const [replay, setReplay] = React.useState(0);
  const list = items.filter((i) => i.toLowerCase().includes(q.toLowerCase()));
  return (
    <Shell>
      <SectionHeading eyebrow="03 — Components" title="Built to be touched" description="Every component the system exports, live — hover, focus with Tab, and scroll to see the motion." />
      <div className="mt-12 grid gap-12 lg:grid-cols-[220px_1fr]">
        <aside className="lg:sticky lg:top-24 lg:h-fit">
          <div className="relative mb-4">
            <Search className="absolute left-0 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <Input aria-label="Search components" placeholder="Search…" value={q} onChange={(e) => setQ(e.target.value)} className="pl-6" />
          </div>
          <nav aria-label="Components" className="flex flex-col">
            {list.map((i) => <a key={i} href={`#${i}`} className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring">{i}</a>)}
            {!list.length ? <span className="px-3 py-2 text-sm text-muted-foreground">No matches</span> : null}
          </nav>
        </aside>
        <div className="min-w-0">
          <Spec id="Button" name="Button" code={`<Button variant="gold" size="lg">Hire me</Button>\n<Button variant="outline" loading>Sending</Button>`}>
            <Row label="variant">{(["primary", "gold", "outline", "ghost", "link", "destructive"] as const).map((v) => <Button key={v} variant={v}>{v === "destructive" ? "Delete draft" : v === "gold" ? "Hire me" : v === "link" ? "View case study" : "Start a project"}</Button>)}</Row>
            <Row label="size">{(["sm", "md", "lg"] as const).map((s) => <Button key={s} size={s} variant="outline">Download CV</Button>)}<Button size="icon" variant="outline" aria-label="Email Zahi"><Mail /></Button></Row>
            <Row label="state: loading · disabled"><Button variant="gold" loading>Sending</Button><Button disabled>Unavailable</Button></Row>
          </Spec>
          <Spec id="Badge" name="Badge" code={`<Badge variant="gold" dot>Available for work</Badge>`}>
            <Row label="variant"><Badge>Figma</Badge><Badge variant="gold">Featured</Badge><Badge variant="solid">2026</Badge><Badge variant="success" dot>Available for work</Badge></Row>
          </Spec>
          <Spec id="Card" name="Card" code={`<Card variant="interactive" padding="lg">\n  <CardTitle>Design Systems</CardTitle>\n  <CardDescription>…</CardDescription>\n</Card>`}>
            <div className="grid gap-4 md:grid-cols-2">
              {(["surface", "glass", "outline", "interactive"] as const).map((v) => (
                <Card key={v} variant={v} padding="lg"><Caption>variant="{v}"</Caption><CardTitle className="mt-3">Design Systems</CardTitle><CardDescription className="mt-2">Scalable token-driven libraries with multi-state variants and RTL support.</CardDescription></Card>
              ))}
            </div>
          </Spec>
          <Spec id="Field" name="Input" code={`<Label htmlFor="email">Email</Label>\n<Input id="email" type="email" />\n<Textarea />`}>
            <div className="grid gap-8 md:grid-cols-2">
              <div className="flex flex-col gap-1"><Label htmlFor="f1">Your name</Label><Input id="f1" placeholder="Layla Haddad" /></div>
              <div className="flex flex-col gap-1"><Label htmlFor="f2">Email — error</Label><Input id="f2" aria-invalid defaultValue="layla@" /><span className="text-xs text-destructive">Enter a full email address.</span></div>
              <div className="flex flex-col gap-1"><Label htmlFor="f3">Disabled</Label><Input id="f3" disabled placeholder="Budget locked" /></div>
              <div className="flex flex-col gap-1"><Label htmlFor="f4">Project details</Label><Textarea id="f4" placeholder="Tell me about the product…" /></div>
            </div>
          </Spec>
          <Spec id="SectionHeading" name="SectionHeading" code={`<SectionHeading eyebrow="01 — Work" title="Selected projects" description="…" />`}>
            <SectionHeading eyebrow="01 — Work" title="Selected projects" description="Case studies across AI SaaS, education and games." />
            <SectionHeading align="center" eyebrow="04 — Contact" title="Let's build something" />
          </Spec>
          <Spec id="Reveal" name="Reveal" code={`<Reveal from="up" delay={120}>…</Reveal>`}>
            <Button variant="outline" size="sm" className="w-fit" onClick={() => setReplay((r) => r + 1)}>Replay</Button>
            <div key={replay} className="grid gap-4 sm:grid-cols-3">
              {(["up", "fade", "scale"] as const).map((f, i) => <Reveal key={f} from={f} delay={i * 150}><Card><Caption>from="{f}"</Caption><p className="mt-2 font-display text-2xl">Discovery → Handoff</p></Card></Reveal>)}
            </div>
          </Spec>
          <Spec id="SplitText" name="SplitText" code={`<h2 className="font-display text-headline"><SplitText text="Design that feels alive" /></h2>`}>
            <h3 key={replay} className="font-display text-headline"><SplitText text="Design that feels alive" /></h3>
          </Spec>
          <Spec id="Magnetic" name="Magnetic" code={`<Magnetic strength={0.4}><Button>Say hello</Button></Magnetic>`}>
            <Row label="hover near the buttons"><Magnetic><Button variant="gold" size="lg">Say hello</Button></Magnetic><Magnetic strength={0.6}><Button variant="outline" size="icon" aria-label="Email"><Mail /></Button></Magnetic></Row>
          </Spec>
          <Spec id="TiltCard" name="TiltCard" code={`<TiltCard max={10}>…</TiltCard>`}>
            <div className="max-w-sm"><TiltCard max={12} className="p-10"><p className="font-display text-4xl">3D Spatial</p><p className="mt-2 text-sm text-muted-foreground">Blender renders, shaders and game assets.</p></TiltCard></div>
          </Spec>
          <Spec id="ProjectCard" name="ProjectCard" code={`<ProjectCard title="Adapt+" category="AI EdTech" year="2026" tags={["SaaS"]} media={<img … />} href="/work/adapt" />`}>
            <div className="grid gap-6 md:grid-cols-2">
              <ProjectCard title="Adapt+" category="AI EdTech SaaS" year="2026" tags={["Product", "WCAG 2.2"]} media={<Media hue="var(--gold-soft)" />} href="#ProjectCard" />
              <ProjectCard title="Aetherborn HUD" category="Game UI · 3D" year="2026" tags={["Blender", "HUD"]} media={<Media hue="oklch(0.72 0.05 155 / 25%)" />} href="#ProjectCard" />
            </div>
          </Spec>
          <Spec id="Marquee" name="Marquee" code={`<Marquee items={["Design Systems", "3D", "AI"]} />`}>
            <Marquee items={["Silicabook", "NextPlay", "GameDev Campus", "yallastudy.sa", "IncuGameCon"]} />
          </Spec>
          <Spec id="Stat" name="Stat" code={`<Stat value={4} suffix="+" label="Years" />`}>
            <div className="grid gap-8 sm:grid-cols-3"><Stat value={4} suffix="+" label="Years of practice" /><Stat value={82} suffix="" label="82-0 mobile platform" /><Stat value={100} suffix="%" label="WCAG-minded" /></div>
          </Spec>
          <Spec id="Avatar" name="Avatar" code={`<Avatar src={portrait} alt="Zahi Ammar" size="lg" ring />`}>
            <Row label="size · shape · ring">{(["sm", "md", "lg"] as const).map((s) => <Avatar key={s} src={portrait} alt="Zahi Ammar" size={s} />)}<Avatar src={portrait} alt="Zahi Ammar" size="lg" ring /><Avatar src={portrait} alt="Zahi Ammar" size="lg" shape="rounded" /></Row>
          </Spec>
          <Spec id="Mascot" name="Mascot" code={`<Mascot mood="happy" size="lg" label="Pixel Zahi" />`}>
            <Row label="mood — move your cursor, Pixel Zahi watches">
              {(["idle", "happy", "curious", "excited", "sleepy"] as const).map((m) => (
                <button key={m} onClick={() => setMood(m)} className="flex flex-col items-center gap-2 rounded-2xl p-3 outline-none hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-secondary" aria-pressed={mood === m}>
                  <Mascot mood={m} size="md" /><Caption>{m}</Caption>
                </button>
              ))}
            </Row>
            <Row label="size"><Mascot size="sm" mood={mood} /><Mascot size="md" mood={mood} /><Mascot size="lg" mood={mood} /></Row>
          </Spec>
          <Spec id="ScrollMascot" name="ScrollMascot" code={`<ScrollMascot messages={[[0, "Hi!"], [0.5, "Halfway"]]} sleepAfter={6} />`}>
            <p className="text-muted-foreground">Look right → Pixel Zahi rides along as you scroll, gets excited when you scroll fast, talks at milestones and falls asleep after 6 seconds of stillness.</p>
          </Spec>
          <Spec id="SpatialShowcase" name="SpatialShowcase" code={`<SpatialShowcase scene="watch" size="lg" label="3D gold watch" />`}>
            <Row label="scene — drag to rotate"><div className="grid w-full gap-6 md:grid-cols-2"><SpatialShowcase scene="watch" size="md" label="3D gold watch showing the real time" /><SpatialShowcase scene="artifact" size="md" surface="elevated" label="Floating gold sculpture" /></div></Row>
          </Spec>
          <Spec id="ScrollProgress" name="ScrollProgress" code={`<ScrollProgress />`}>
            <p className="text-muted-foreground">The gold hairline at the very top of the window fills as you scroll.</p>
          </Spec>
          <Spec id="Composition" name="Composition" code={`// Contact section built from Card, SectionHeading, Field, Button, Avatar`}>
            <Card variant="glass" padding="lg" className="grid gap-10 md:grid-cols-[1fr_1.2fr]">
              <div className="flex flex-col gap-6">
                <div className="flex items-center gap-4"><Avatar src={portrait} alt="Zahi Ammar" ring /><div><p className="font-medium">Zahi Ammar</p><Badge variant="success" dot>Available for work</Badge></div></div>
                <h3 className="font-display text-5xl">Have a product in mind?</h3>
                <p className="text-muted-foreground">zahiammar56@gmail.com · Lebanon</p>
              </div>
              <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
                <div className="flex flex-col gap-1"><Label htmlFor="c1">Name</Label><Input id="c1" placeholder="Omar Khalil" /></div>
                <div className="flex flex-col gap-1"><Label htmlFor="c2">Email</Label><Input id="c2" type="email" placeholder="omar@studio.co" /></div>
                <div className="flex flex-col gap-1"><Label htmlFor="c3">Message</Label><Textarea id="c3" placeholder="We're building an AI tutoring app…" /></div>
                <Magnetic className="w-fit"><Button variant="gold" size="lg" type="submit">Send message</Button></Magnetic>
              </form>
            </Card>
          </Spec>
        </div>
      </div>
    </Shell>
  );
}
