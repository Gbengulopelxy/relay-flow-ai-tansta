import { createFileRoute } from "@tanstack/react-router";
import IndustriesWeServe from "@/pages/services/IndustriesWeServe";

export const Route = createFileRoute("/services/industries-we-serve")({
  component: IndustriesWeServe,
});
