import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from "@/showcase/portfolio";
import "@/showcase/portfolio.css";

const SITE_URL = "https://zahi-ammar.lovable.app/";

// Tells search engines who this portfolio belongs to and where else to find him.
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Zahi Ammar",
  url: SITE_URL,
  jobTitle: "UI/UX & Product Designer",
  description: "UI/UX and product designer creating thoughtful digital products, game interfaces and interactive 3D studies.",
  email: "mailto:zahiammar56@gmail.com",
  address: { "@type": "PostalAddress", addressCountry: "LB" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Arab Open University" },
  knowsAbout: ["UI design", "UX design", "Product design", "Design systems", "Game UI", "3D design", "Figma", "Blender"],
  sameAs: ["https://linkedin.com/in/zahi-ammar-39a12420a", "https://himalayas.app/@zahiammar"],
};

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
    { title: "Zahi Ammar | UI/UX, Product Design & 3D" },
    { name: "description", content: "Zahi Ammar’s portfolio: thoughtful digital products, immersive 3D explorations and human-centered UI/UX design. Based in Lebanon, creating everywhere." },
    { property: "og:title", content: "Zahi Ammar | UI/UX, Product Design & 3D" },
    { property: "og:description", content: "Explore thoughtful products, expressive interfaces and interactive 3D studies by Zahi Ammar." },
    { property: "og:type", content: "website" },
    { property: "og:url", content: SITE_URL },
    { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: SITE_URL }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(personSchema) }],
  }),
  component: Portfolio,
});
