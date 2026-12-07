import { useEffect } from "react";
import { useSettings } from "./useContent";

function setMeta(selector, tag, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(tag);
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
}

export default function useSEO({ title, description, keywords, path = "", type = "website" }) {
  const settings = useSettings();
  const base = (settings.site_url || "").replace(/\/+$/, "");

  useEffect(() => {
    if (title) {
      document.title = title;
      setMeta('meta[property="og:title"]', "meta", { property: "og:title", content: title });
      setMeta('meta[name="twitter:title"]', "meta", { name: "twitter:title", content: title });
    }
    if (description) {
      setMeta('meta[name="description"]', "meta", { name: "description", content: description });
      setMeta('meta[property="og:description"]', "meta", { property: "og:description", content: description });
      setMeta('meta[name="twitter:description"]', "meta", { name: "twitter:description", content: description });
    }
    if (keywords) setMeta('meta[name="keywords"]', "meta", { name: "keywords", content: keywords });
    setMeta('meta[property="og:type"]', "meta", { property: "og:type", content: type });
    if (base) {
      const url = base + path;
      setMeta('meta[property="og:url"]', "meta", { property: "og:url", content: url });
      let link = document.head.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement("link");
        link.setAttribute("rel", "canonical");
        document.head.appendChild(link);
      }
      link.setAttribute("href", url);
    }
  }, [title, description, keywords, path, type, base]);
}
