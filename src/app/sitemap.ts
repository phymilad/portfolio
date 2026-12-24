import type { MetadataRoute } from 'next';
import { site } from '@/content/copy';
import { projects } from '@/content/projects';
import { getAllPosts, getAllTags } from '@/lib/blog';
import { moonmenderPages } from '@/content/moonmender';
import { getMoonmenderDoc } from '@/lib/moonmender';
import { zoosaicPages } from '@/content/zoosaic';
import { getZoosaicDoc } from '@/lib/zoosaic';

export default function sitemap(): MetadataRoute.Sitemap {
  const abs = (path: string) => new URL(path, site.url).toString();
  const lastModified = new Date();

  const posts = getAllPosts().filter((post) => !post.draft);

  return [
    { url: abs('/'), lastModified, changeFrequency: 'monthly', priority: 1 },
    { url: abs('/projects'), lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: abs('/about'), lastModified, changeFrequency: 'yearly', priority: 0.7 },
    { url: abs('/blog'), lastModified, changeFrequency: 'weekly', priority: 0.8 },
    ...projects.map((project) => ({
      url: abs(`/projects/${project.id}`),
      lastModified,
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
    ...posts.map((post) => ({
      url: abs(`/blog/${post.slug}`),
      // Use the post's own date, not the build date. Otherwise every post looks
      // freshly modified on every deploy and lastmod stops meaning anything.
      lastModified: new Date(`${post.updatedAt ?? post.publishedAt}T00:00:00Z`),
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    })),
    ...getAllTags().map(({ tag }) => ({
      url: abs(`/blog/tags/${tag}`),
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.4,
    })),
    { url: abs('/moonmender'), lastModified, changeFrequency: 'monthly', priority: 0.6 },
    ...[moonmenderPages.privacy, moonmenderPages.terms].map((page) => {
      // The document's own "Last updated" date, for the same reason as posts.
      const iso = getMoonmenderDoc(page.doc).lastUpdatedIso;
      return {
        url: abs(page.href),
        lastModified: iso ? new Date(`${iso}T00:00:00Z`) : lastModified,
        changeFrequency: 'yearly' as const,
        priority: 0.3,
      };
    }),
    {
      url: abs(moonmenderPages.support.href),
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    { url: abs('/zoosaic'), lastModified, changeFrequency: 'monthly', priority: 0.6 },
    ...[zoosaicPages.privacy, zoosaicPages.terms].map((page) => {
      const iso = getZoosaicDoc(page.doc).lastUpdatedIso;
      return {
        url: abs(page.href),
        lastModified: iso ? new Date(`${iso}T00:00:00Z`) : lastModified,
        changeFrequency: 'yearly' as const,
        priority: 0.3,
      };
    }),
    {
      url: abs(zoosaicPages.support.href),
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
  ];
}
