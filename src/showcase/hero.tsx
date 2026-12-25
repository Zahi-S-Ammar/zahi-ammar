import { useLanguage } from "./language";
import * as React from "react";
import { motion, useScroll, useSpring, useTransform, AnimatePresence } from "motion/react";
import { ArrowDown } from "lucide-react";
import { useReducedMotion } from "@/index";
import portrait from "@/assets/photography/zahi-portrait.jpg";

const COLS = 28;
const roles = ["UI/UX DESIGN", "PRODUCT DESIGN", "DESIGN SYSTEMS", "3D & GAME UI", "RTL / LTR", "PROTOTYPING"];

/** Pixel trail: wherever the cursor passes, the real photo appears in pixel blocks, then dissolves. */
function PixelTrail({ disabled }: { disabled: boolean }) {
  const { t: translate } = useLanguage();
  const canvas = React.useRef<HTMLCanvasElement>(null);
  React.useEffect(() => {
    const el = canvas.current; if (!el || disabled) return;
    const ctx = el.getContext("2d"); if (!ctx) return; const img = new Image(); img.src = portrait;
    const cols = COLS; let cells = new Float32Array(0), rows = 0, size = 0, raf = 0, last = 0, visible = true;
    const draw = (t: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      const dt = Math.min((t - last) / 1000, 0.05); last = t;
      ctx.clearRect(0, 0, el.width, el.height);
      let alive = false;
      if (img.complete && img.naturalWidth) {
        // object-fit: cover; object-position: 50% 22%
        const s = Math.max(el.width / img.naturalWidth, el.height / img.naturalHeight);
        const w = img.naturalWidth * s, h = img.naturalHeight * s, ox = (el.width - w) / 2, oy = (el.height - h) * (window.innerWidth > 700 ? 0 : 0.22);
        for (let i = 0; i < cells.length; i++) {
          const v = cells[i] ?? 0; if (v <= 0.01) continue;
          alive = true; cells[i] = v - dt * 0.9;
          const x = (i % cols) * size, y = Math.floor(i / cols) * size;
          ctx.globalAlpha = Math.min(1, v * 1.4);
          ctx.drawImage(img, (x - ox) / s, (y - oy) / s, size / s, size / s, x, y, size + 0.5, size + 0.5);
        }
        ctx.globalAlpha = 1;
      } else alive = true;
      if (alive) raf = requestAnimationFrame(draw);
    };
    const wake = () => {
      if (!raf && visible && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(draw); }
    };
    const fit = () => {
      el.width = el.offsetWidth; el.height = el.offsetHeight;
      size = el.width / cols; rows = Math.ceil(el.height / size); cells = new Float32Array(cols * rows);
    };
    const move = (e: { clientX: number; clientY: number }) => {
      const r = el.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return;
      const k = el.offsetWidth / r.width; const cx = Math.floor((e.clientX - r.left) * k / size), cy = Math.floor((e.clientY - r.top) * k / size);
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const x = cx + dx, y = cy + dy; if (x < 0 || y < 0 || x >= cols || y >= rows) continue;
        const v = dx === 0 && dy === 0 ? 1 : 0.55 + Math.random() * 0.4; const i = y * cols + x; cells[i] = Math.max(cells[i] ?? 0, v);
      }
      wake();
    };
    // Touch browsers stop sending pointer moves once a swipe becomes a scroll, so follow the finger directly.
    const touch = (e: TouchEvent) => { const t = e.touches[0]; if (t) move(t); };
    const visibility = () => { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else wake(); };
    fit(); const ro = new ResizeObserver(fit); ro.observe(el);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      if (visible) wake(); else { cancelAnimationFrame(raf); raf = 0; }
    });
    io.observe(el); window.addEventListener("pointermove", move, { passive: true }); window.addEventListener("touchstart", touch, { passive: true }); window.addEventListener("touchmove", touch, { passive: true }); document.addEventListener("visibilitychange", visibility);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); window.removeEventListener("pointermove", move); window.removeEventListener("touchstart", touch); window.removeEventListener("touchmove", touch); document.removeEventListener("visibilitychange", visibility); };
  }, [disabled]);
  return <canvas ref={canvas} aria-hidden className="hx-trail" />;
}

