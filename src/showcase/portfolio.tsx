import { useLanguage, LanguageProvider, LanguageSwitch } from "./language";
import * as React from "react";
import { WorldsGallery } from "./worlds-gallery";
import { ArrowUpRight, Menu, X, Plus } from "lucide-react";
import { Button, Mascot, Reveal, ScrollProgress, SpatialShowcase, forceFullMotion, type MascotMood } from "@/index";
import { Hero } from "./hero";
import { WorkStack, FigmaRoom } from "./work-sections";
import { SkillsUniverse, CvTimeline, LetsTalk } from "./more-sections";
import { ProcessTransition } from "./process-transition";

// The portfolio is built around its motion, so it plays on every device, even when the OS has animation effects turned off.
forceFullMotion();

const nav = [{ label: "Work", id: "work" }, { label: "Cases", id: "cases" }, { label: "Skills", id: "skills" }, { label: "CV", id: "cv" }, { label: "3D", id: "playground" }, { label: "Contact", id: "contact" }];

const projectStories = [
  { name: "Elegance Moments", category: "BUSINESS SOFTWARE", role: "Product & interface design", challenge: "Make a watch business understandable without losing the detail: stock, ownership, costs and the profit owed to each partner.", approach: "Separate workspaces, inventory and partner views, with a clear dashboard hierarchy and consistent light and dark interfaces.", delivery: "Workspace selection, inventory tables, partner totals, per-watch profit breakdowns and dashboard screens.", focus: "Data-dense interfaces · Financial clarity · Light / dark" },
  { name: "Adapt+ / Silicabook", category: "INCLUSIVE EDUCATION", role: "Co-founder & Lead Product / UI/UX Designer", challenge: "Turn static textbooks, PDFs and images into personal learning experiences for neurodiverse and special-needs students.", approach: "Map discovery, user journeys and information architecture around cognitive load, high-contrast typography and customizable visual templates.", delivery: "High-fidelity learning flows, analytical dashboards, admin portals and collaboration on React, TypeScript and Tailwind front-end execution.", focus: "WCAG 2.2 AA · Accessible learning · End-to-end UX" },
  { name: "GameDev Campus", category: "LEARNING & COMMUNITY", role: "Co-founder & Lead Product Designer", challenge: "Connect learning game development with the practical experience of working on a project.", approach: "Use competitive UX audits to shape learning paths, gamified student dashboards and Questboard, a client-simulated project management interface.", delivery: "A comprehensive Figma design system integrated into front-end production, plus hands-on UI/UX and product workshops for university teams.", focus: "Gamification · Questboard · Design-to-code" },
  { name: "82-0 / NextPlay", category: "MOBILE PRODUCT", role: "Product UI/UX & Brand Designer", challenge: "Take a mobile product from its first research questions to a coherent identity and launch-ready experience.", approach: "Own user interviews, UX research, interaction mapping, visual identity and a custom UI component library; present design rationale to engineering and product leads.", delivery: "Interactive prototypes, responsive specifications and launch marketing collateral for the mobile platform shipped on the Amazon Appstore.", focus: "0-to-1 product · Brand identity · Mobile interactions" },
  { name: "Aetherborn", category: "GAME UI & 3D", role: "Game UI/UX & 3D Visual Designer · IncuGameCon Studios", challenge: "Make in-game information readable while preserving the atmosphere and respecting real-time engine constraints.", approach: "Align HUD hierarchy and usability with Blender environmental look-development, balancing the interface with the game world.", delivery: "In-game UI/UX systems, heads-up display layouts and 3D environmental look-development assets. Contract: January to July 2026.", focus: "HUD systems · Blender · Spatial hierarchy" },
  { name: "Saudi storefronts & growth", category: "BILINGUAL WEB", role: "Freelance UI/UX, Product & Growth Marketing", challenge: "Bring Arabic-first shopping and acquisition experiences together across nolo.sa, mqdar.sa and yallastudy.sa.", approach: "Create RTL / LTR interface systems and responsive Figma libraries. For yallastudy.sa, plan and optimize TikTok and Snapchat acquisition campaigns.", delivery: "Storefront design, component libraries, audience targeting, ad creative testing, budget allocation and conversion-focused campaign optimization.", focus: "Arabic RTL · E-commerce · Paid social" },
];

