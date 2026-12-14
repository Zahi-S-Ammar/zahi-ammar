import * as React from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight, ArrowRight, Menu, X, Plus } from "lucide-react";
import { Button, Magnetic, Mascot, Reveal, ScrollProgress, SpatialShowcase, TiltCard, useReducedMotion, type MascotMood } from "@/index";
import portrait from "@/assets/photography/zahi-portrait.jpg";
import dashboard from "@/assets/work/elegance_dashboard.png.asset.json";
import partners from "@/assets/work/elegance_partners.png.asset.json";
import workspaces from "@/assets/work/elegance_workspaces.png.asset.json";

const nav = [{ label: "Work", id: "work" }, { label: "Cases", id: "cases" }, { label: "About", id: "about" }, { label: "3D playground", id: "playground" }];

const cases = [
  { name: "82-0", mark: "82", kind: "MOBILE · COMPETITIVE GAMING", body: "1v1 matches, live rankings and a dark UI library, shipped on the Amazon Appstore.", tags: ["Mobile UI", "UI library", "Game flows"], a: "oklch(0.72 0.12 30)", b: "oklch(0.55 0.1 300)" },
  { name: "Gamedev Campus", mark: "GC", kind: "EDTECH · WEB PLATFORM", body: "Student portals, course modules and achievements that make learning feel like progress.", tags: ["Web app", "Gamification", "Dashboards"], a: "oklch(0.78 0.1 160)", b: "oklch(0.6 0.1 230)" },
  { name: "Adapt+", mark: "A+", kind: "EDTECH · ACCESSIBILITY", body: "An adaptive learning SaaS designed to WCAG 2.2 AA, so every learner gets in.", tags: ["SaaS", "WCAG 2.2 AA", "Research"], a: "oklch(0.8 0.09 90)", b: "oklch(0.62 0.08 140)" },
  { name: "Aetherborn", mark: "Æ", kind: "GAME · HUD & 3D", body: "Game HUD and spatial interface work, with Blender character studies like Gravewrought & Lich.", tags: ["Game HUD", "Blender", "Characters"], a: "oklch(0.6 0.12 280)", b: "oklch(0.72 0.085 80)" },
  { name: "Silicabook", mark: "Sb", kind: "PRODUCT · DOCUMENTATION", body: "Mockups, flowcharts and documentation that turned a big idea into a buildable product.", tags: ["Flows", "Mockups", "Docs"], a: "oklch(0.75 0.08 220)", b: "oklch(0.85 0.05 95)" },
  { name: "Memora & Color World", mark: "M", kind: "GAMES · APP FLOWS", body: "Playful game flows and level selects for young players, colourful and clear.", tags: ["Kids", "Level select", "Mobile"], a: "oklch(0.8 0.13 350)", b: "oklch(0.82 0.12 120)" },
];

const guideStops: Record<string, { x: number; mood: MascotMood; say: string }> = {
  top: { x: 82, mood: "happy", say: "Hey, I’m Zahi! Hover my photo ✦" },
  work: { x: 6, mood: "curious", say: "This watch system runs a whole business." },
  cases: { x: 78, mood: "excited", say: "Games, schools, apps — tilt the cards!" },
  about: { x: 8, mood: "idle", say: "4+ years of turning ideas into products." },
  playground: { x: 80, mood: "curious", say: "Drag the watch, it shows the real time." },
  contact: { x: 44, mood: "excited", say: "Let’s build something together!" },
};

/** Pixel Zahi floats across the page right-to-left, stopping at each section to talk. */
function FloatingGuide() {
  const [id, setId] = React.useState("top");
  const [sleepy, setSleepy] = React.useState(false);
  React.useEffect(() => {
    const els = Object.keys(guideStops).map(k => document.getElementById(k)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) setId(e.target.id); }), { rootMargin: "-45% 0px -45% 0px" });
    els.forEach(el => io.observe(el));
    let t: ReturnType<typeof setTimeout>;
    const wake = () => { setSleepy(false); clearTimeout(t); t = setTimeout(() => setSleepy(true), 9000); };
    wake(); window.addEventListener("scroll", wake, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", wake); clearTimeout(t); };
  }, []);
  const stop = guideStops[id] ?? guideStops.top!;
  return <div className="floating-guide" style={{ left: `${stop.x}vw` }} data-side={stop.x > 50 ? "right" : "left"}>
    <div key={id} className="guide-bubble" role="status">{sleepy ? "zzz… scroll to wake me" : stop.say}</div>
    <Mascot mood={sleepy ? "sleepy" : stop.mood} size="lg" label="Pixel Zahi, the portfolio guide" />
  </div>;
}

