import { createFileRoute } from "@tanstack/react-router";
import MissedCalls from "@/pages/blog/MissedCalls";

export const Route = createFileRoute("/blog/missed-calls")({
  component: MissedCalls,
});
