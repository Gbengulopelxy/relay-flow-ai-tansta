import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import PrivacyPolicy from "@/pages/PrivacyPolicy";

export const Route = createFileRoute("/privacy-policy")({
  head: () => pageHead("/privacy-policy"),
  component: PrivacyPolicy,
});
