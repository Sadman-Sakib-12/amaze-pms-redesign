import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://amazepms.com";
  const pages = ["/", "/about", "/services", "/our-strength", "/our-clients", "/recruitments", "/gallery", "/careers", "/contact"];
  return pages.map((page) => ({ url: `${base}${page}`, lastModified: new Date(), changeFrequency: "monthly", priority: page === "/" ? 1 : 0.8 }));
}
