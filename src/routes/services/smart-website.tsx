import { createFileRoute } from "@tanstack/react-router";
import SmartWebsite from "@/pages/services/SmartWebsite";

export const Route = createFileRoute("/services/smart-website")({
  component: SmartWebsite,
});
