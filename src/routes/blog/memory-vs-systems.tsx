import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import MemoryVsSystems from "@/pages/blog/MemoryVsSystems";

export const Route = createFileRoute("/blog/memory-vs-systems")({
  head: () => pageHead("/blog/memory-vs-systems"),
  component: MemoryVsSystems,
});
