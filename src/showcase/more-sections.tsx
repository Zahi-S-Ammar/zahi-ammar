import { useLanguage } from "./language";
import * as React from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform, AnimatePresence } from "motion/react";
import { ArrowUpRight, Copy, Check, Download, Phone, Linkedin, Mail, MessageCircle } from "lucide-react";
import { useReducedMotion } from "@/index";
import cv from "@/assets/work/zahi_ammar_cv.pdf.asset.json";

const ease = [0.22, 1, 0.36, 1] as const;

const skillPractice = [
  { title: "Find the right problem.", body: "I connect interviews, competitive audits and usability testing to user flows and information architecture. The aim is a product direction grounded in how people actually use it.", outputs: "Research insights · Journey maps · Wireframes · Interactive prototypes", work: "Applied at Adapt+, NextPlay and Pixel Company." },
  { title: "Make the system hold together.", body: "I build Figma libraries with design tokens, multi-state variants and responsive auto-layout. Accessibility and Arabic RTL / LTR structure are part of the system, not finishing touches.", outputs: "Component libraries · Accessible states · Bilingual layouts · Handoff specifications", work: "Applied at GameDev Campus, Adapt+ and Saudi storefronts." },
  { title: "Give the interface another dimension.", body: "I work with Blender modeling, shaders and environmental look-development, alongside typography and brand identity. In game interfaces, hierarchy must remain readable within real-time constraints.", outputs: "HUD layouts · Spatial assets · Material studies · Visual identity", work: "Applied at Aetherborn and personal 3D explorations." },
  { title: "Stay involved after the prototype.", body: "My Computer Science background helps me collaborate directly on React, Next.js, TypeScript and Tailwind execution, with clear responsive specifications for engineering teams.", outputs: "Design-to-code systems · Front-end collaboration · Production specifications", work: "Applied at Adapt+ and GameDev Campus." },
  { title: "Connect the product to its audience.", body: "For yallastudy.sa, I planned and optimized TikTok and Snapchat campaigns, combining audience targeting, creative testing and budget allocation with conversion-focused design.", outputs: "Campaign planning · Audience targeting · Creative tests · Optimization", work: "Applied to yallastudy.sa paid social acquisition." },
];

/* ---------------- Skills: orbit universe ---------------- */
const skillSets = [
  { name: "Product & UX", glyph: "◎", tone: "oklch(0.58 0.1 75)", blurb: "From the first interview to the final flow.", tools: ["User research", "Interviews", "Information architecture", "Journey mapping", "Usability testing", "Heuristic audits", "Wireframing", "Gamification UX"] },
  { name: "UI & Systems", glyph: "▦", tone: "oklch(0.55 0.12 250)", blurb: "Systems that scale, pixels that stay sharp.", tools: ["Figma", "Design tokens", "Auto layout", "Variants", "WCAG 2.2 AA", "RTL / LTR", "Responsive UI", "Sketch", "Adobe XD"] },
  { name: "3D & Motion", glyph: "◆", tone: "oklch(0.55 0.13 300)", blurb: "Depth, light and movement with purpose.", tools: ["Blender", "Shaders", "Spatial UI", "Game HUD", "Photoshop", "Illustrator", "InDesign", "CapCut Pro", "Brand identity"] },
  { name: "Front-end", glyph: "</>", tone: "oklch(0.52 0.12 160)", blurb: "I design it, and I can build it.", tools: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML / CSS", "Node.js", "Python", "Supabase", "Git"] },
  { name: "Growth", glyph: "↗", tone: "oklch(0.6 0.15 30)", blurb: "Products people find, not just use.", tools: ["TikTok Ads", "Snapchat Ads", "Paid social", "Audience targeting", "Creative testing", "Lead generation", "Campaign optimization"] },
];

export function SkillsUniverse() {
  const { t: translate } = useLanguage();
  const [active, setActive] = React.useState(0);
  const reduced = useReducedMotion();
  const mx = useMotionValue(0), my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-.5, .5], reduced ? [0, 0] : [14, -14]), { stiffness: 80, damping: 16 });
  const ry = useSpring(useTransform(mx, [-.5, .5], reduced ? [0, 0] : [-18, 18]), { stiffness: 80, damping: 16 });
  const set = skillSets[active] ?? skillSets[0];
  const practice = skillPractice[active] ?? skillPractice[0];
  if (!set || !practice) return null;
  return <section id="skills" className="sk">
    <div className="sk-head">
      <motion.span className="folio-label" initial={{ opacity: 0, x: 60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 1, ease }}>{translate("03 / WHAT I BRING")}</motion.span>
      <motion.h2 initial={{ opacity: 0, x: 120 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 1.2, ease }}>{translate("A universe of")}{" "}<em>{translate("skills.")}</em></motion.h2>
    </div>
    <div className="sk-body">
      <div className="sk-list" role="tablist" aria-label={translate("Skill areas")}>
        {skillSets.map((s, i) => <motion.button key={s.name} role="tab" aria-selected={i === active} className="sk-tab" data-on={i === active || undefined} style={{ ["--tone" as string]: s.tone }}
          onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}
          initial={{ opacity: 0, x: 80 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: .9, delay: i * .08, ease }}>
          <span className="sk-num">0{i + 1}</span><span className="sk-name">{translate(s.name)}</span><span className="sk-count">{s.tools.length}</span>
        </motion.button>)}
      </div>
      <div className="sk-stage" style={{ ["--tone" as string]: set.tone }} onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width - .5); my.set((e.clientY - r.top) / r.height - .5); }} onPointerLeave={() => { mx.set(0); my.set(0); }}>
        <motion.div className="sk-orbit" style={{ rotateX: rx, rotateY: ry }}>
          <span className="sk-ring r1" /><span className="sk-ring r2" /><span className="sk-ring r3" />
          <AnimatePresence mode="popLayout">
            <motion.div key={set.name} className="sk-core" initial={{ scale: .4, opacity: 0, rotate: -40 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} exit={{ scale: .4, opacity: 0, rotate: 40 }} transition={{ duration: .7, ease }}>
              <b>{set.glyph}</b><span>{translate(set.name)}</span>
            </motion.div>
          </AnimatePresence>
          <div className="sk-spin" data-still={reduced || undefined}>
            {set.tools.map((t, i) => { const a = (i / set.tools.length) * Math.PI * 2, rr = i % 2 ? 41 : 33;
              return <motion.span key={set.name + t} className="sk-chip" style={{ left: `${50 + Math.cos(a) * rr}%`, top: `${50 + Math.sin(a) * rr}%` }}
                initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .6, delay: i * .05, ease }}><span>{translate(t)}</span></motion.span>; })}
          </div>
        </motion.div>
        <p className="sk-blurb">{translate(set.blurb)}</p>
      </div>
    </div>
    <div className="sk-practice" aria-live="polite"><span className="folio-label">{translate("IN PRACTICE /")}{" "}{translate(set.name)}</span><h3>{translate(practice.title)}</h3><p>{translate(practice.body)}</p><dl><div><dt>{translate("What I bring")}</dt><dd>{translate(practice.outputs)}</dd></div><div><dt>{translate("Where it shows up")}</dt><dd>{translate(practice.work)}</dd></div></dl></div>
  </section>;
}

