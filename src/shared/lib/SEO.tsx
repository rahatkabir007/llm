import { useEffect } from "react";

import { SeoFields } from "../types/site";

interface SEOProps {
  data: SeoFields | null;
}

const SEO = ({ data }: SEOProps) => {
  useEffect(() => {
    if (!data) return;

    if (data.seo_title) {
      document.title = data.seo_title;
    }

    const updateMetaTag = (name: string, content: string, attribute: string = "name") => {
      if (!content) return;

      let meta = document.querySelector(`meta[${attribute}="${name}"]`) as HTMLMetaElement;
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute(attribute, name);
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", content);
    };

    updateMetaTag("description", data.seo_description);

    updateMetaTag("og:title", data.og_title, "property");
    updateMetaTag("og:description", data.og_description, "property");
    if (data.og_image) {
      updateMetaTag("og:image", data.og_image, "property");
    }

    if (data.canonical_url) {
      let canonical = document.querySelector("link[rel='canonical']") as HTMLLinkElement;
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.setAttribute("rel", "canonical");
        document.head.appendChild(canonical);
      }
      canonical.setAttribute("href", data.canonical_url);
    }
  }, [data]);

  return null;
};

export default SEO;
