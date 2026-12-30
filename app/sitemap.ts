import type { MetadataRoute } from "next";

const site = "https://delphiadesignsco.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/services", "/portfolio", "/about", "/contact"].map((path) => ({
    url: new URL(path, site).href,
  }));
}
