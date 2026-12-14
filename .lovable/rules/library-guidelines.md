# The Reading Room — Guidelines

## Components

The design system exports these components — import them from `@ws-fqqterqxhsqowfgykb6s/d9e285b1-6635-45ad-909b-9765b131dddb` and compose them before building anything from scratch:

`Avatar`, `Badge`, `Button`, `CardDescription`, `CardTitle`, `Card`, `Input`, `Label`, `Magnetic`, `Marquee`, `Mascot`, `ProjectCard`, `Reveal`, `ScrollMascot`, `ScrollProgress`, `SectionHeading`, `SplitText`, `Stat`, `Textarea`, `TiltCard`

Per-component details (import stanzas, props, variants, examples) live in `.lovable/rules/libraries/{slug}/components.md` — on disk, not auto-loaded. Read that file or the component source when the name alone isn't enough.

## Theme Files

The design system's theme is delivered through the following files. The author's original source files carry the full wiring the design system needs — variable declarations, framework-specific directives, provider objects, etc. — and are the canonical import target.

- `@ws-fqqterqxhsqowfgykb6s/d9e285b1-6635-45ad-909b-9765b131dddb/styles.css` (source — preferred import)
- `@ws-fqqterqxhsqowfgykb6s/d9e285b1-6635-45ad-909b-9765b131dddb/dist/tokens.css` (auto-generated flat list of CSS custom properties — a raw-values fallback only; does NOT carry framework-specific wiring that the source files above provide)

