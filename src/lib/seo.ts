import { useEffect } from "react";

type SeoProps = {
  title: string;
  description: string;
  canonicalPath: string;
};

export function useSeo({ title, description, canonicalPath }: SeoProps) {
  useEffect(() => {
    document.title = title;

    const metaDescription =
      document.querySelector('meta[name="description"]') ||
      document.createElement("meta");
    metaDescription.setAttribute("name", "description");
    metaDescription.setAttribute("content", description);
    if (!metaDescription.parentNode) {
      document.head.appendChild(metaDescription);
    }

    const canonical =
      document.querySelector('link[rel="canonical"]') ||
      document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    canonical.setAttribute("href", `${window.location.origin}${canonicalPath}`);
    if (!canonical.parentNode) {
      document.head.appendChild(canonical);
    }
  }, [canonicalPath, description, title]);
}
