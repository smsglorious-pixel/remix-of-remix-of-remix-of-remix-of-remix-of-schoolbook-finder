import { createFileRoute, redirect } from "@tanstack/react-router";

// Keep previously published bookmarks usable without retaining the removed form.
export const Route = createFileRoute("/list")({
  beforeLoad: () => {
    throw redirect({ to: "/shop", search: { page: 1 }, statusCode: 301 });
  },
});
