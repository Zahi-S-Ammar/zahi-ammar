import { useLanguage } from "./language";
import * as React from "react";
import { motion, useScroll, useSpring, useTransform, useMotionValueEvent, type MotionValue } from "motion/react";
import { ArrowUpRight, MousePointer2, Hand, Square, Type, Frame, Pen, MessageCircle, Play } from "lucide-react";
import { useReducedMotion } from "@/index";
import dashboard from "@/assets/work/elegance_dashboard.png.asset.json";
import partners from "@/assets/work/elegance_partners.png.asset.json";
import workspaces from "@/assets/work/elegance_workspaces.png.asset.json";
import nolo from "@/assets/work/nolo_storefront.jpg.asset.json";
import mqdar from "@/assets/work/mqdar_storefront.jpg.asset.json";
import yallastudy from "@/assets/work/yallastudy_homepage.jpg.asset.json";
import portal from "@/assets/work/wazen_portal.jpg.asset.json";
import scent from "@/assets/work/scent_blend.jpg.asset.json";
import scentOrders from "@/assets/work/scent_orders.jpg.asset.json";
import scentProducts from "@/assets/work/scent_products.jpg.asset.json";
import scentScents from "@/assets/work/scent_scents.jpg.asset.json";
import home82 from "@/assets/work/82_home.webp.asset.json";
import classic82 from "@/assets/work/82_classic.webp.asset.json";
import results82 from "@/assets/work/82_results.webp.asset.json";
import leaderboard82 from "@/assets/work/82_leaderboard.webp.asset.json";

const screens82 = [
  { name: "Home / Choose your mode", asset: home82, alt: "82-0 home screen with Classic, Hoop IQ and 1V1 basketball modes" },
  { name: "Classic / Build your team", asset: classic82, alt: "82-0 Classic player selection with basketball statistics and roster positions" },
  { name: "Results / Team record", asset: results82, alt: "82-0 results screen showing a 56-24 record and sharing options" },
  { name: "Leaderboard / Rankings", asset: leaderboard82, alt: "82-0 leaderboard with podium rankings and the player's score" },
];

function Screens82() {
  const { t: translate } = useLanguage();
  return <div className="stack-screens-82">{screens82.map(screen => <img key={screen.name} src={screen.asset.url} alt={translate(screen.alt)} loading="lazy" />)}</div>;
}

function ShotMock({ url, src, alt }: { url: string; src: string; alt: string }) {
  const { t: translate } = useLanguage();
  return <div className="bm"><div className="bm-bar"><i /><i /><i /><span>{url}</span></div><img src={src} alt={translate(alt)} loading="lazy" className="bm-shot" /></div>;
}

function ScentSystemVisual() {
  const { t: translate } = useLanguage();
  const adminScreens = [
    { label: "Orders", asset: scentOrders, alt: "Lumière & Co. staff order manager with status filtering, order details and delivery status controls; customer details hidden" },
    { label: "Product bases", asset: scentProducts, alt: "Lumière & Co. staff product-base manager with pricing, sizes, bottle types and availability controls" },
    { label: "Scents", asset: scentScents, alt: "Lumière & Co. staff scent manager with surcharges, preview colors and availability controls" },
  ];
  return <div className="scent-system-visual">
    <ShotMock url="scent-my-style.lovable.app/build" src={scent.url} alt={translate("Actual Lumière & Co. Build your blend screen with beauty bases, scent choices and a personalized bottle preview")} />
    <div className="scent-admin-shots" aria-label={translate("Lumière & Co. staff management system")}>
      {adminScreens.map(screen => <figure key={screen.label} className="scent-admin-shot">
        <img src={screen.asset.url} alt={translate(screen.alt)} loading="lazy" />
        <figcaption>{translate(screen.label)}</figcaption>
      </figure>)}
    </div>
  </div>;
}

const ease = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ */
/* 01: Sticky stack: every project slides in from the right.          */
/* ------------------------------------------------------------------ */

type Project = { name: string; kind: string; line: string; body: string; url?: string; note?: string; tone: string; visual: React.ReactNode };

function EleganceVisual() {
  const { t: translate } = useLanguage();
  const shots = [dashboard.url, partners.url, workspaces.url];
  return <div className="ev">{shots.map((s, i) => <motion.img key={s} src={s} alt={translate(["Elegance Moments dashboard", "Partner equity screen", "Workspace picker"][i])} loading="lazy"
    variants={{ hidden: { opacity: 0, y: 60, rotate: i === 1 ? 0 : i === 0 ? -4 : 4 }, show: { opacity: 1, y: 0 } }} transition={{ duration: 1, delay: i * .15, ease }} />)}</div>;
}

