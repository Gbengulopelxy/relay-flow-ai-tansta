import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import LeadReactivation from "@/pages/services/LeadReactivation";

export const Route = createFileRoute("/services/lead-reactivation")({
  head: () => pageHead("/services/lead-reactivation"),
  component: LeadReactivation,
});
