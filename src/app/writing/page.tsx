import type { Metadata } from 'next';
import Link from 'next/link';
import ArchiveTimeline from '@/components/ArchiveTimeline';
import CollectionPageJsonLd from '@/components/CollectionPageJsonLd';
import PostListItem from '@/components/PostListItem';
import { getAllPosts } from '@/lib/mdx';
import { buildPageMetadata } from '@/lib/site';

const description = 'Technical guides, articles, and notes from Greg Cardoni’s software engineering archive.';

export const metadata: Metadata = buildPageMetadata({
  title: 'Writing',
  openGraphTitle: 'Writing by Greg Cardoni',
  description,
  pathname: '/writing',
});

export default async function WritingPage() {
  const posts = await getAllPosts();
  const counts = new Map<string, number>();
  for (const post of posts) {
    const year = new Date(post.date).getUTCFullYear().toString();
    counts.set(year, (counts.get(year) ?? 0) + 1);
  }
  const timeline = Array.from(counts, ([year, essays]) => ({ year, essays })).reverse();

  return (
    <div className="site-shell writing-page">
      <CollectionPageJsonLd
        name="Writing by Greg Cardoni"
        description={description}
        pathname="/writing"
        items={posts.map(({ title, slug }) => ({ name: title, pathname: `/${slug}` }))}
        breadcrumbs={[{ name: 'Home', pathname: '/' }, { name: 'Writing', pathname: '/writing' }]}
      />
      <header className="writing-header">
        <div>
          <p className="eyebrow">Archive / {posts.length} articles</p>
          <h1>Writing</h1>
          <p>Technical guides and notes from my work. Earlier posts are preserved as written, so check the date before following a guide.</p>
          <nav aria-label="Browse writing">
            <Link href="/categories">Categories</Link>
            <Link href="/tags">Tags</Link>
            <a href="/atom.xml">Atom feed</a>
          </nav>
        </div>
        <ArchiveTimeline data={timeline} />
      </header>
      <div className="post-list">
        {posts.map((post, index) => (
          <PostListItem key={post.slug} post={post} index={index + 1} />
        ))}
      </div>
    </div>
  );
}
