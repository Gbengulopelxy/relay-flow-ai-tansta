import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import Faq from "@/pages/Faq";

export const Route = createFileRoute("/faq")({
  head: () => pageHead("/faq"),
  component: Faq,
});