function StackCard({ p, i, total, progress }: { p: Project; i: number; total: number; progress: MotionValue<number> }) {
  const { t: translate } = useLanguage();
  const reduced = useReducedMotion();
  const start = i / total;
  const scale = useTransform(progress, [start, 1], [1, reduced ? 1 : 1 - (total - i) * 0.04]);
  return <div className="stack-slot" style={{ top: `calc(110px + ${i * 26}px)` }}>
    <motion.article className="stack-card" style={{ scale, ["--tone" as string]: p.tone }}
      initial={reduced ? false : "hidden"} whileInView="show" viewport={{ once: false, amount: .2 }}>
      <motion.div className="stack-visual" variants={{ hidden: { x: 220, opacity: 0 }, show: { x: 0, opacity: 1 } }} transition={{ duration: 1.1, ease }}>{p.visual}</motion.div>
      <motion.div className="stack-copy" variants={{ hidden: { x: 220, opacity: 0 }, show: { x: 0, opacity: 1 } }} transition={{ duration: 1.1, delay: .1, ease }}>
        <span className="stack-index">0{i + 1}<small>/0{total}</small></span>
        <span className="folio-label">{translate(p.kind)}</span>
        <h3 dir="auto">{translate(p.name)}</h3>
        <p className="stack-line">{translate(p.line)}</p>
        <p className="stack-body">{translate(p.body)}</p>
        {p.url ? <a href={p.url} target="_blank" rel="noopener noreferrer" className="stack-link">{translate("Visit live site")}{" "}<ArrowUpRight size={16} /></a> : <span className="stack-link">{translate(p.note ?? "Product & interface design")}</span>}
      </motion.div>
    </motion.article>
  </div>;
}

export function WorkStack() {
  const { t: translate } = useLanguage();
  const ref = React.useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return <section id="work" ref={ref} className="work-stack">
    <div className="ws-head">
      <motion.span className="folio-label" initial={{ opacity: 0, x: 60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 1, ease }}>{translate("01 / SELECTED WORK")}</motion.span>
      <motion.h2 className="ws-title" initial="hidden" whileInView="show" viewport={{ once: true, amount: .3 }}>
        <motion.span variants={{ hidden: { x: "40vw", opacity: 0 }, show: { x: 0, opacity: 1 } }} transition={{ duration: 1.3, ease }}>{translate("From the first")}{" "}<em>{translate("why,")}</em></motion.span>
        <motion.span variants={{ hidden: { x: "40vw", opacity: 0 }, show: { x: 0, opacity: 1 } }} transition={{ duration: 1.3, delay: .1, ease }}>{translate("to the final")}{" "}<em>{translate("wow.")}</em></motion.span>
      </motion.h2>
    </div>
    {projects.map((p, i) => <StackCard key={p.name} p={p} i={i} total={projects.length} progress={scrollYProgress} />)}
  </section>;
}

/* ------------------------------------------------------------------ */
/* 02: The Figma room: a pinned, horizontally-scrolling design canvas */
/* ------------------------------------------------------------------ */

type Frame = { name: string; project: string; w: number; h: number; device: "mobile" | "web"; fill: string; font: string; colors: string[]; note: string; ui: React.ReactNode };

const UI82 = () => { const { t: translate } = useLanguage(); return <div className="m82">
  <div className="m82-top"><span>{translate("Ranked")}</span><b>1,284 RP</b></div>
  <div className="m82-vs"><div><i style={{ background: "#ff5a36" }} />{translate("You")}</div><strong>{translate("VS")}</strong><div><i style={{ background: "#7b5cff" }} />Rami_K</div></div>
  <div className="m82-score"><span>82</span><em>:</em><span>0</span></div>
  <span className="m82-btn">{translate("Find match")}</span>
  <ol>{["Layla.M", translate("You"), "Omar_77", "Nour"].map((n, i) => <li key={n} data-me={n === translate("You") || undefined}><b>{i + 1}</b>{n}<span>{2400 - i * 190}</span></li>)}</ol>
  <nav>{["◎", "▲", "♛", "☺"].map(g => <span key={g}>{g}</span>)}</nav>
</div>; };

