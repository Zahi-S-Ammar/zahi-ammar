import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/typography")({
  staticData: { sitemap: false },
  beforeLoad: () => { throw redirect({ to: "/", hash: "about" }); },
});