function Portrait() {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [hovered, setHovered] = React.useState(false);
  const [point, setPoint] = React.useState({ x: 640, y: 700 });
  const [radius, setRadius] = React.useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 100]);
  const tx = useMotionValue(0), ty = useMotionValue(0);
  const rotateY = useSpring(useTransform(tx, [-.5, .5], reduced ? [0, 0] : [-9, 9]), { stiffness: 120, damping: 18 });
  const rotateX = useSpring(useTransform(ty, [-.5, .5], reduced ? [0, 0] : [7, -7]), { stiffness: 120, damping: 18 });
  const [lens, setLens] = React.useState({ x: 50, y: 50 });
  React.useEffect(() => scrollYProgress.on("change", (value) => setRadius(Math.max(0, value) * 2100)), [scrollYProgress]);
  return <motion.div ref={ref} className="portrait-stage" data-hovered={hovered || undefined} style={{ y, rotateX, rotateY, transformPerspective: 1400 }} onPointerEnter={() => setHovered(true)} onPointerLeave={() => { setHovered(false); tx.set(0); ty.set(0); }} onPointerMove={(event) => {
    const box = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - box.left) / box.width, ny = (event.clientY - box.top) / box.height;
    tx.set(nx - .5); ty.set(ny - .5); setLens({ x: nx * 100, y: ny * 100 });
    setPoint({ x: nx * 1282, y: ny * 1920 });
  }}>
    <span aria-hidden className="portrait-halo" style={{ left: `${lens.x}%`, top: `${lens.y}%` }} />
    <svg viewBox="0 0 1282 1920" role="img" aria-label="Zahi Ammar — an ink-stroke portrait revealing his real photograph" className="portrait-art">
      <defs>
        <filter id="portrait-ink" colorInterpolationFilters="sRGB">
          <feColorMatrix type="saturate" values="0" />
          <feConvolveMatrix order="3" kernelMatrix="-1 -1 -1 -1 8 -1 -1 -1 -1" divisor="1" bias="0" />
          <feComponentTransfer><feFuncA type="linear" slope="2.8" /></feComponentTransfer>
          <feColorMatrix values="0 0 0 0 .25 0 0 0 0 .29 0 0 0 0 .25 3 3 3 0 0" />
        </filter>
        <mask id="portrait-brush">{Array.from({ length: 19 }, (_, index) => <path key={index} d={`M ${340 + index * 32} ${270 + Math.sin(index * 1.7) * 100} Q ${310 + index * 34} 850 ${300 + index * 34} ${1580 + Math.cos(index * 1.6) * 90}`} fill="none" stroke="white" strokeWidth="44" strokeLinecap="round" />)}</mask>
        <mask id="photo-reveal"><motion.circle cx={point.x} cy={point.y} fill="white" animate={{ r: reduced ? 2300 : hovered ? Math.max(radius, 380) : radius }} transition={{ duration: reduced ? 0 : 1.25, ease: [0.22, 1, 0.36, 1] }} /></mask>
      </defs>
      <g mask="url(#portrait-brush)">
        <image href={portrait} width="1282" height="1920" opacity="0.2" className="portrait-wash" />
        <image href={portrait} width="1282" height="1920" filter="url(#portrait-ink)" opacity="0.85" />
        <image href={portrait} width="1282" height="1920" mask="url(#photo-reveal)" />
      </g>
    </svg>
    <span aria-hidden className="portrait-lens" style={{ left: `${lens.x}%`, top: `${lens.y}%` }} />
    <span className="portrait-signature">a little art. a little me.</span>
  </motion.div>;
}