const UICampus = () => { const { t: translate } = useLanguage(); return <div className="gc">
  <aside>{[translate("Home"), translate("Courses"), translate("Quests"), translate("Team")].map((n, i) => <span key={n} data-on={i === 1 || undefined}>{n}</span>)}</aside>
  <div className="gc-main">
    <h5>{translate("Good morning, Sara 👾")}</h5>
    <div className="gc-cards">{[[translate("Unity Basics"), 72], [translate("Pixel Art"), 45], [translate("Game Design"), 90]].map(([n, v]) => <div key={n}><b>{n}</b><span><i style={{ width: `${v}%` }} /></span><small>{v}{translate("% complete")}</small></div>)}</div>
    <div className="gc-badges">{["🏆", "⚡", "🎮", "⭐", "🔥"].map(b => <span key={b}>{translate(b)}</span>)}<p>{translate("Level 12 · 3,450 XP")}</p></div>
  </div>
</div>; };

const UIAdapt = () => { const { t: translate } = useLanguage(); return <div className="ad">
  <div className="ad-bar"><b>Adapt+</b><span className="ad-aa">WCAG 2.2 AA</span></div>
  <div className="ad-lesson"><small>{translate("LESSON 4 · FRACTIONS")}</small><h5>{translate("What is ½ of 8?")}</h5><div className="ad-opts">{["2", "4", "6"].map((o, i) => <span key={o} data-ok={i === 1 || undefined}>{o}</span>)}</div></div>
  <div className="ad-tools"><label>{translate("Text size")}<span><i /></span></label><label>{translate("Contrast")}<span className="ad-toggle"><i /></span></label><label>{translate("Read aloud")}<span className="ad-toggle on"><i /></span></label></div>
</div>; };

const UIHud = () => { const { t: translate } = useLanguage(); return <div className="hud">
  <div className="hud-bars"><b>{translate("Aetherborn · Lv 34")}</b><span className="hp"><i /></span><span className="mp"><i /></span></div>
  <div className="hud-map"><i /></div>
  <div className="hud-quest"><small>{translate("QUEST")}</small>{translate("Find the Lich’s phylactery")}<br /><em>0 / 1</em></div>
  <div className="hud-bar">{["Q", "W", "E", "R", "1", "2"].map((k, i) => <span key={k} data-cd={i === 2 || undefined}>{k}</span>)}</div>
</div>; };

const UISilica = () => { const { t: translate } = useLanguage(); return <div className="sb">
  {[[translate("Open app"), 20, 20], [translate("Signed in?"), 160, 20], [translate("Library"), 300, 20], [translate("Onboarding"), 160, 130], [translate("Read book"), 300, 130]].map(([n, x, y], i) => <span key={n as string} className={i === 1 ? "diamond" : ""} style={{ left: x as number, top: y as number }}>{n}</span>)}
  <svg viewBox="0 0 420 200"><path d="M110 40h45M250 40h45M205 62v62M250 150h45M360 62v62" /></svg>
  <p>{translate("User flow · v3 · 14 screens")}</p>
</div>; };

const UIMemora = () => { const { t: translate } = useLanguage(); return <div className="mem">
  <h5>{translate("Color World")}</h5>
  <div className="mem-grid">{Array.from({ length: 12 }, (_, i) => <span key={i} data-lock={i > 7 || undefined} style={{ ["--h" as string]: `${i * 30}` }}>{i > 7 ? "🔒" : i + 1}<small>{i < 8 ? "★".repeat(3 - (i % 3)) : ""}</small></span>)}</div>
  <span className="mem-play">{translate("Play")}</span>
</div>; };

