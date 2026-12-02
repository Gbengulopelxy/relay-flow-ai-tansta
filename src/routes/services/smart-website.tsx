import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import SmartWebsite from "@/pages/services/SmartWebsite";

export const Route = createFileRoute("/services/smart-website")({
  head: () => pageHead("/services/smart-website"),
  component: SmartWebsite,
});
