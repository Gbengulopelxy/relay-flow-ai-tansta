import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import SocialMediaManagement from "@/pages/services/SocialMediaManagement";

export const Route = createFileRoute("/services/social-media-management")({
  head: () => pageHead("/services/social-media-management"),
  component: SocialMediaManagement,
});
