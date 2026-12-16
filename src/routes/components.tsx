import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/components")({
  staticData: { sitemap: false },
  beforeLoad: () => { throw redirect({ to: "/", hash: "top" }); },
});
