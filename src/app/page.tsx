import type { Metadata } from 'next';
import Link from 'next/link';
import Arrow from '@/components/Arrow';
import Portrait from '@/components/Portrait';
import SocialIcon from '@/components/SocialIcon';
import WorkArt from '@/components/WorkArt';
import { projects } from '@/data/work';
import { getAllPosts } from '@/lib/mdx';
import { buildPageMetadata, siteConfig } from '@/lib/site';

export const metadata: Metadata = buildPageMetadata({
  title: { absolute: siteConfig.title },
  openGraphTitle: siteConfig.title,
  description: siteConfig.description,
  pathname: '/',
});

export default async function HomePage() {
  const posts = await getAllPosts();

  return (
    <>
      <section className="hero" aria-labelledby="hero-name">
        <div className="site-shell hero-inner">
          <Portrait />
          <div className="hero-copy">
            <p className="eyebrow">Lead Software Engineer</p>
            <h1 id="hero-name">Greg Cardoni</h1>
            <p className="hero-deck">
              I’ve spent over a decade building backend systems and cloud infrastructure, from startups to U.S. Bank.
              My latest AI project tests whether a camera can tell a fall from a nap.
            </p>
            <div className="hero-actions">
              <a className="primary-link" href="#work">View my work <Arrow direction="down" /></a>
              <SocialIcon platform="github" showLabel />
              <SocialIcon platform="linkedin" showLabel />
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="site-shell home-section" aria-labelledby="work-title">
        <div className="section-heading">
          <h2 id="work-title">Selected work</h2>
          <Link href="/about#experience" className="text-link">Full experience <Arrow /></Link>
        </div>
        <div className="work-grid">
          {projects.map((project) => (
            <Link className="work-card" key={project.slug} href={`/work/${project.slug}`}>
              <WorkArt slug={project.slug} />
              <div className="card-copy">
                <p className="eyebrow">{project.field}</p>
                <h3>{project.name}<Arrow direction="up-right" /></h3>
                <p>{project.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section id="writing" className="site-shell home-section" aria-labelledby="writing-title">
        <div className="section-heading">
            <h2 id="writing-title">Writing archive</h2>
          <Link href="/writing" className="text-link">All articles <Arrow /></Link>
        </div>
        {posts.slice(0, 3).map((post) => (
          <Link className="writing-preview" key={post.slug} href={`/${post.slug}`}>
            <time dateTime={post.date}>{new Date(post.date).toLocaleDateString('en-US', {
              month: 'short', year: 'numeric', timeZone: 'UTC',
            })}</time>
            <h3>{post.title}</h3>
            <small>{post.readTime}</small>
            <Arrow direction="up-right" />
          </Link>
        ))}
      </section>
    </>
  );
}