const guideStops: Record<string, { mood: MascotMood; say: string }> = {
  top: { mood: "happy", say: "Hey, I’m Zahi! Paint my photo with your cursor ✦" },
  work: { mood: "curious", say: "Real products, real customers." },
  cases: { mood: "excited", say: "Welcome to my Figma, keep scrolling!" },
  about: { mood: "idle", say: "4+ years of turning ideas into products." },
  playground: { mood: "curious", say: "Drag the watch, it shows the real time." },
  skills: { mood: "excited", say: "Hover a skill and watch it orbit!" },
  cv: { mood: "happy", say: "Grab my CV, it’s one click." },
  contact: { mood: "excited", say: "Let’s build something together!" },
};

/** Pixel-art speech bubble, drawn on a 12x10 grid so it matches Pixel Zahi's sprite. */
const PIXEL_BUBBLE = [
  "..########..",
  ".##########.",
  "############",
  "############",
  "############",
  "############",
  ".##########.",
  "..#####.....",
  "..###.......",
  "..##........",
];

function PixelTalkIcon({ size = 13 }: { size?: number }) {
  const { t: translate } = useLanguage();
  return <svg className="guide-cta-icon" width={size} height={size} viewBox="0 0 12 10" fill="currentColor" aria-hidden="true" focusable="false" shapeRendering="crispEdges">
    {PIXEL_BUBBLE.flatMap((row, y) => [...row].map((cell, x) => cell === "#" ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} /> : null))}
  </svg>;
}

/** Pixel Zahi keeps one corner of the screen and only reacts when there is a reason to:
 *  he hops and speaks when a new section arrives or when he is tapped, then settles.
 *  The "Let's talk" button surfaces once the visitor stops scrolling. */
function FloatingGuide() {
  const { t: translate } = useLanguage();
  const [id, setId] = React.useState("top");
  const [sleepy, setSleepy] = React.useState(false);
  const [atContact, setAtContact] = React.useState(false);
  const [ctaReady, setCtaReady] = React.useState(false);
  const [poke, setPoke] = React.useState(0);
  const [lively, setLively] = React.useState(true);
  React.useEffect(() => {
    const els = Object.keys(guideStops).map(k => document.getElementById(k)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) setId(e.target.id); }), { rootMargin: "-45% 0px -45% 0px" });
    els.forEach(el => io.observe(el));
    const contact = document.getElementById("contact");
    const cio = new IntersectionObserver(entries => entries.forEach(e => setAtContact(e.isIntersecting)), { rootMargin: "-25% 0px -25% 0px" });
    if (contact) cio.observe(contact);
    let idle: ReturnType<typeof setTimeout>;
    let cta: ReturnType<typeof setTimeout>;
    const wake = () => {
      setSleepy(false);
      setCtaReady(false);
      clearTimeout(idle); clearTimeout(cta);
      idle = setTimeout(() => setSleepy(true), 9000);
      cta = setTimeout(() => setCtaReady(true), 1700);
    };
    wake(); window.addEventListener("scroll", wake, { passive: true });
    return () => { io.disconnect(); cio.disconnect(); window.removeEventListener("scroll", wake); clearTimeout(idle); clearTimeout(cta); };
  }, []);
  // A new section or a tap makes him lively for a moment; afterwards he just watches.
  React.useEffect(() => {
    setLively(true);
    const calm = setTimeout(() => setLively(false), 5500);
    return () => clearTimeout(calm);
  }, [id, poke]);
  const stop = guideStops[id] ?? { mood: "happy" as const, say: "Hey, I’m Zahi! Paint my photo with your cursor ✦" };
  const turn = `${id}-${poke}`;
  return <div className="floating-guide" data-stop={id}>
    <div key={`${turn}-${sleepy}`} className="guide-bubble" role="status">{translate(sleepy ? "zzz… scroll to wake me" : stop.say)}</div>
    <button key={turn} type="button" className="guide-body" aria-label={translate("Pixel Zahi, the portfolio guide. Tap for a tip")} onClick={() => { setSleepy(false); setPoke(n => n + 1); }}>
      <Mascot mood={sleepy ? "sleepy" : lively ? stop.mood : "idle"} size="lg" className="guide-sprite" />
    </button>
    {!atContact && ctaReady && <a className="guide-cta" href="#contact"><PixelTalkIcon />{translate("Let’s talk")}</a>}
  </div>;
}

/** Measured hairline with a pixel gem, used between the 3D studies instead of card frames. */
function StudyDivider({ index, label }: { index: string; label: string }) {
  const { t: translate } = useLanguage();
  return <div className="study-divider" role="separator" aria-label={`Study ${index}, ${label}`}>
    <span className="study-divider-tag">{index}</span>
    <span className="study-divider-rule" />
    <span className="study-divider-gem" aria-hidden><i /><i /><i /><i /><i /></span>
    <span className="study-divider-rule" data-end />
    <span className="study-divider-tag">{translate(label)}</span>
  </div>;
}

