import { createFileRoute } from "@tanstack/react-router";
import ReputationManagement from "@/pages/services/ReputationManagement";

export const Route = createFileRoute("/services/reputation-management")({
  component: ReputationManagement,
});
