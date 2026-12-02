import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import IndustriesWeServe from "@/pages/services/IndustriesWeServe";

export const Route = createFileRoute("/services/industries-we-serve")({
  head: () => pageHead("/services/industries-we-serve"),
  component: IndustriesWeServe,
});
