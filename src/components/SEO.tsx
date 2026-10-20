import { useEffect } from "react";

interface SEOProps {
  title: string;
  description: string;
  canonicalUrl?: string;
  ogImage?: string;
  noIndex?: boolean;
  schema?: Record<string, unknown>;
}

function upsertMeta(
  attribute: "name" | "property",
  key: string,
  content: string,
) {
  const selector = `meta[${attribute}="${key}"]`;
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
}

export function SEO({
  title,
  description,
  canonicalUrl,
  ogImage = "https://assets.cdn.filesafe.space/lHSZcjx2K2lmZM8W6ft9/media/69cda79a1e81b8a20cc0b085.png",
  noIndex = false,
  schema,
}: SEOProps) {
  useEffect(() => {
    const fullTitle = `${title} | Relay Flow AI`;
    document.title = fullTitle;
    upsertMeta("name", "description", description);
    upsertMeta("property", "og:type", "website");
    upsertMeta("property", "og:title", fullTitle);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:image", ogImage);
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", fullTitle);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", ogImage);
    if (canonicalUrl) upsertMeta("property", "og:url", canonicalUrl);
    if (noIndex) upsertMeta("name", "robots", "noindex, nofollow");

    let canonical: HTMLLinkElement | undefined;
    if (canonicalUrl) {
      canonical =
        document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]') ??
        document.createElement("link");
      canonical.rel = "canonical";
      canonical.href = canonicalUrl;
      document.head.appendChild(canonical);
    }

    let schemaScript: HTMLScriptElement | undefined;
    if (schema) {
      schemaScript = document.createElement("script");
      schemaScript.type = "application/ld+json";
      schemaScript.dataset.routeSeo = "true";
      schemaScript.textContent = JSON.stringify(schema);
      document.head.appendChild(schemaScript);
    }

    return () => {
      canonical?.remove();
      schemaScript?.remove();
    };
  }, [canonicalUrl, description, noIndex, ogImage, schema, title]);

  return null;
}
