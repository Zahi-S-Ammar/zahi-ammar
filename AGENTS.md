# AGENTS.md
- Library components live in `src/components/ds/` and are re-exported from `src/index.ts`; the showcase imports from `@/index` so it dogfoods the barrel.
- Showcase chrome lives in `src/showcase/` (excluded via `.dsignore`); routes render it per page because `__root` must stay providers-only.
- Motion components must call `useReducedMotion` and skip transforms when it is true.
- 3D lives in `spatial-scene.tsx`, lazy-imported by `SpatialShowcase` after mount, so three.js never runs during SSR.
