import { useEffect } from "react";

const LOADER_SRC = "https://widgets.leadconnectorhq.com/loader.js";

/**
 * Loads the LeadConnector chat widget after the visitor first interacts with
 * the page (or after 8s) instead of during page load, so it no longer
 * competes with the main content on mobile.
 */
export function ChatWidget() {
  useEffect(() => {
    let loaded = false;
    const events = ["pointerdown", "keydown", "scroll", "touchstart"] as const;

    const load = () => {
      if (loaded || document.querySelector(`script[src="${LOADER_SRC}"]`)) {
        return;
      }
      loaded = true;
      const script = document.createElement("script");
      script.src = LOADER_SRC;
      script.defer = true;
      script.dataset.resourcesUrl =
        "https://widgets.leadconnectorhq.com/chat-widget/loader.js";
      script.dataset.widgetId = "69e4851d051861deb33f9203";
      document.body.appendChild(script);
      cleanup();
    };

    const timer = window.setTimeout(load, 8000);
    const cleanup = () => {
      window.clearTimeout(timer);
      events.forEach((e) => window.removeEventListener(e, load));
    };
    events.forEach((e) =>
      window.addEventListener(e, load, { once: true, passive: true }),
    );
    return cleanup;
  }, []);

  return null;
}