function Loader({ onDone }: { onDone: () => void }) {
  const { t: translate } = useLanguage();
  const [n, setN] = React.useState(0);
  React.useEffect(() => {
    let raf = 0; const start = performance.now();
    const tick = (t: number) => { const p = Math.min(1, (t - start) / 1600); setN(Math.round((1 - Math.pow(1 - p, 3)) * 100)); if (p < 1) raf = requestAnimationFrame(tick); else setTimeout(onDone, 250); };
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf);
  }, [onDone]);
  return <motion.div className="hx-loader" exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}>
    <span className="hx-loader-name">{translate("Zahi Ammar · Portfolio")}</span>
    <span className="hx-loader-count">{n}</span>
    <span className="hx-loader-bar" style={{ transform: `scaleX(${n / 100})` }} />
  </motion.div>;
}

/** Cinematic pinned hero: an ink portrait in a frame that opens to full screen as you scroll. */
export function Hero() {
  const { t: translate } = useLanguage();
  const ref = React.useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [loading, setLoading] = React.useState(true);
  const done = React.useCallback(() => setLoading(false), []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: .4 });
  const [narrow, setNarrow] = React.useState(false);
  React.useEffect(() => { const m = matchMedia("(max-width: 700px)"); const f = () => setNarrow(m.matches); f(); m.addEventListener("change", f); return () => m.removeEventListener("change", f); }, []);
  const clip = useTransform(p, [0, .55], [narrow ? "inset(22% 20% 18% 20% round 220px 220px 28px 28px)" : "inset(16% 37% 16% 37% round 220px 220px 28px 28px)", "inset(0% 0% 0% 0% round 0px 0px 0px 0px)"]);
  const imgScale = useTransform(p, [0, .6], [narrow ? 1.05 : .42, 1]);
  const ink = useTransform(p, [.1, .5], [1, 0]);
  const left = useTransform(p, [0, .5], ["0vw", "-60vw"]);
  const right = useTransform(p, [0, .5], ["0vw", "60vw"]);
  const nameFade = useTransform(p, [.3, .5], [1, 0]);
  const outroY = useTransform(p, [.55, .8], [80, 0]);
  const outroO = useTransform(p, [.55, .75], [0, 1]);
  const veil = useTransform(p, [.5, .75], [0, 1]);
  const intro = loading && !reduced;

  return <section id="top" ref={ref} className="hx" data-reduced={reduced || undefined}>
    <AnimatePresence>{intro ? <Loader key="l" onDone={done} /> : null}</AnimatePresence>
    <div className="hx-sticky">
      <motion.div className="hx-frame" style={reduced ? undefined : { clipPath: clip }}>
        <motion.div className="hx-layers" style={reduced ? undefined : { scale: imgScale }}>
          <img src={portrait} alt={translate("Zahi Ammar, seated in a green armchair, wearing a white shirt and sage tie")} className="hx-photo" />
          <motion.img src={portrait} alt="" aria-hidden className="hx-photo hx-ink" style={reduced ? { opacity: 0 } : { opacity: ink }} />
          <PixelTrail disabled={reduced} />
        </motion.div>
        <motion.div className="hx-veil" style={{ opacity: veil }} />
      </motion.div>

      <motion.div className="hx-names" style={{ opacity: nameFade }} aria-hidden>
        <motion.span style={{ x: left }} initial={intro ? { y: "110%" } : false} animate={{ y: 0 }} transition={{ delay: 2, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}>{translate("Zahi")}</motion.span>
        <motion.span style={{ x: right }} initial={intro ? { y: "110%" } : false} animate={{ y: 0 }} transition={{ delay: 2.1, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}><em>{translate("Ammar")}</em></motion.span>
      </motion.div>
      <h1 className="sr-only">{translate("Zahi Ammar, UI/UX & Product Designer")}</h1>

      <motion.p className="hx-role" style={{ opacity: nameFade }} aria-hidden>{translate("UI/UX & Product Designer")}</motion.p>
      <motion.div className="hx-meta hx-meta-r" style={{ opacity: nameFade }}>{translate("Move your cursor")}<br />{translate("over the portrait ✦")}</motion.div>

      <motion.div className="hx-outro" style={{ y: outroY, opacity: outroO }}>
        <p className="hx-outro-label">{translate("Based in Lebanon · Creating everywhere")}</p>
        <p className="hx-outro-title">{translate("Making digital")}<br />{translate("feel")}{" "}<em>{translate("human.")}</em></p>
        <p className="hx-outro-body">{translate("Thoughtful products, design systems and immersive worlds. A little unexpected, always intentional.")}</p>
      </motion.div>

      <div className="hx-ticker" aria-hidden><div>{roles.map((r, i) => <span key={r}>{i > 0 ? <b>✦</b> : null}{translate(r)}</span>)}</div></div>
      <a href="#work" className="hx-scroll">{translate("Scroll")}{" "}<ArrowDown size={14} /></a>
    </div>
  </section>;
}
