import { createFileRoute } from "@tanstack/react-router";
import { Shell, Caption } from "@/showcase/shell";
import { SectionHeading } from "@/index";

export const Route = createFileRoute("/colors")({
  head: () => ({ meta: [{ title: "Colors — Obsidian Luxe" }, { name: "description", content: "Semantic color tokens of the Obsidian Luxe portfolio design system, in dark and light." }, { property: "og:title", content: "Colors — Obsidian Luxe" }, { property: "og:description", content: "Semantic color tokens of the Obsidian Luxe portfolio design system, in dark and light." }] }),
  component: Colors,
});

const groups: Array<[string, Array<[string, string, string]>]> = [
  ["Surfaces", [["bg-background", "text-foreground", "Page canvas"], ["bg-surface", "text-foreground", "Sections & bands"], ["bg-elevated", "text-foreground", "Raised layers"], ["bg-card", "text-card-foreground", "Cards"], ["bg-muted", "text-muted-foreground", "Quiet fills"]]],
  ["Brand", [["bg-gold", "text-gold-foreground", "Signature accent — key actions"], ["bg-gold-soft", "text-gold", "Accent tint & glows"], ["bg-sage", "text-background", "Secondary accent"], ["bg-primary", "text-primary-foreground", "Primary action"], ["bg-secondary", "text-secondary-foreground", "Secondary action"]]],
  ["Feedback & lines", [["bg-success", "text-background", "Success"], ["bg-destructive", "text-destructive-foreground", "Errors & destructive"], ["bg-border", "text-foreground", "Hairline borders"], ["bg-input", "text-foreground", "Field lines"], ["bg-ring", "text-background", "Focus ring"]]],
];

function Colors() {
  return (
    <Shell>
      <SectionHeading eyebrow="01 — Color" title="Obsidian, ivory & champagne gold" description="Three hues do all the work. Always reach for the token — never a raw value. Toggle the theme to check both modes." />
      <div className="mt-16 flex flex-col gap-16">
        {groups.map(([name, items]) => (
          <section key={name} className="flex flex-col gap-6">
            <h2 className="font-mono text-eyebrow uppercase tracking-[0.18em] text-muted-foreground">{name}</h2>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
              {items.map(([bg, fg, role]) => (
                <div key={bg} className="flex flex-col gap-3">
                  <div className={`${bg} ${fg} flex aspect-square items-end rounded-2xl border border-border p-4 font-display text-3xl shadow-soft`}>Aa</div>
                  <div className="flex flex-col"><span className="text-sm">{role}</span><Caption>{bg} · {fg}</Caption></div>
                </div>
              ))}
            </div>
          </section>
        ))}
        <section className="flex flex-col gap-6">
          <h2 className="font-mono text-eyebrow uppercase tracking-[0.18em] text-muted-foreground">Shadows</h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {["shadow-soft", "shadow-lift", "shadow-glow"].map((s) => (
              <div key={s} className="flex flex-col gap-3"><div className={`${s} h-32 rounded-2xl bg-card`} /><Caption>{s}</Caption></div>
            ))}
          </div>
        </section>
      </div>
    </Shell>
  );
}
