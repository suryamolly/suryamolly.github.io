import type { MetadataRoute } from "next";
import { getPosts, SITE_URL } from "@/lib/blog";
import { getProjects, hasCaseStudy } from "@/lib/projects";
import { getTalks, hasWriteUp } from "@/lib/talks";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();

  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/blog/`,
      lastModified: posts[0] ? new Date(`${posts[0].date}T00:00:00Z`) : new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/projects/`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...getProjects().map((project) => ({
      url: `${SITE_URL}/projects/${project.id}/`,
      changeFrequency: "monthly" as const,
      priority: hasCaseStudy(project.id) ? 0.8 : 0.5,
    })),
    ...getTalks().map((talk) => ({
      url: `${SITE_URL}/talks/${talk.id}/`,
      changeFrequency: "yearly" as const,
      priority: hasWriteUp(talk.id) ? 0.7 : 0.4,
    })),
    ...posts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}/`,
      lastModified: new Date(`${post.date}T00:00:00Z`),
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
