# Scratch design-system library (TanStack Start)

This starter gives a **new library authored without source files**
React/TanStack, Tailwind v4 and shadcn setup. Libraries based on uploaded code
or npm packages still use the separate neutral `custom_design_system_tanstack`
template.

`src/styles.css` loads Tailwind and defines semantic tokens. `components.json`
points shadcn at that stylesheet, `src/components/ui/` and `src/lib/utils.ts`;
author components and export them through `src/index.ts` so Canvas discovers
them before publish. The existing Canvas plugin and preview routes are already
installed. No authored components or showcase are included.

Use `bun install --frozen-lockfile` and `bun run build` to check the committed
dependency set. Template revisions are pinned at project creation; editing this
living directory does not change existing projects.
