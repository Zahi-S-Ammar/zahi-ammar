import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/showcase/shell";
import { Badge, Magnetic, Button, ProjectCard, Reveal, SectionHeading, SpatialShowcase, SplitText, Stat } from "@/index";
import workspaces from "@/assets/work/elegance_workspaces.png.asset.json";
import dashboard from "@/assets/work/elegance_dashboard.png.asset.json";
import partners from "@/assets/work/elegance_partners.png.asset.json";
import dashboardDark from "@/assets/work/elegance_dashboard_dark.png.asset.json";

const title = "Work — Zahi Ammar Portfolio System";
const description = "Selected work by Zahi Ammar: Elegance Moments watch manager, 82-0, Gamedev Campus, yallastudy.sa, nolo.sa, mqdar.sa and Adapt+, with interactive 3D showcases.";

export const Route = createFileRoute("/work")({
  head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Work,
});

function Shot({ src, alt }: { src: string; alt: string }) {
  return <img src={src} alt={alt} loading="lazy" className="size-full object-cover object-left-top" />;
}

function Cover({ label, tone }: { label: string; tone: string }) {
  return (
    <div className={`grid size-full place-items-center ${tone}`}>
      <span className="font-display text-5xl text-foreground/80">{label}</span>
    </div>
  );
}

const projects = [
  { title: "82-0", category: "Mobile game · Amazon Appstore", year: "2025", tags: ["1v1 ladder", "UI kit", "Dark HUD"], media: <Cover label="82-0" tone="bg-[radial-gradient(circle_at_30%_20%,var(--gold-soft),transparent_60%)] bg-elevated" /> },
  { title: "Gamedev Campus", category: "EdTech platform", year: "2025", tags: ["Student portal", "Achievements"], media: <Cover label="Campus" tone="bg-surface" /> },
  { title: "yallastudy.sa", category: "Bilingual education", year: "2025", tags: ["RTL & LTR", "Gamified"], href: "https://yallastudy.sa", media: <Cover label="yallastudy" tone="bg-accent" /> },
  { title: "nolo.sa", category: "RTL storefront", year: "2025", tags: ["E-commerce", "Arabic-first"], href: "https://nolo.sa", media: <Cover label="nolo" tone="bg-secondary" /> },
  { title: "mqdar.sa", category: "Business analytics", year: "2025", tags: ["Dashboards", "Bilingual"], href: "https://mqdar.sa", media: <Cover label="mqdar" tone="bg-surface" /> },
  { title: "Adapt+", category: "AI EdTech SaaS", year: "2026", tags: ["WCAG 2.2 AA", "AI-native"], media: <Cover label="Adapt+" tone="bg-accent" /> },
];

function Work() {
  return (
    <Shell>
      <Reveal><SectionHeading eyebrow="05 — Work" title="Selected projects" description="Real products, real constraints. Every card tilts toward your cursor; every 3D stage can be dragged." /></Reveal>

      {/* Featured case: Elegance Moments */}
      <section className="mt-16 grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
        <Reveal className="flex flex-col gap-6">
          <Badge variant="gold" dot className="w-fit">Featured case · Desktop SaaS</Badge>
          <h2 className="font-display text-headline"><SplitText text="Elegance Moments" /></h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            A watch business manager for luxury resellers: separate workspaces per store or batch, a live inventory of every reference, and partner profit splits calculated per watch — offline-first, with sync.
          </p>
          <div className="grid grid-cols-3 gap-6 border-y border-border py-6">
            <Stat value={4} label="Core modules" />
            <Stat value={10} label="Workspace colors" />
            <Stat value={2} label="Themes" />
          </div>
          <Magnetic><Button variant="gold" size="lg" className="w-fit">Read the case study</Button></Magnetic>
        </Reveal>
        <Reveal from="scale">
          <SpatialShowcase scene="watch" size="xl" label="A rotating 3D gold watch showing the real time, for the Elegance Moments case study">
            <span className="font-mono text-eyebrow uppercase tracking-[0.18em] text-muted-foreground">Live 3D · real time on the dial</span>
          </SpatialShowcase>
        </Reveal>
      </section>

      <section className="mt-16 grid gap-6 md:grid-cols-2">
        {[
          { src: dashboard.url, alt: "Elegance Moments dashboard with revenue, net profit, stock value and units sold", cap: "Dashboard — four KPIs and profit owed per partner" },
          { src: partners.url, alt: "Elegance Moments partners screen with per-partner totals table", cap: "Partners — equity, revenue and per-watch profit" },
          { src: workspaces.url, alt: "Elegance Moments workspace picker with color choices", cap: "Workspaces — one per store or batch" },
          { src: dashboardDark.url, alt: "Elegance Moments dashboard in dark appearance", cap: "Dark appearance — same system, night mode" },
        ].map((s, i) => (
          <Reveal key={s.cap} delay={i * 0.08}>
            <figure className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
              <div className="aspect-[16/10] overflow-hidden bg-elevated"><Shot src={s.src} alt={s.alt} /></div>
              <figcaption className="px-5 py-4 font-mono text-[0.7rem] text-muted-foreground">{s.cap}</figcaption>
            </figure>
          </Reveal>
        ))}
      </section>

      <section className="mt-32">
        <Reveal><SectionHeading eyebrow="More work" title="Products & platforms" /></Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => <Reveal key={p.title} delay={i * 0.06}><ProjectCard {...p} /></Reveal>)}
        </div>
      </section>

      <section className="mt-32 grid items-center gap-10 lg:grid-cols-2">
        <Reveal from="scale"><SpatialShowcase scene="artifact" label="A floating gold sculpture representing Aetherborn 3D spatial work" /></Reveal>
        <Reveal className="flex flex-col gap-5">
          <Badge className="w-fit">3D & spatial</Badge>
          <h2 className="font-display text-headline">Aetherborn & Gravewrought</h2>
          <p className="text-lg leading-relaxed text-muted-foreground">Game HUDs, spatial UI and hand-sculpted characters in Blender — the Lich, the Night Elf bone dagger, Gravewrought's armor. Exported models drop straight into this stage.</p>
        </Reveal>
      </section>
    </Shell>
  );
}