function PortfolioContent() {
  const { t: translate, language } = useLanguage();
  const [menu, setMenu] = React.useState(false);
  React.useEffect(() => { document.documentElement.classList.remove("dark"); }, []);
  return <div className="portfolio" data-language={language} dir={language === "ar" ? "rtl" : "ltr"}>
    <ScrollProgress />
    <header className="portfolio-header">
      <a href="#top" className="wordmark" aria-label={translate("Zahi Ammar, home")}>za<span>h</span>i.</a>
      <nav className="desktop-nav" aria-label={translate("Main navigation")}>{nav.map(item => <a key={item.id} href={`#${item.id}`}>{translate(item.label)}</a>)}</nav>
      <div className="header-actions"><LanguageSwitch /><Button asChild variant="outline" className="desktop-contact"><a href="#contact">{translate("Let’s talk")}{" "}<ArrowUpRight /></a></Button>
      <Button variant="ghost" size="icon" className="mobile-menu" aria-label={translate(menu ? "Close navigation" : "Open navigation")} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</Button></div>
      {menu && <nav className="mobile-nav" aria-label={translate("Mobile navigation")}>{nav.map(item => <a key={item.id} href={`#${item.id}`} onClick={() => setMenu(false)}>{translate(item.label)}<ArrowUpRight /></a>)}<a href="#contact" onClick={() => setMenu(false)}>{translate("Let’s talk")}{" "}<ArrowUpRight /></a></nav>}
    </header>
    <main>
      <Hero />
      <WorkStack />
      <FigmaRoom />
      <section className="folio-section project-stories" aria-labelledby="stories-title">
        <Reveal><span className="folio-label">{translate("BEHIND THE FINISHED SCREENS")}</span><h2 id="stories-title">{translate("The thinking.")}<br /><em>{translate("The making.")}</em></h2><p className="stories-intro">{translate("Different products, different constraints. Here’s where I contributed, the problems I worked on and what I delivered.")}</p></Reveal>
        <div className="stories-list">{projectStories.map((story, i) => <Reveal key={story.name} delay={i * 40}><details className="project-story" open={i === 0}>
          <summary><span className="folio-label">0{i + 1}</span><div><span className="folio-label">{translate(story.category)}</span><h3>{translate(story.name)}</h3></div><Plus aria-hidden="true" /></summary>
          <div className="story-content"><p className="story-role">{translate(story.role)}</p><dl><div><dt>{translate("The challenge")}</dt><dd>{translate(story.challenge)}</dd></div><div><dt>{translate("My approach")}</dt><dd>{translate(story.approach)}</dd></div><div><dt>{translate("What I delivered")}</dt><dd>{translate(story.delivery)}</dd></div></dl><p className="story-focus">{translate(story.focus)}</p></div>
        </details></Reveal>)}</div>
      </section>
      <ProcessTransition />
      <section id="design-process" className="folio-section cases-section">
        <Reveal><div className="process-strip">{[[translate("Discover"), translate("User interviews, competitive research, heuristic evaluations and accessibility audits to understand the problem before choosing the interface.")], [translate("Define"), translate("User journeys, information architecture and interaction maps that turn research into clear flows and a shared product direction.")], [translate("Design"), translate("Wireframes, high-fidelity prototypes and scalable Figma systems to test the experience, including Arabic RTL and accessible states.")], [translate("Deliver"), translate("Developer-ready specifications, production component libraries and hands-on front-end collaboration to carry the design through to launch.")]].map(([t, b], i) => <div key={t}><span className="folio-label">0{i + 1}</span><h3>{translate(t)}</h3><p>{translate(b)}</p></div>)}</div></Reveal>
      </section>
      <section id="about" className="folio-section about-section">
        <Reveal><span className="folio-label">{translate("03 / THE PERSON BEHIND THE PIXELS")}</span><h2>{translate("Equal parts")}{" "}<em>{translate("curiosity")}</em><br />{translate("and craft.")}</h2></Reveal>
        <div className="about-grid"><Reveal><p className="about-lead">{translate("I’m Zahi, a Lebanon-based UI/UX & Product Designer connecting thoughtful interfaces with expressive, three-dimensional experiences.")}</p><p className="about-body">{translate("My background in Computer Science connects user-centered research with hands-on front-end execution. I work across SaaS platforms, inclusive education, mobile products, game interfaces and bilingual storefronts.")}</p><p className="about-body">{translate("As a co-founder at Silicabook and GameDev Campus, I’ve helped shape products from discovery to delivery. I also mentor university teams through practical UI/UX and product development workshops.")}</p><div className="experience-line"><span>4+</span><p>{translate("years turning ideas")}<br />{translate("into digital experiences")}</p></div><p className="about-body">{translate("Away from the screen: chess, and the same curiosity about how small decisions change the whole game.")}</p></Reveal>
        <div className="skills-list">{[{ name: translate("Product & UX"), body: translate("Research, user journeys, information architecture and end-to-end product thinking.") }, { name: translate("Interface & systems"), body: translate("Figma, scalable design systems, accessible interfaces and RTL / LTR experiences.") }, { name: translate("3D & game experiences"), body: translate("Blender, character art, spatial interfaces and game HUDs.") }, { name: translate("Design to delivery"), body: translate("Interactive prototypes, React, Tailwind and hands-on front-end building.") }].map((skill, index) => <Reveal key={skill.name}><details open={index === 0} className="skill"><summary><span className="folio-label">0{index + 1}</span><h3>{translate(skill.name)}</h3><Plus /></summary><p>{translate(skill.body)}</p></details></Reveal>)}</div></div>
      </section>
      <section id="playground" className="playground-section">
        <div className="folio-section"><Reveal><div className="section-topline"><span className="folio-label">{translate("04 / BEYOND THE SCREEN")}</span><span className="folio-label">{translate("REAL-TIME 3D")}</span></div><h2>{translate("A different")}<br /><em>{translate("dimension.")}</em></h2><p className="playground-description">{translate("An exploration of light, material and movement.")}<br />{translate("The space where product design meets play.")}</p></Reveal></div>
        <SpatialShowcase interactionHint={translate("Drag to rotate")} scene="watch" size="xl" surface="plain" className="portfolio-spatial" label={translate("Interactive gold watch study: rotate to explore its light and material")} />
        <div className="spatial-caption"><span className="folio-label">{translate("STUDY 001 / TIME & MATERIAL")}</span><span>{translate("Interactive watch exploration · Elegance Moments")}</span></div>
        <div className="spatial-studies">
          <StudyDivider index="002" label={translate("Game art")} />
          <Reveal><article className="spatial-study"><SpatialShowcase interactionHint={translate("Drag to rotate")} scene="game" size="lg" surface="plain" className="spatial-study-canvas" label={translate("Interactive Aetherborn game relic: a rune-lit sword with scratched metal, carved stone and a wrapped grip")} /><div className="spatial-study-copy"><span className="folio-label">{translate("STUDY 002 / AETHERBORN RELIC")}</span><h3>{translate("Forged for another world.")}</h3><p>{translate("Rune light, brushed steel, carved obsidian and a wrapped grip. A game artifact built to be explored from every angle.")}</p></div></article></Reveal>
          <StudyDivider index="003" label={translate("Product film")} />
          <Reveal><article className="spatial-study" data-flip><SpatialShowcase interactionHint={translate("Drag to rotate")} scene="product" size="lg" surface="plain" className="spatial-study-canvas" label={translate("Interactive perfume motion-ad study: thick clear glass, amber liquid, a polished gold cap and a printed label")} /><div className="spatial-study-copy"><span className="folio-label">{translate("STUDY 003 / SCENT IN MOTION")}</span><h3>{translate("A product, ready for its close-up.")}</h3><p>{translate("Heavy clear glass, amber liquid, a polished cap and a printed label on honed stone. A motion-ad study shaped by light and material.")}</p></div></article></Reveal>
          <StudyDivider index="004" label={translate("Worlds")} />
        </div>
        <div className="folio-section spatial-next"><Reveal><h3>{translate("Worlds in the making.")}</h3><p>{translate("Aetherborn, Gravewrought & character studies.")}<br />{translate("Game interfaces and Blender explorations.")}</p></Reveal><span className="folio-label">{translate("3D ART / SPATIAL UI / GAME HUD")}</span></div>
        <WorldsGallery />
      </section>
      <SkillsUniverse />
      <CvTimeline />
      <LetsTalk />
    </main>
    <footer className="portfolio-footer"><a className="wordmark" href="#top">zahi.</a><span>© {new Date().getFullYear()}{" "}{translate("Zahi Ammar")}</span><a href="#top">{translate("Back to top")}{" "}<ArrowUpRight size={15} /></a></footer>
    <FloatingGuide />
  </div>;
}

export function Portfolio() { return <LanguageProvider><PortfolioContent /></LanguageProvider>; }
