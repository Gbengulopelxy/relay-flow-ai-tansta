import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import ReputationManagement from "@/pages/services/ReputationManagement";

export const Route = createFileRoute("/services/reputation-management")({
  head: () => pageHead("/services/reputation-management"),
  component: ReputationManagement,
});
