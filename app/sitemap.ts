import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";

const routes = ["", "/business-models", "/how-it-works", "/whats-included", "/results", "/about", "/faq", "/apply", "/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/apply" ? 0.9 : 0.7,
  }));
}
