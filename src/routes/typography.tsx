import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/typography")({
  beforeLoad: () => { throw redirect({ to: "/", hash: "about" }); },
});
