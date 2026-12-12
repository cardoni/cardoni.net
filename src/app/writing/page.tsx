import type { Metadata } from 'next';
import Link from 'next/link';
import ArchiveTimeline from '@/components/ArchiveTimeline';
import PostListItem from '@/components/PostListItem';
import { getAllPosts } from '@/lib/mdx';
import { buildPageMetadata } from '@/lib/site';

const description =
  'Technical how-tos, systems notes, and engineering field notes written by Greg Cardoni.';

export const metadata: Metadata = buildPageMetadata({
  title: 'Writing',
  openGraphTitle: 'Writing & Field Notes — Greg Cardoni',
  description,
  pathname: '/writing',
});

export default async function WritingPage() {
  const posts = await getAllPosts();
  const timeline = Array.from(
    posts.reduce((years, post) => {
      const year = new Date(post.date).getUTCFullYear().toString();
      years.set(year, (years.get(year) || 0) + 1);
      return years;
    }, new Map<string, number>()),
  )
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([year, essays]) => ({ year, essays }));

  const categoryCount = new Set(posts.flatMap((post) => post.categories)).size;
  const tagCount = new Set(posts.flatMap((post) => post.tags)).size;
  const yearRange =
    timeline.length > 0 ? `${timeline[0].year}—${timeline[timeline.length - 1].year}` : 'Archive';

  return (
    <div className="writing-page">
      <section className="band-bottom">
        <header className="site-shell frame-shell page-masthead">
          <p className="eyebrow eyebrow-ruled">Writing // Field Notes &amp; How-Tos</p>
          <h1 className="font-reading">Practical guides and technical notes.</h1>
          <p className="page-masthead-deck">
            Working notes from building systems, configuring infrastructure, debugging tooling, and learning in public.
            All original archive entries are preserved at their canonical URLs.
          </p>
          <div className="writing-subnav">
            <Link href="/categories" className="btn-secondary">
              Browse Categories ({categoryCount})
            </Link>
            <Link href="/tags" className="btn-secondary">
              Browse Tags ({tagCount})
            </Link>
            <a href="/atom.xml" className="btn-secondary btn-mono">
              Atom Feed
            </a>
          </div>
        </header>
      </section>

      <section className="band-bottom" aria-labelledby="archive-title">
        <div className="site-shell frame-shell archive-overview">
          <div className="archive-copy">
            <p className="eyebrow">Publication Ledger // {yearRange}</p>
            <h2 id="archive-title" className="font-reading">
              A durable technical notebook.
            </h2>
            <p>
              From securing private cloud networks with OpenVPN and running Nginx split tests to early Rails and
              developer-environment walkthroughs—kept clean, readable, and indexed for the occasional deep dive.
            </p>
            <dl className="archive-stats">
              <div>
                <dt>Notes</dt>
                <dd>{posts.length}</dd>
              </div>
              <div>
                <dt>Categories</dt>
                <dd>{categoryCount}</dd>
              </div>
              <div>
                <dt>Topics</dt>
                <dd>{tagCount}</dd>
              </div>
            </dl>
          </div>
          <ArchiveTimeline data={timeline} />
        </div>
      </section>

      <section aria-labelledby="all-writing-title">
        <div className="site-shell frame-shell section-pad">
          <div className="section-bar">
            <div>
              <p className="section-eyebrow">
                <span className="section-index">01</span>
                <span aria-hidden="true">/</span>
                <span>Complete Index</span>
              </p>
              <h2 id="all-writing-title" className="section-title font-reading">
                All entries, newest first.
              </h2>
            </div>
            <p className="eyebrow">{posts.length} published notes</p>
          </div>

          <div className="post-list">
            {posts.map((post, index) => (
              <PostListItem key={post.slug} post={post} delay={index * 0.03} index={index + 1} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
