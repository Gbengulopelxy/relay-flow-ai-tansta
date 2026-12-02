import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import Services from "@/pages/Services";

export const Route = createFileRoute("/services/")({
  head: () => pageHead("/services"),
  component: Services,
});
