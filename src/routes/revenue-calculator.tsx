import { createFileRoute } from "@tanstack/react-router";
import RevenueCalculator from "@/pages/RevenueCalculator";

export const Route = createFileRoute("/revenue-calculator")({
  component: RevenueCalculator,
});
