import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import Blog from "@/pages/Blog";

export const Route = createFileRoute("/blog/")({
  head: () => pageHead("/blog"),
  component: Blog,
});
