import { useEffect, useState } from "react";

let fullMotion = false;

/** Opt a whole site into full motion, whatever the OS setting says. Call once, before rendering. */
export function forceFullMotion(): void {
  fullMotion = true;
  if (typeof document !== "undefined") document.documentElement.dataset["motion"] = "full";
}

/** True when the visitor asked the OS for less motion (and the site did not opt into full motion). */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    if (fullMotion) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}
