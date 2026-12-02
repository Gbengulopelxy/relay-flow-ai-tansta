import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import Terms from "@/pages/Terms";

export const Route = createFileRoute("/terms")({
  head: () => pageHead("/terms"),
  component: Terms,
});
