# Obsidian Luxe — Zahi Ammar Portfolio Design System

Dark, cinematic, expensive. Built for an immersive 3D UI/UX portfolio: lots of black space, an editorial serif, champagne-gold accents, and motion that responds to the visitor.

## Philosophy
- **Restraint reads as luxury.** Three hues: obsidian, ivory, gold. Gold is a spotlight — one gold action per view.
- **Everything reacts.** Hover, scroll and cursor all produce feedback (tilt, magnetic pull, reveals, Orbi the mascot).
- **Motion is slow and smooth.** Use `ease-luxe` and 500–1000ms durations. No snappy linear transitions.
- **Accessibility is non-negotiable (WCAG 2.2 AA).** Every motion component respects `prefers-reduced-motion`.

## Setup
- Import the theme once: `import "@/design-system/obsidian-luxe/styles.css"` (or merge it into the app's entry CSS).
- Fonts (Geist, Instrument Serif, JetBrains Mono) are bundled via @fontsource imports inside styles.css — no extra links needed.
- Dark is the default. Add the `light` class to `<html>` for the ivory theme.

## Hard rules
- Use tokens only: `bg-background`, `bg-surface`, `bg-elevated`, `text-muted-foreground`, `bg-gold`, `shadow-lift`… never raw hex/oklch.
- Headlines use `font-display` (`text-display`, `text-headline`). Body uses Geist. Eyebrows/labels use `font-mono text-eyebrow uppercase tracking-[0.18em]`.
- Buttons are pill-shaped `Button`; never style a `<div>` as a button.
- Wrap section content in `Reveal`; big headings use `SplitText`; primary CTAs go inside `Magnetic`; work tiles use `ProjectCard`.
- Use `ScrollMascot` once per page at most; `Mascot` for inline appearances.
- No inline styles except dynamic transforms in motion components.
- No Lorem ipsum — use real copy from Zahi's work (Adapt+, Aetherborn, 82-0, yallastudy.sa).

## Example
```tsx
<section className="py-32">
  <Reveal><SectionHeading eyebrow="01 — Work" title="Selected projects" /></Reveal>
  <div className="mt-16 grid gap-6 md:grid-cols-2">
    <ProjectCard title="Adapt+" category="AI EdTech SaaS" year="2026" tags={["WCAG 2.2"]} media={<img src={cover} alt="" />} />
  </div>
  <Magnetic><Button variant="gold" size="lg">Start a project</Button></Magnetic>
</section>
```

See `design-tokens.md` and `components.md` for the full token and component lists.
