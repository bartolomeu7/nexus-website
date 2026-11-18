import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import seo from "@/lib/seo-data.json";

type RouteMeta = { title: string; description: string; keywords?: string };
const routes = seo.routes as Record<string, RouteMeta>;

/** URL pública do site (sem barra final). Em produção defina VITE_SITE_URL. */
const siteUrl = (import.meta.env.VITE_SITE_URL || "https://nexusqg.duckdns.org").replace(/\/+$/, "");

function setMeta(selector: string, attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

/** Atualiza title, description, canonical, Open Graph e Twitter a cada troca de rota (SPA).
 *  O HTML estático de cada rota já sai com as mesmas tags (scripts/seo-build.mjs), que é o que os rastreadores leem primeiro. */
export function RouteSeo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
    const meta = routes[path];
    const m: RouteMeta = meta ?? seo.notFound;
    const url = `${siteUrl}${meta ? path : "/"}`;
    document.title = m.title;
    setMeta('meta[name="description"]', "name", "description", m.description);
    setMeta('meta[name="keywords"]', "name", "keywords", m.keywords || seo.defaultKeywords);
    setMeta('meta[name="robots"]', "name", "robots", meta ? "index, follow" : "noindex, follow");
    setMeta('meta[property="og:title"]', "property", "og:title", m.title);
    setMeta('meta[property="og:description"]', "property", "og:description", m.description);
    setMeta('meta[property="og:url"]', "property", "og:url", url);
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", m.title);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", m.description);
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = url;
  }, [pathname]);
  return null;
}
