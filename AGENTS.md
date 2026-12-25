# AGENTS.md
- Library components live in `src/components/ds/` and are re-exported from `src/index.ts`; the showcase imports from `@/index` so it dogfoods the barrel.
- Showcase chrome lives in `src/showcase/` (excluded via `.dsignore`); routes render it per page because `__root` must stay providers-only.
- Motion components must call `useReducedMotion` and skip transforms when it is true.
- 3D lives in `spatial-scene.tsx`, lazy-imported by `SpatialShowcase` after mount, so three.js never runs during SSR.

- The public portfolio lives in preview-only `src/showcase/portfolio.tsx` with its own stylesheet; legacy catalog URLs redirect to portfolio sections so the library source remains usable without showing its documentation.
- Portrait effects reference the original photograph through SVG filters and masks, never a replacement portrait; Motion coordinates pointer and scroll reveals with reduced-motion fallbacks.
- Section transitions stay in preview-only showcase modules and use native sticky scrolling with reduced-motion fallbacks, so they never ship as library components or trap navigation.
- Load Fontshare fonts from official CDN URLs in the canonical theme, never redistribute their binaries through attach; the licence requires each third party to obtain its own font access.
- Horizontal slide-in reveals are triggered by an untransformed parent (Motion variants), never by the shifted element itself; on narrow screens the shifted element is clipped and its own viewport check never fires.
- `SpatialShowcase` wraps the lazy scene in an error boundary, so a device without WebGL keeps the still placeholder instead of crashing the page.
- The portfolio calls `forceFullMotion()` at module load, so `useReducedMotion` returns false and the global reduced-motion CSS is skipped; the owner wants identical motion on every device (Windows desktops often ship with animation effects off). Library components still call the hook.
- Every route declares `staticData.sitemap`; `/sitemap.xml` is derived from the router, and the preview-route templates in `mockupPreviewPlugin.ts` carry the same flag because the plugin rewrites those files.
- Preview-route sitemap injection must be idempotent so startup never duplicates metadata or rewrites already-installed routes while the router generator scans them.
- 3D scenes pick a lighter render path on touch or low-core devices (capped pixel ratio, half frame rate, single shadow bake, later mount); 3D was the measured cause of phone lag, so new scene features must keep that path cheap.
- Work screenshots are stored at display size in compressed formats, never as full-resolution PNG; oversized images stall decoding on weak phones.
- Portfolio translations use the showcase language context and a local Arabic dictionary; keep scroll and 3D coordinate containers LTR while localizing text RTL so switching languages never reverses animation tracks.
