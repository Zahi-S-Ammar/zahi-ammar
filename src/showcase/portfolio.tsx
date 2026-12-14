import * as React from "react";
import { ArrowDown, ArrowUpRight, ArrowRight, Menu, X, Plus } from "lucide-react";
import { Button, Magnetic, Mascot, Reveal, ScrollProgress, SpatialShowcase, type MascotMood } from "@/index";
import { Hero } from "./hero";
import { WorkStack, FigmaRoom } from "./work-sections";

const nav = [{ label: "Work", id: "work" }, { label: "Cases", id: "cases" }, { label: "About", id: "about" }, { label: "3D playground", id: "playground" }];

const guideStops: Record<string, { x: number; mood: MascotMood; say: string }> = {
  top: { x: 82, mood: "happy", say: "Hey, I’m Zahi! Paint my photo with your cursor ✦" },
  work: { x: 6, mood: "curious", say: "This watch system runs a whole business." },
  cases: { x: 80, mood: "excited", say: "Welcome to my Figma — keep scrolling!" },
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

export function Portfolio() {
  const [menu, setMenu] = React.useState(false);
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
      <Hero />
      <WorkStack />
      <FigmaRoom />
      <section className="folio-section cases-section">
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