const projects: Project[] = [
  { name: "Elegance Moments", kind: "B2B DESKTOP · PRODUCT DESIGN", line: "A clear view of a complex business.", body: "Inventory, workspaces and partner equity for a luxury watch trader, with dense data made calm, in light and dark.", tone: "oklch(0.58 0.1 75)", visual: <EleganceVisual /> },
  { name: "yallastudy.sa", kind: "STUDY ABROAD · RTL & GROWTH", line: "A clearer path to studying abroad.", body: "Arabic-first educational consultancy helping Saudi students study languages in the Philippines, with clear program information and consultation journeys, supported by TikTok and Snapchat acquisition campaigns.", url: "https://yallastudy.sa", tone: "oklch(0.55 0.12 250)", visual: <ShotMock url="yallastudy.sa" src={yallastudy.url} alt="Actual yallastudy.sa homepage showing Arabic study-in-the-Philippines information over a library photograph" /> },
  { name: "nolo.sa", kind: "E-COMMERCE · BILINGUAL STOREFRONT", line: "Healthy breakfast, ready in a cup.", body: "A Saudi storefront for cornflakes and granola cups with no added sugar, with bilingual Arabic/English navigation, product badges and family-box bundles.", url: "https://nolo.sa", tone: "oklch(0.62 0.15 55)", visual: <ShotMock url="nolo.sa" src={nolo.url} alt="nolo.sa storefront with Nolo cereal cups" /> },
  { name: "mqdar.sa", kind: "E-COMMERCE · ARABIC-FIRST", line: "A world of flavours, Saudi made.", body: "An Arabic-first storefront for Saudi coffee, spices and seeds, with quick category access, curated bundles and trust signals like fast shipping and secure payment.", url: "https://mqdar.sa", tone: "oklch(0.5 0.17 25)", visual: <ShotMock url="mqdar.sa" src={mqdar.url} alt="mqdar.sa storefront with spice jars" /> },
  { name: "WAZEN", kind: "PERSONAL FINANCE · ARABIC PRODUCT", line: "Your finances, in balance.", body: "An Arabic-first financial portal for individuals and freelancers, bringing budgets, bank accounts, transfers, debts, tax invoices and reports into one experience. Clear information hierarchy makes everyday financial decisions easier to navigate.", url: "https://personal-system-portal.lovable.app/", tone: "var(--gold)", visual: <ShotMock url="personal-system-portal.lovable.app" src={portal.url} alt="Actual WAZEN website with Arabic financial management introduction and budgeting, debt and invoicing features" /> },
  { name: "82-0", kind: "MOBILE GAME · UX & UI", line: "Build your all-time basketball team.", body: "A basketball game with Classic, Hoop IQ and 1V1 modes. Product design spans player selection, roster building, team records, leaderboards and social challenges, with a cohesive visual identity and developer-ready prototypes.", note: "Shipped on Amazon Appstore", tone: "oklch(0.62 0.16 35)", visual: <Screens82 /> },
  { name: "Lumière & Co.", kind: "CUSTOM BEAUTY · STOREFRONT + STAFF SYSTEM", line: "Custom blends. Full order management.", body: "A Beirut-made beauty storefront with a custom-blend journey and cash-on-delivery ordering across Lebanon. Its secure staff manager controls orders, delivery statuses, product bases, scents, pricing and availability, connecting the customer experience with daily operations in one system.", url: "https://scent-my-style.lovable.app/build", tone: "var(--gold)", visual: <ScentSystemVisual /> },
];

const frames: Frame[] = [
  { name: "Match / Lobby", project: "82-0", w: 300, h: 600, device: "mobile", fill: "#0E0F14", font: "Clash Display", colors: ["#0E0F14", "#FF5A36", "#7B5CFF", "#F5F5F7"], note: "Competitive 1v1: rank first, fight second.", ui: <UI82 /> },
  { name: "Student / Courses", project: "Gamedev Campus", w: 580, h: 380, device: "web", fill: "#F4F7FB", font: "Satoshi", colors: ["#F4F7FB", "#3E7BFA", "#22C38E", "#151A2D"], note: "Learning that levels you up.", ui: <UICampus /> },
  { name: "Lesson / Accessible", project: "Adapt+", w: 380, h: 520, device: "mobile", fill: "#FFFDF6", font: "Atkinson Hyperlegible", colors: ["#FFFDF6", "#1E3A2F", "#F2B33D", "#0B57D0"], note: "Designed for every learner, AA by default.", ui: <UIAdapt /> },
  { name: "In-game / HUD", project: "Aetherborn", w: 620, h: 360, device: "web", fill: "#0A0B12", font: "Cinzel", colors: ["#0A0B12", "#C9A96E", "#D33F49", "#4D8CFF"], note: "Information at a glance, never in the way.", ui: <UIHud /> },
  { name: "Flow / Textbook to lesson", project: "Silicabook", w: 460, h: 300, device: "web", fill: "#FFFFFF", font: "Inter", colors: ["#FFFFFF", "#111827", "#6366F1", "#E5E7EB"], note: "Mapping the product before pixels.", ui: <UISilica /> },
  { name: "Levels / Select", project: "Memora & Color World", w: 320, h: 560, device: "mobile", fill: "#FFF4E8", font: "Baloo 2", colors: ["#FFF4E8", "#FF6FA5", "#4CC9F0", "#FFD166"], note: "Big targets, bright rewards, tiny hands.", ui: <UIMemora /> },
];

