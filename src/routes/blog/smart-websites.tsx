import { createFileRoute } from "@tanstack/react-router";
import SmartWebsites from "@/pages/blog/SmartWebsites";

export const Route = createFileRoute("/blog/smart-websites")({
  component: SmartWebsites,
});
