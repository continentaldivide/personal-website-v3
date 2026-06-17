import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getAllPosts } from "@/lib/journal";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/work", "/journal", "/garden"].map((p) => ({
    url: `${site.url}${p}`,
    lastModified: new Date(),
  }));

  const posts = getAllPosts().map((p) => ({
    url: `${site.url}/journal/${p.slug}`,
    lastModified: new Date(p.date),
  }));

  return [...routes, ...posts];
}
