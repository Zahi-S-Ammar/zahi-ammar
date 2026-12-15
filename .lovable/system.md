# Ivory Luxe — Zahi Ammar Portfolio Design System

Dark, cinematic, expensive. Built for an immersive 3D UI/UX portfolio: lots of black space, an editorial serif, champagne-gold accents, and motion that responds to the visitor.

## Philosophy
- **Restraint reads as luxury.** Three hues: ivory, obsidian ink, champagne gold. Gold is a spotlight — one gold action per view.
- **Everything reacts.** Hover, scroll and cursor all produce feedback (tilt, magnetic pull, reveals, Pixel Zahi, the 8-bit character).
- **Motion is slow and smooth.** Use `ease-luxe` and 500–1000ms durations. No snappy linear transitions.
- **Accessibility is non-negotiable (WCAG 2.2 AA).** Every motion component respects `prefers-reduced-motion`.

## Setup
- Import the theme once: `import "@/design-system/obsidian-luxe/styles.css"` (or merge it into the app's entry CSS).
- The theme loads Gambarino (display) and variable Switzer (body) directly from Fontshare using CSS @font-face; JetBrains Mono labels remain bundled through @fontsource. Do not redistribute Fontshare font binaries with the library. Each consumer must be independently bound by Fontshare's licence; self-hosting requires obtaining their own files from Fontshare. Gambarino has one regular style; italic accents use browser-synthesized oblique, not a separate italic font.
- Light ivory is the default. Add the `dark` class to `<html>` for the obsidian theme.
- `SpatialShowcase` renders interactive 3D (three.js, React Three Fiber, drei). It lazy-loads in the browser; install `three @react-three/fiber @react-three/drei` in the consumer.

## Hard rules
- Use tokens only: `bg-background`, `bg-surface`, `bg-elevated`, `text-muted-foreground`, `bg-gold`, `shadow-lift`… never raw hex/oklch.
- Headlines use Gambarino through `font-display` (`text-display`, `text-headline`). Body uses Switzer through `font-sans`. Eyebrows/labels use `font-mono text-eyebrow uppercase tracking-[0.18em]`.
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

## Craft rules (Impeccable · Unslop · Hairline)
- 1px hairline borders (`border-border`) and soft shadows; never heavy drop shadows or glowing neon.
- No generic AI tropes: no purple gradients, floating blobs, filler icons or stock "dashboard" mockups — show Zahi's real work.
- Editorial hierarchy: one display headline per view, generous negative space, 8pt rhythm.
- Use `SpatialShowcase` for 3D case-study stages (one per section); drag-to-rotate, still under reduced motion.
- `Mascot` / `ScrollMascot` are Pixel Zahi — keep the sprite palette (`--pixel-*`) for the character only, never for UI.
