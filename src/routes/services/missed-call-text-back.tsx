import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import MissedCallTextBack from "@/pages/services/MissedCallTextBack";

export const Route = createFileRoute("/services/missed-call-text-back")({
  head: () => pageHead("/services/missed-call-text-back"),
  component: MissedCallTextBack,
});
