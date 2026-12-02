import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import AIVoiceAgent from "@/pages/services/AIVoiceAgent";

export const Route = createFileRoute("/services/ai-voice-agent")({
  head: () => pageHead("/services/ai-voice-agent"),
  component: AIVoiceAgent,
});
