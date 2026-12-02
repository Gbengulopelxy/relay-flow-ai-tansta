import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import LocalSEO from "@/pages/blog/LocalSEO";

export const Route = createFileRoute("/blog/local-seo")({
  head: () => pageHead("/blog/local-seo"),
  component: LocalSEO,
});
