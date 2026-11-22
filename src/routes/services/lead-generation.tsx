import { createFileRoute } from "@tanstack/react-router";
import LeadGeneration from "@/pages/services/LeadGeneration";

export const Route = createFileRoute("/services/lead-generation")({
  component: LeadGeneration,
});
