import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/colors")({
  staticData: { sitemap: false },
  beforeLoad: () => { throw redirect({ to: "/", hash: "top" }); },
});
