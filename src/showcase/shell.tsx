import * as React from "react";
import { Link } from "@tanstack/react-router";
import { Moon, Sun } from "lucide-react";
import { Button, ScrollProgress, ScrollMascot } from "@/index";

const nav = [
  { to: "/", label: "Overview" },
  { to: "/colors", label: "Colors" },
  { to: "/typography", label: "Typography" },
  { to: "/components", label: "Components" },
  { to: "/work", label: "Work" },
] as const;

export function Shell({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = React.useState(false);
  React.useEffect(() => { document.documentElement.classList.toggle("dark", dark); }, [dark]);
  return (
    <div className="grain min-h-screen bg-background">
      <ScrollProgress />
      <header className="sticky top-0 z-30 border-b border-border bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-6">
          <Link to="/" className="font-display text-2xl outline-none focus-visible:text-gold">Zahi<span className="text-gold">.</span></Link>
          <nav className="flex items-center gap-1 overflow-x-auto" aria-label="Showcase">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} activeOptions={{ exact: true }}
                className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring data-[status=active]:bg-secondary data-[status=active]:text-foreground">
                {n.label}
              </Link>
            ))}
          </nav>
          <Button variant="outline" size="icon" aria-label={dark ? "Switch to light theme" : "Switch to dark theme"} onClick={() => setDark((v) => !v)}>
            {dark ? <Sun /> : <Moon />}
          </Button>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-6 py-16">{children}</main>
      <ScrollMascot className="hidden md:block" messages={[[0, "Hi, I'm Zahi!"], [0.35, "Ooh, nice tokens"], [0.75, "Almost there…"], [0.97, "Let's build!"]]} />
      <footer className="border-t border-border py-10 text-center font-mono text-eyebrow uppercase tracking-[0.18em] text-muted-foreground">Ivory Luxe · Design system for Zahi Ammar</footer>
    </div>
  );
}

export function Caption({ children }: { children: React.ReactNode }) {
  return <span className="font-mono text-[0.7rem] text-muted-foreground">{children}</span>;
}
