import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import LeadGeneration from "@/pages/services/LeadGeneration";

export const Route = createFileRoute("/services/lead-generation")({
  head: () => pageHead("/services/lead-generation"),
  component: LeadGeneration,
});
