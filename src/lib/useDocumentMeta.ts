import { useEffect } from "react";

const SITE_URL = "https://lebonresto.fr";
const DEFAULT_IMAGE = `${SITE_URL}/hero-scallop.jpg`;

function setMetaTag(attr: "name" | "property", key: string, content: string) {
  let tag = document.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

export function useDocumentMeta(title: string, description?: string, image?: string) {
  useEffect(() => {
    document.title = title;

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", `${SITE_URL}${window.location.pathname}`);

    if (!description) return;
    setMetaTag("name", "description", description);
    setMetaTag("property", "og:title", title);
    setMetaTag("property", "og:description", description);
    setMetaTag("property", "og:type", "website");
    setMetaTag("property", "og:url", `${SITE_URL}${window.location.pathname}`);
    setMetaTag("property", "og:image", image ?? DEFAULT_IMAGE);
    setMetaTag("name", "twitter:card", "summary_large_image");
    setMetaTag("name", "twitter:title", title);
    setMetaTag("name", "twitter:description", description);
    setMetaTag("name", "twitter:image", image ?? DEFAULT_IMAGE);
  }, [title, description, image]);
}
