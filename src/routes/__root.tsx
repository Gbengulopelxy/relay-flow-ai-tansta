import { useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  createRootRouteWithContext,
  HeadContent,
  Link,
  Outlet,
  Scripts,
  useRouter,
} from "@tanstack/react-router";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ScrollToTop } from "@/components/ScrollToTop";
import { reportVibeError } from "@/lib/vibe-error-reporting";
import appCss from "../styles.css?url";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()(
  {
    head: () => ({
      meta: [
        { charSet: "UTF-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1.0" },
        { name: "author", content: "Relay Flow AI" },
        { title: "Growth Engine" },
        {
          name: "description",
          content: "Growth Engine for Small-Scale Business",
        },
        { property: "og:title", content: "Growth Engine " },
        {
          property: "og:description",
          content: "Growth Engine for Small-Scale Business",
        },
        {
          property: "og:image",
          content:
            "https://vibe.filesafe.space/meta/1775934324256015086/og_image.png",
        },
        { name: "twitter:title", content: "Growth Engine " },
        {
          name: "twitter:description",
          content: "Growth Engine for Small-Scale Business",
        },
        {
          name: "twitter:image",
          content:
            "https://vibe.filesafe.space/meta/1775934324256015086/og_image.png",
        },
      ],
      links: [
        { rel: "stylesheet", href: appCss },
        { rel: "preconnect", href: "https://www.googletagmanager.com" },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
          crossOrigin: "anonymous",
        },
        { rel: "preconnect", href: "https://widgets.leadconnectorhq.com" },
        {
          rel: "icon",
          type: "image/png",
          href: "https://vibe.filesafe.space/meta/1775934324256015086/favicon.png",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap",
        },
      ],
      scripts: [
        {
          src: "https://www.googletagmanager.com/gtag/js?id=G-BZ8FDW844H",
          async: true,
        },
        {
          children:
            'window.dataLayer = window.dataLayer || []; function gtag(){window.dataLayer.push(arguments);} gtag("js", new Date()); gtag("config", "G-BZ8FDW844H");',
        },
        {
          src: "https://widgets.leadconnectorhq.com/loader.js",
          defer: true,
          "data-resources-url":
            "https://widgets.leadconnectorhq.com/chat-widget/loader.js",
          "data-widget-id": "69e4851d051861deb33f9203",
        },
      ],
    }),
    shellComponent: RootShell,
    component: RootComponent,
    notFoundComponent: RootNotFound,
    errorComponent: RootError,
  },
);

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <ScrollToTop />
        <Outlet />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

function RootNotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-6 text-center text-foreground">
      <p className="text-sm font-semibold text-primary">404</p>
      <h1 className="text-3xl font-bold tracking-tight">Page not found</h1>
      <p className="max-w-md text-muted-foreground">
        The page you requested does not exist or may have moved.
      </p>
      <Link
        to="/"
        className="rounded-sm bg-primary px-4 py-2 font-medium text-primary-foreground transition-opacity hover:opacity-90"
      >
        Go home
      </Link>
    </main>
  );
}

function RootError({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();

  useEffect(() => {
    console.error(error);
    reportVibeError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  const retry = () => {
    router.invalidate();
    reset();
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-6 text-center text-foreground">
      <p className="text-sm font-semibold text-primary">Something went wrong</p>
      <h1 className="text-3xl font-bold tracking-tight">
        This page didn&apos;t load
      </h1>
      <p className="max-w-md text-muted-foreground">
        Something went wrong on our end. Try again or head back home.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={retry}
          className="rounded-sm bg-primary px-4 py-2 font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          Try again
        </button>
        <Link
          to="/"
          className="rounded-sm border border-border bg-background px-4 py-2 font-medium text-foreground transition-colors hover:bg-muted"
        >
          Go home
        </Link>
      </div>
    </main>
  );
}