export function Portfolio() {
  const [menu, setMenu] = React.useState(false);
  const [activeShot, setActiveShot] = React.useState(0);
  const reduced = useReducedMotion();
  const shots = [{ src: dashboard.url, name: "Dashboard" }, { src: partners.url, name: "Partners" }, { src: workspaces.url, name: "Workspaces" }];
  const shot = shots[activeShot] ?? shots[0];
  React.useEffect(() => { document.documentElement.classList.remove("dark"); }, []);
  return <div className="portfolio">
    <ScrollProgress />
    <header className="portfolio-header">
      <a href="#top" className="wordmark" aria-label="Zahi Ammar, home">za<span>h</span>i.</a>
      <nav className="desktop-nav" aria-label="Main navigation">{nav.map(item => <a key={item.id} href={`#${item.id}`}>{item.label}</a>)}</nav>
      <Button asChild variant="outline" className="desktop-contact"><a href="mailto:zahiammar56@gmail.com">Let’s talk <ArrowUpRight /></a></Button>
      <Button variant="ghost" size="icon" className="mobile-menu" aria-label={menu ? "Close navigation" : "Open navigation"} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</Button>
      {menu && <nav className="mobile-nav" aria-label="Mobile navigation">{nav.map(item => <a key={item.id} href={`#${item.id}`} onClick={() => setMenu(false)}>{item.label}<ArrowUpRight /></a>)}<a href="mailto:zahiammar56@gmail.com">Let’s talk <ArrowUpRight /></a></nav>}
    </header>
    <main>
      <section id="top" className="portfolio-hero">
        <Portrait />
        <div aria-hidden className="hero-aurora"><span /><span /><span /></div>
        <div className="hero-copy hero-glass">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} className="folio-label"><span className="availability-dot" /> UI/UX & PRODUCT DESIGNER</motion.p>
          <h1><motion.span initial={reduced ? false : { y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}>Zahi Ammar<span className="hero-period">.</span></motion.span></h1>
          <motion.p className="hero-statement" initial={reduced ? false : { y: 35, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.2, delay: .15 }}>Making digital<br />feel <em>human.</em></motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: .4 }}>
            <p className="hero-description">Thoughtful products. Immersive worlds.<br />A little unexpected, always intentional.</p>
            <div className="hero-chips">{["Product design", "Design systems", "3D & game UI", "RTL / LTR"].map(c => <span key={c}>{c}</span>)}</div>
            <Magnetic><Button asChild size="lg" variant="primary"><a href="#work">Explore my work <ArrowDown /></a></Button></Magnetic>
          </motion.div>
        </div>
        <div className="hero-bottom"><span className="folio-label">BASED IN LEBANON · CREATING EVERYWHERE</span><a href="#work" className="scroll-link">SCROLL TO DISCOVER <ArrowDown size={15} /></a></div>
        <span className="hero-side-note" aria-hidden="true">PORTFOLIO / 2026</span>
      </section>
      <section id="work" className="folio-section work-section">
        <Reveal><div className="section-topline"><span className="folio-label">01 / SELECTED WORK</span><span className="folio-label">PRODUCTS WITH PURPOSE</span></div><h2>From the first <em>why,</em><br />to the final <em>wow.</em></h2></Reveal>
        <Reveal><article className="featured-project">
          <div className="project-heading"><div><span className="folio-label">FEATURED / PRODUCT DESIGN</span><h3>Elegance Moments</h3></div><span className="project-index">01</span></div>
          <div className="project-screen">{shot && <motion.img key={shot.name} src={shot.src} alt={`Elegance Moments watch business manager — ${shot.name}`} initial={reduced ? false : { opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5 }} loading="lazy" />}</div>
          <div className="project-meta"><p>A clear view of a complex business.<br /><span>Luxury watch inventory, workspaces & partner equity.</span></p><div className="shot-tabs" role="group" aria-label="Elegance Moments screens">{shots.map((s, index) => <Button key={s.name} variant={activeShot === index ? "primary" : "ghost"} size="sm" aria-pressed={activeShot === index} onClick={() => setActiveShot(index)}>{s.name}</Button>)}</div></div>
        </article></Reveal>
        <div className="project-list">{[{ name: "yallastudy.sa", kind: "Education · Bilingual experiences", url: "https://yallastudy.sa" }, { name: "nolo.sa", kind: "Commerce · Arabic-first design", url: "https://nolo.sa" }, { name: "mqdar.sa", kind: "Business · Digital platforms", url: "https://mqdar.sa" }].map((project, index) => <Reveal key={project.name}><a className="project-row" href={project.url} target="_blank" rel="noopener noreferrer"><span className="folio-label">0{index + 2}</span><h3>{project.name}</h3><span className="project-kind">{project.kind}</span><ArrowUpRight /></a></Reveal>)}</div>
      </section>
      <section id="cases" className="folio-section cases-section">
        <Reveal><div className="section-topline"><span className="folio-label">02 / MORE CASE STUDIES</span><span className="folio-label">MOBILE · WEB · GAMES</span></div><h2>Every product,<br />its own <em>world.</em></h2></Reveal>
        <div className="case-grid">{cases.map((c, index) => <Reveal key={c.name} delay={index * 70}><TiltCard className="case-card" style={{ ["--case-a" as string]: c.a, ["--case-b" as string]: c.b }}>
          <div className="case-visual" aria-hidden><span className="case-orb" /><span className="case-word">{c.mark}</span></div>
          <div className="case-body"><span className="folio-label">{c.kind}</span><h3>{c.name}</h3><p>{c.body}</p><ul>{c.tags.map(t => <li key={t}>{t}</li>)}</ul></div>
        </TiltCard></Reveal>)}</div>
        <Reveal><div className="process-strip">{[["Discover", "Interviews, audits and the real problem."], ["Define", "Flows, architecture and success metrics."], ["Design", "Systems, prototypes and motion."], ["Deliver", "Handoff, build support and iteration."]].map(([t, b], i) => <div key={t}><span className="folio-label">0{i + 1}</span><h3>{t}</h3><p>{b}</p></div>)}</div></Reveal>
      </section>
      <section id="about" className="folio-section about-section">
        <Reveal><span className="folio-label">03 / THE PERSON BEHIND THE PIXELS</span><h2>Equal parts <em>curiosity</em><br />and craft.</h2></Reveal>
        <div className="about-grid"><Reveal><p className="about-lead">I’m Zahi — a UI/UX & Product Designer connecting thoughtful interfaces with expressive, three-dimensional experiences.</p><p className="about-body">From adaptive learning products to game interfaces and bilingual platforms, I turn complex ideas into things people can actually enjoy using.</p><div className="experience-line"><span>4+</span><p>years turning ideas<br />into digital experiences</p></div></Reveal>
        <div className="skills-list">{[{ name: "Product & UX", body: "Research, user journeys, information architecture and end-to-end product thinking." }, { name: "Interface & systems", body: "Figma, scalable design systems, accessible interfaces and RTL / LTR experiences." }, { name: "3D & game experiences", body: "Blender, character art, spatial interfaces and game HUDs." }, { name: "Design to delivery", body: "Interactive prototypes, React, Tailwind and hands-on front-end building." }].map((skill, index) => <Reveal key={skill.name}><details open={index === 0} className="skill"><summary><span className="folio-label">0{index + 1}</span><h3>{skill.name}</h3><Plus /></summary><p>{skill.body}</p></details></Reveal>)}</div></div>
      </section>
      <section id="playground" className="playground-section">
        <div className="folio-section"><Reveal><div className="section-topline"><span className="folio-label">04 / BEYOND THE SCREEN</span><span className="folio-label">REAL-TIME 3D</span></div><h2>A different<br /><em>dimension.</em></h2><p className="playground-description">An exploration of light, material and movement.<br />The space where product design meets play.</p></Reveal></div>
        <SpatialShowcase scene="watch" size="xl" surface="plain" className="portfolio-spatial" label="Interactive gold watch study — rotate to explore its light and material" />
        <div className="spatial-caption"><span className="folio-label">STUDY 001 / TIME & MATERIAL</span><span>Interactive watch exploration · Elegance Moments</span></div>
        <div className="folio-section spatial-next"><Reveal><h3>Worlds in the making.</h3><p>Aetherborn, Gravewrought & character studies.<br />Game interfaces and Blender explorations.</p></Reveal><span className="folio-label">3D ART / SPATIAL UI / GAME HUD</span></div>
      </section>
      <section id="contact" className="folio-section contact-section"><Reveal><span className="folio-label">05 / A GOOD CONVERSATION IS A GOOD START</span><h2>Have something<br /><em>in mind?</em></h2><Magnetic><Button asChild size="lg"><a href="mailto:zahiammar56@gmail.com">Let’s make it happen <ArrowUpRight /></a></Button></Magnetic><a className="email-link" href="mailto:zahiammar56@gmail.com">zahiammar56@gmail.com <ArrowRight size={18} /></a></Reveal></section>
    </main>
    <footer className="portfolio-footer"><a className="wordmark" href="#top">zahi.</a><span>© {new Date().getFullYear()} Zahi Ammar</span><a href="#top">Back to top <ArrowUpRight size={15} /></a></footer>
    <FloatingGuide />
  </div>;
}
