import { useEffect } from "react";

interface SEOProps {
  title: string;
  description: string;
  keywords: string;
  canonical: string;
  ogTitle?: string;
  ogDescription?: string;
}

function setMeta(name: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("name", name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setOgMeta(property: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("property", property);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(href: string) {
  let el = document.querySelector<HTMLLinkElement>(`link[rel="canonical"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export function useSEO({ title, description, keywords, canonical, ogTitle, ogDescription }: SEOProps) {
  useEffect(() => {
    const t = ogTitle ?? title;
    const d = ogDescription ?? description;

    document.title = title;
    setMeta("description", description);
    setMeta("keywords", keywords);
    setCanonical(canonical);

    setOgMeta("og:title", t);
    setOgMeta("og:description", d);
    setOgMeta("og:url", canonical);

    setMeta("twitter:title", t);
    setMeta("twitter:description", d);
  }, [title, description, keywords, canonical, ogTitle, ogDescription]);
}
