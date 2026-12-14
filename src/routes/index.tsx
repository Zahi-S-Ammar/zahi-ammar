import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from "@/showcase/portfolio";
import "@/showcase/portfolio.css";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Zahi Ammar — UI/UX, Product Design & 3D" },
    { name: "description", content: "Zahi Ammar’s portfolio: thoughtful digital products, immersive 3D explorations and human-centered UI/UX design. Based in Lebanon, creating everywhere." },
    { property: "og:title", content: "Zahi Ammar — UI/UX, Product Design & 3D" },
    { property: "og:description", content: "Explore thoughtful products, expressive interfaces and interactive 3D studies by Zahi Ammar." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Portfolio,
});
