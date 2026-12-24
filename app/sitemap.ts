import type { MetadataRoute } from "next"
import { site } from "@/content/profile"
import { projects } from "@/content/projects"
import { posts } from "@/content/writing"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, priority: 1 },
    { url: `${site.url}/writing` },
    ...projects.map((p) => ({ url: `${site.url}/projects/${p.slug}` })),
    ...posts.map((p) => ({ url: `${site.url}/writing/${p.slug}`, lastModified: p.date })),
  ]
}
