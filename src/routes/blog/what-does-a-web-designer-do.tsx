import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import WhatDoesAWebDesignerDo from "@/pages/blog/WhatDoesAWebDesignerDo";

export const Route = createFileRoute("/blog/what-does-a-web-designer-do")({
  head: () => pageHead("/blog/what-does-a-web-designer-do"),
  component: WhatDoesAWebDesignerDo,
});
