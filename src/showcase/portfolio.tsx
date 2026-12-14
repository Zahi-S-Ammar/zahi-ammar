import * as React from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight, ArrowRight, Menu, X, Plus } from "lucide-react";
import { Button, Magnetic, Reveal, ScrollProgress, ScrollMascot, SpatialShowcase, useReducedMotion } from "@/index";
import portrait from "@/assets/photography/zahi-portrait.jpg";
import dashboard from "@/assets/work/elegance_dashboard.png.asset.json";
import partners from "@/assets/work/elegance_partners.png.asset.json";
import workspaces from "@/assets/work/elegance_workspaces.png.asset.json";

const nav = [{ label: "Work", id: "work" }, { label: "About", id: "about" }, { label: "3D playground", id: "playground" }];

function Portrait() {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [hovered, setHovered] = React.useState(false);
  const [point, setPoint] = React.useState({ x: 640, y: 700 });
  const [radius, setRadius] = React.useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 100]);
  React.useEffect(() => scrollYProgress.on("change", (value) => setRadius(Math.max(0, value) * 2100)), [scrollYProgress]);
  return <motion.div ref={ref} className="portrait-stage" style={{ y }} onPointerEnter={() => setHovered(true)} onPointerLeave={() => setHovered(false)} onPointerMove={(event) => {
    const box = event.currentTarget.getBoundingClientRect();
    setPoint({ x: (event.clientX - box.left) / box.width * 1282, y: (event.clientY - box.top) / box.height * 1920 });
  }}>
    <svg viewBox="0 0 1282 1920" role="img" aria-label="Zahi Ammar — an ink-stroke portrait revealing his real photograph" className="portrait-art">
      <defs>
        <filter id="portrait-ink" colorInterpolationFilters="sRGB">
          <feColorMatrix type="saturate" values="0" />
          <feConvolveMatrix order="3" kernelMatrix="-1 -1 -1 -1 8 -1 -1 -1 -1" divisor="1" bias="0" />
          <feComponentTransfer><feFuncA type="linear" slope="2.8" /></feComponentTransfer>
          <feColorMatrix values="0 0 0 0 .25 0 0 0 0 .29 0 0 0 0 .25 3 3 3 0 0" />
        </filter>
        <mask id="portrait-brush">{Array.from({ length: 19 }, (_, index) => <path key={index} d={`M ${340 + index * 32} ${270 + Math.sin(index * 1.7) * 100} Q ${310 + index * 34} 850 ${300 + index * 34} ${1580 + Math.cos(index * 1.6) * 90}`} fill="none" stroke="white" strokeWidth="44" strokeLinecap="round" />)}</mask>
        <mask id="photo-reveal"><motion.circle cx={point.x} cy={point.y} fill="white" animate={{ r: reduced || hovered ? 2300 : radius }} transition={{ duration: reduced ? 0 : 1.25, ease: [0.22, 1, 0.36, 1] }} /></mask>
      </defs>
      <g mask="url(#portrait-brush)">
        <image href={portrait} width="1282" height="1920" opacity="0.2" className="portrait-wash" />
        <image href={portrait} width="1282" height="1920" filter="url(#portrait-ink)" opacity="0.85" />
        <image href={portrait} width="1282" height="1920" mask="url(#photo-reveal)" />
      </g>
    </svg>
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
        <div className="hero-copy">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} className="folio-label"><span className="availability-dot" /> UI/UX & PRODUCT DESIGNER</motion.p>
          <h1><motion.span initial={reduced ? false : { y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}>Zahi Ammar<span className="hero-period">.</span></motion.span></h1>
          <motion.p className="hero-statement" initial={reduced ? false : { y: 35, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.2, delay: .15 }}>Making digital<br />feel <em>human.</em></motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: .4 }}>
            <p className="hero-description">Thoughtful products. Immersive worlds.<br />A little unexpected, always intentional.</p>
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
      <section id="about" className="folio-section about-section">
        <Reveal><span className="folio-label">02 / THE PERSON BEHIND THE PIXELS</span><h2>Equal parts <em>curiosity</em><br />and craft.</h2></Reveal>
        <div className="about-grid"><Reveal><p className="about-lead">I’m Zahi — a UI/UX & Product Designer connecting thoughtful interfaces with expressive, three-dimensional experiences.</p><p className="about-body">From AI-native learning products to game interfaces and bilingual platforms, I turn complex ideas into things people can actually enjoy using.</p><div className="experience-line"><span>4+</span><p>years turning ideas<br />into digital experiences</p></div></Reveal>
        <div className="skills-list">{[{ name: "Product & UX", body: "Research, user journeys, information architecture and end-to-end product thinking." }, { name: "Interface & systems", body: "Figma, scalable design systems, accessible interfaces and RTL / LTR experiences." }, { name: "3D & game experiences", body: "Blender, character art, spatial interfaces and game HUDs." }, { name: "Design to delivery", body: "Interactive prototypes, React, Tailwind and AI-assisted product building." }].map((skill, index) => <Reveal key={skill.name}><details open={index === 0} className="skill"><summary><span className="folio-label">0{index + 1}</span><h3>{skill.name}</h3><Plus /></summary><p>{skill.body}</p></details></Reveal>)}</div></div>
      </section>
      <section id="playground" className="playground-section">
        <div className="folio-section"><Reveal><div className="section-topline"><span className="folio-label">03 / BEYOND THE SCREEN</span><span className="folio-label">REAL-TIME 3D</span></div><h2>A different<br /><em>dimension.</em></h2><p className="playground-description">An exploration of light, material and movement.<br />The space where product design meets play.</p></Reveal></div>
        <SpatialShowcase scene="watch" size="xl" surface="plain" className="portfolio-spatial" label="Interactive gold watch study — rotate to explore its light and material" />
        <div className="spatial-caption"><span className="folio-label">STUDY 001 / TIME & MATERIAL</span><span>Interactive watch exploration · Elegance Moments</span></div>
        <div className="folio-section spatial-next"><Reveal><h3>Worlds in the making.</h3><p>Aetherborn, Gravewrought & character studies.<br />Game interfaces and Blender explorations.</p></Reveal><span className="folio-label">3D ART / SPATIAL UI / GAME HUD</span></div>
      </section>
      <section id="contact" className="folio-section contact-section"><Reveal><span className="folio-label">04 / A GOOD CONVERSATION IS A GOOD START</span><h2>Have something<br /><em>in mind?</em></h2><Magnetic><Button asChild size="lg"><a href="mailto:zahiammar56@gmail.com">Let’s make it happen <ArrowUpRight /></a></Button></Magnetic><a className="email-link" href="mailto:zahiammar56@gmail.com">zahiammar56@gmail.com <ArrowRight size={18} /></a></Reveal></section>
    </main>
    <footer className="portfolio-footer"><a className="wordmark" href="#top">zahi.</a><span>© {new Date().getFullYear()} Zahi Ammar</span><a href="#top">Back to top <ArrowUpRight size={15} /></a></footer>
    <ScrollMascot className="hidden xl:block" messages={[[0, "Hey, I’m Zahi!"], [.3, "Made with care."], [.6, "A little more depth."], [.9, "Let’s create!"]]} />
  </div>;
}