export function FigmaRoom() {
  const { t: translate } = useLanguage();
  const ref = React.useRef<HTMLElement>(null);
  const track = React.useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [dist, setDist] = React.useState(0);
  const [active, setActive] = React.useState(0);
  React.useEffect(() => {
    const el = track.current; if (!el) return;
    const fit = () => setDist(Math.max(0, el.scrollWidth - (el.parentElement?.clientWidth ?? 0)));
    fit(); const ro = new ResizeObserver(fit); ro.observe(el); return () => ro.disconnect();
  }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 22, mass: .4 });
  const x = useTransform(p, [0.05, 0.95], [0, -dist]);
  useMotionValueEvent(scrollYProgress, "change", v => setActive(Math.min(frames.length - 1, Math.max(0, Math.round(((v - .05) / .9) * (frames.length - 1))))));
  const f = frames[active] ?? frames[0];
  const zoom = useTransform(p, [0, .05], [0.92, 1]);
  if (!f) return null;

  return <section id="cases" ref={ref} className="figma-room" style={{ height: reduced ? "auto" : `${frames.length * 70 + 60}vh` }} data-reduced={reduced || undefined}>
    <div className="fr-sticky">
      <div className="fr-intro">
        <div className="fr-heading">
          <motion.span className="folio-label" initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1, ease }}>{translate("02 / STRAIGHT FROM THE CANVAS")}</motion.span>
          <motion.h2 initial={{ opacity: 0, x: 80 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1.1, ease }}>{translate("Step inside")}{" "}<em>{translate("my Figma.")}</em></motion.h2>
        </div>
        <a className="figma-open" href="https://www.figma.com/design/Bfk5hRhBgXghNLYVYgzTyI/Portfolio?node-id=0-1" target="_blank" rel="noopener noreferrer">{translate("Open Figma file")}{" "}<ArrowUpRight size={16} aria-hidden="true" /></a>
      </div>
      <motion.div className="fg" style={{ scale: zoom }}>
        <div className="fg-top">
          <div className="fg-tools">{[MousePointer2, Frame, Square, Pen, Type, Hand, MessageCircle].map((I, i) => <span key={i} data-on={i === 0 || undefined}><I size={14} /></span>)}</div>
          <span className="fg-file">{translate("Portfolio")}{" "}<small>/ {translate(f.project)}</small></span>
          <div className="fg-right"><span className="fg-avatars"><i>Z</i><i>R</i><i>L</i></span><span className="fg-share">{translate("Share")}</span><Play size={13} /><span className="fg-zoom">100%</span></div>
        </div>
        <div className="fg-body">
          <aside className="fg-layers">
            <small>{translate("Pages")}</small><span data-on>{translate("Selected work")}</span><span>{translate("Design system")}</span><span>{translate("Archive")}</span>
            <small>{translate("Layers")}</small>
            {frames.map((fr, i) => <span key={fr.name} data-on={i === active || undefined}><Frame size={11} />{fr.project}<em>{translate(fr.name)}</em></span>)}
          </aside>
          <div className="fg-canvas">
            <motion.div ref={track} className="fg-track" style={reduced ? undefined : { x }}>
              {frames.map((fr, i) => <div key={fr.name} className="fg-frame" data-active={i === active || undefined} style={{ width: fr.w, height: fr.h }}>
                <span className="fg-label">{fr.project} / {translate(fr.name)}</span>
                <div className="fg-art" style={{ background: fr.fill }}>{fr.ui}</div>
                {i === active ? <><span className="fg-h tl" /><span className="fg-h tr" /><span className="fg-h bl" /><span className="fg-h br" /><span className="fg-size">{fr.w} × {fr.h}</span></> : null}
              </div>)}
            </motion.div>
            <motion.div className="fg-cursor" animate={{ x: [0, 60, 20, 0], y: [0, 30, -20, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}><MousePointer2 size={18} fill="currentColor" /><span>{translate("Zahi")}</span></motion.div>
            <motion.div className="fg-cursor two" animate={{ x: [0, -40, 30, 0], y: [0, -30, 10, 0] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}><MousePointer2 size={18} fill="currentColor" /><span>{translate("Client")}</span></motion.div>
            <div className="fg-comment"><b>{translate("Client")}</b>{" "}{translate("Love this direction 😍 ship it?")}</div>
          </div>
          <aside className="fg-inspect">
            <div className="fg-tabs"><span data-on>{translate("Design")}</span><span>{translate("Prototype")}</span></div>
            <small>{translate("Frame")}</small><div className="fg-row"><span>W {f.w}</span><span>H {f.h}</span></div><div className="fg-row"><span>{f.device === "mobile" ? "iPhone 15" : translate("Desktop")}</span><span>{translate("Auto layout")}</span></div>
            <small>{translate("Fill")}</small>{f.colors.map(c => <div key={c} className="fg-swatch"><i style={{ background: c }} />{c}<span>100%</span></div>)}
            <small>{translate("Text")}</small><div className="fg-font">{f.font}<span>{translate("Semibold · 16/24")}</span></div>
            <small>{translate("Designer’s note")}</small><p className="fg-note">{translate(f.note)}</p>
          </aside>
        </div>
      </motion.div>
    </div>
  </section>;
}