/* ---------------- CV: scroll-drawn timeline ---------------- */
const timeline = [
  { when: "Mar 2025 to Present", role: "Freelance Senior UI/UX & Product Designer", where: "Independent", body: "Worked on 10+ projects across web applications, B2B SaaS tools and storefronts, from research and wireframing to UI design and delivery. Built scalable Figma libraries for Arabic RTL / LTR and managed TikTok and Snapchat acquisition campaigns for yallastudy.sa." },
  { when: "Co-founder", role: "Lead Product / UI/UX Designer", where: "Silicabook · Adapt+", body: "Turned static textbooks into accessible, personal lessons. WCAG 2.2 AA for neurodiverse and special-needs students." },
  { when: "Co-founder", role: "Lead Product Designer", where: "GameDev Campus", body: "Gamified learning paths, student dashboards and the Questboard project simulator, with a design system wired into production." },
  { when: "Jan to Jul 2026", role: "Game UI/UX & 3D Visual Designer", where: "Aetherborn · IncuGameCon Studios", body: "In-game HUD systems and Blender look-development aligned with real-time engine limits." },
  { when: "Product", role: "Product UI/UX & Brand Designer", where: "NextPlay · 82-0", body: "0-to-1 mobile product shipped on the Amazon Appstore, covering research, identity and the full component library." },
  { when: "Oct to Nov 2024", role: "UX/UI Designer (Trainee)", where: "Pixel Company", body: "Research, usability testing and accessibility audits for mobile and web prototypes." },
];
const education = ["B.Sc. Computer Science, Arab Open University, graduated 2026", "Full-Stack Web Engineering Bootcamp, Arab Open University, 6-month intensive program"];
const certifications = ["Design User Experiences with Figma, LinkedIn Learning", "Digital Heroes Programme & Diploma, PwC Middle East / Kubicle", "Building Dashboards & Data Visualizations in Power BI, Kubicle", "Project Management Program, INJAZ Al-Arab × PMI", "Certified Scout Trainer (3 Beads Wood Badge), Lebanese Scout Association / Arab Scout Federation"];

