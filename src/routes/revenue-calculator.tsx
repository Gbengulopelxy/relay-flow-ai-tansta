import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import RevenueCalculator from "@/pages/RevenueCalculator";

export const Route = createFileRoute("/revenue-calculator")({
  head: () => pageHead("/revenue-calculator"),
  component: RevenueCalculator,
});
