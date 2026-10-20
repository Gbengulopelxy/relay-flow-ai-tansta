import { createFileRoute } from "@tanstack/react-router";
import LeadReactivation from "@/pages/services/LeadReactivation";

export const Route = createFileRoute("/services/lead-reactivation")({
  component: LeadReactivation,
});
