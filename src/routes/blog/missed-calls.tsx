import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import MissedCalls from "@/pages/blog/MissedCalls";

export const Route = createFileRoute("/blog/missed-calls")({
  head: () => pageHead("/blog/missed-calls"),
  component: MissedCalls,
});
