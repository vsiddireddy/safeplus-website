// Keeps the document head in sync with the page a visitor is actually on, so the
// browser tab, the link preview cards, and the prerendered HTML all match the page.
import { useEffect } from "react";

export const SITE_URL = "https://safeplus.app";

type PageMeta = {
  title: string;
  description: string;
  path: string;
};

function setAttr(selector: string, attr: string, value: string) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

export function setPageMeta({ title, description, path }: PageMeta) {
  const url = `${SITE_URL}${path === "/" ? "/" : path}`;

  document.title = title;
  setAttr('meta[name="description"]', "content", description);
  setAttr('link[rel="canonical"]', "href", url);
  setAttr('meta[property="og:title"]', "content", title);
  setAttr('meta[property="og:description"]', "content", description);
  setAttr('meta[property="og:url"]', "content", url);
  setAttr('meta[name="twitter:title"]', "content", title);
  setAttr('meta[name="twitter:description"]', "content", description);
}

export function usePageMeta(meta: PageMeta) {
  useEffect(() => {
    setPageMeta(meta);
  }, [meta.title, meta.description, meta.path]);
}
