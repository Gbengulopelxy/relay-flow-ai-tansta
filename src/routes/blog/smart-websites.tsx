import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import SmartWebsites from "@/pages/blog/SmartWebsites";

export const Route = createFileRoute("/blog/smart-websites")({
  head: () => pageHead("/blog/smart-websites"),
  component: SmartWebsites,
});
