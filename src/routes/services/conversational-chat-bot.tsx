import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import ConversationalChatBot from "@/pages/services/ConversationalChatBot";

export const Route = createFileRoute("/services/conversational-chat-bot")({
  head: () => pageHead("/services/conversational-chat-bot"),
  component: ConversationalChatBot,
});
