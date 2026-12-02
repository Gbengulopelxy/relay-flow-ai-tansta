import { useEffect, useState } from "react";
import { Link } from "@/lib/router-compat";

export const CONSENT_KEY = "rf_cookie_consent";
export const OPEN_COOKIE_SETTINGS = "rf:open-cookie-settings";

type Choice = "granted" | "denied";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function applyConsent(choice: Choice) {
  window.gtag?.("consent", "update", {
    ad_storage: choice,
    ad_user_data: choice,
    ad_personalization: choice,
    analytics_storage: choice,
  });
}

/** Opens the banner again (used by the footer "Cookie settings" link). */
export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS));
}

/**
 * UK GDPR / PECR cookie banner. Analytics and ad cookies stay off (Google
 * Consent Mode "denied", set in the root head script) until the visitor
 * accepts. Rejecting is as easy as accepting.
 */
export function CookieConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(CONSENT_KEY);
    } catch {
      /* storage blocked: show the banner */
    }
    if (stored !== "granted" && stored !== "denied") setOpen(true);

    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_COOKIE_SETTINGS, reopen);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS, reopen);
  }, []);

  const choose = (choice: Choice) => {
    try {
      localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      /* ignore */
    }
    applyConsent(choice);
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent"
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-3xl rounded-2xl border bg-background/95 p-5 shadow-2xl backdrop-blur animate-in fade-in slide-in-from-bottom-4 duration-500 sm:flex sm:items-center sm:gap-6"
    >
      <p className="text-sm text-muted-foreground">
        We use cookies to measure site traffic and improve our marketing. You
        can accept or reject non-essential cookies. See our{" "}
        <Link to="/privacy-policy" className="underline hover:text-primary">
          Privacy Policy
        </Link>
        .
      </p>
      <div className="mt-4 flex shrink-0 gap-3 sm:mt-0">
        <button
          type="button"
          onClick={() => choose("denied")}
          className="rounded-full border px-5 py-2 text-sm font-semibold hover:bg-muted"
        >
          Reject
        </button>
        <button
          type="button"
          onClick={() => choose("granted")}
          className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
        >
          Accept
        </button>
      </div>
    </div>
  );
}