export function CvTimeline() {
  const { t: translate } = useLanguage();
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const line = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });
  return <section id="cv" className="cv">
    <div className="cv-side">
      <motion.span className="folio-label" initial={{ opacity: 0, x: 60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 1, ease }}>{translate("04 / CURRICULUM VITAE")}</motion.span>
      <motion.h2 initial={{ opacity: 0, x: 100 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 1.2, ease }}>{translate("The road")}{" "}<em>{translate("so far.")}</em></motion.h2>
      <div className="cv-stats">{[["4+", translate("years")], ["10+", translate("projects")], ["2", translate("co-founded")]].map(([n, l]) => <div key={l}><b>{n}</b><span>{translate(l)}</span></div>)}</div>
      <a className="cv-download" href={cv.url} download="Zahi_Ammar_CV.pdf" target="_blank" rel="noopener noreferrer"><Download size={18} />{" "}{translate("Download my CV")}</a>
      <h3 className="cv-subheading">{translate("Education")}</h3><ul className="cv-edu">{education.map(e => <li key={e}>{translate(e)}</li>)}</ul>
      <details className="cv-certifications"><summary>{translate("Certifications & training")}{" "}<span>+</span></summary><ul className="cv-edu">{certifications.map(e => <li key={e}>{translate(e)}</li>)}</ul></details>
    </div>
    <div className="cv-track" ref={ref}>
      <motion.span className="cv-line" style={{ scaleY: line }} />
      {timeline.map((t, i) => <motion.article key={t.role + t.where} className="cv-item" initial={{ opacity: 0, x: 140 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: 1, ease }}>
        <span className="cv-dot" /><span className="cv-when">{translate(t.when)}</span><h3>{translate(t.role)}</h3><p className="cv-where">{translate(t.where)}</p><p>{translate(t.body)}</p>
        <span className="cv-n">0{i + 1}</span>
      </motion.article>)}
    </div>
  </section>;
}

/* ---------------- Let's talk ---------------- */
export function LetsTalk() {
  const { t: translate } = useLanguage();
  const [copied, setCopied] = React.useState(false);
  const [time, setTime] = React.useState("");
  const reduced = useReducedMotion();
  const mx = useMotionValue(0), my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 60, damping: 14 }), y = useSpring(my, { stiffness: 60, damping: 14 });
  const ref = React.useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const leftX = useTransform(scrollYProgress, [0, 1], ["-30%", "0%"]);
  const rightX = useTransform(scrollYProgress, [0, 1], ["30%", "0%"]);
  React.useEffect(() => {
    const f = () => setTime(new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Beirut", hour: "2-digit", minute: "2-digit" }).format(new Date()));
    f(); const id = setInterval(f, 30000); return () => clearInterval(id);
  }, []);
  const copy = async () => { try { await navigator.clipboard.writeText("zahiammar56@gmail.com"); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* clipboard blocked */ } };
  return <section id="contact" ref={ref} className="talk" onPointerMove={e => { if (reduced) return; const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left - r.width / 2) * .06); my.set((e.clientY - r.top - r.height / 2) * .06); }} onPointerLeave={() => { mx.set(0); my.set(0); }}>
    <span className="folio-label talk-label">{translate("05 / A GOOD CONVERSATION IS A GOOD START")}</span>
    <motion.div className="talk-giant" style={{ x, y }} aria-hidden>
      <motion.span style={reduced ? undefined : { x: leftX }}>{translate("Let’s")}</motion.span>
      <motion.span style={reduced ? undefined : { x: rightX }}><em>{translate("talk.")}</em></motion.span>
    </motion.div>
    <h2 className="sr-only">{translate("Let’s talk")}</h2>
    <div className="talk-brief"><p>{translate("A new product, a complex interface or a team looking for a hands-on designer? I’d love to hear what you’re working on.")}</p><div><span className="folio-label">{translate("A GOOD FIRST MESSAGE")}</span><p>{translate("Tell me about your product, the problem you want to solve and your timeline. Share a link or a few screens if you have them.")}</p></div></div>
    <div className="talk-grid">
      <a className="talk-card main" href="mailto:zahiammar56@gmail.com"><Mail /><span>{translate("Write to me")}</span><b>zahiammar56@gmail.com</b><ArrowUpRight className="talk-arrow" /></a>
      <button type="button" className="talk-card" onClick={copy}>{copied ? <Check /> : <Copy />}<span>{translate(copied ? "Copied!" : "Copy email")}</span><b>{translate("One click")}</b></button>
      <a className="talk-card" href="https://wa.me/96181260020" target="_blank" rel="noopener noreferrer"><MessageCircle /><span>{translate("WhatsApp")}</span><b>+961 81 260 020</b></a>
      <a className="talk-card" href="https://linkedin.com/in/zahi-ammar-39a12420a" target="_blank" rel="noopener noreferrer"><Linkedin /><span>{translate("LinkedIn")}</span><b>{translate("Zahi Ammar")}</b></a>
      <a className="talk-card" href="tel:+96181260020"><Phone /><span>{translate("Call")}</span><b>{translate("Lebanon")}{" "}{time ? `· ${time}` : ""}</b></a>
    </div>
    <p className="talk-foot"><span className="hx-dot" />{translate("Open to freelance, full-time and co-founding projects.")}</p>
  </section>;
}
