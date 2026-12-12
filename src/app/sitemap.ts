import { MetadataRoute } from 'next';
import { CASE_STUDIES } from '@/data/portfolio';
import { getAllPosts } from '@/lib/mdx';
import { SITE_LAST_MODIFIED, SITE_URL, versionedSocialImageUrl } from '@/lib/site';
import { getTaxonomyTerms } from '@/lib/taxonomy';

function latestArchiveDate(posts: Awaited<ReturnType<typeof getAllPosts>>): Date {
  return new Date(Math.max(
    new Date(SITE_LAST_MODIFIED).getTime(),
    ...posts.map((post) => new Date(post.updated || post.date).getTime()),
  ));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts();
  const categories = getTaxonomyTerms(posts, 'category');
  const tags = getTaxonomyTerms(posts, 'tag');
  const archiveLastModified = latestArchiveDate(posts);

  const staticRoutes = [
    {
      url: SITE_URL,
      lastModified: archiveLastModified,
      changeFrequency: 'weekly' as const,
      priority: 1,
    },
    {
      url: `${SITE_URL}/work`,
      lastModified: new Date(SITE_LAST_MODIFIED),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: new Date(SITE_LAST_MODIFIED),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/writing`,
      lastModified: archiveLastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/categories`,
      lastModified: archiveLastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/tags`,
      lastModified: archiveLastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    },
  ];

  const caseStudyRoutes = CASE_STUDIES.map((study) => ({
    url: `${SITE_URL}/work/${study.slug}`,
    lastModified: new Date(SITE_LAST_MODIFIED),
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }));

  const postRoutes = posts.map((post) => ({
    url: `${SITE_URL}/${post.slug}`,
    lastModified: new Date(post.updated || post.date),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
    images: [versionedSocialImageUrl(post.image || `/${post.slug}/opengraph-image`)],
  }));

  const categoryRoutes = categories.map((term) => ({
    url: `${SITE_URL}${term.href}`,
    lastModified: latestArchiveDate(term.posts),
    changeFrequency: 'monthly' as const,
    priority: 0.5,
  }));

  const tagRoutes = tags
    .filter((term) => term.count > 1)
    .map((term) => ({
      url: `${SITE_URL}${term.href}`,
      lastModified: latestArchiveDate(term.posts),
      changeFrequency: 'monthly' as const,
      priority: 0.4,
    }));

  return [...staticRoutes, ...caseStudyRoutes, ...postRoutes, ...categoryRoutes, ...tagRoutes];
}
