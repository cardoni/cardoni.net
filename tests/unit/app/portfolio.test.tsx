import { describe, expect, it, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import HomePage from '@/app/page';
import AboutPage from '@/app/about/page';
import WorkPage, { generateStaticParams } from '@/app/work/[slug]/page';
import WritingPage from '@/app/writing/page';
import sitemap from '@/app/sitemap';
import { projects } from '@/data/work';
import { getAllPosts } from '@/lib/mdx';
import { absoluteUrl } from '@/lib/site';

vi.mock('@/components/ArchiveTimeline', () => ({ default: () => null }));

describe('Engineering portfolio', () => {
  it('presents Greg, professional profiles, and a reachable work section', async () => {
    render(await HomePage());
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Greg Cardoni');
    expect(screen.getByAltText('Greg Cardoni')).toHaveAttribute('src', '/images/greg-cardoni.jpg');
    const work = screen.getByRole('region', { name: 'Selected work' });
    expect(screen.getByRole('link', { name: 'View my work' })).toHaveAttribute('href', `#${work.id}`);
    for (const [name, href] of [
      ['GitHub', 'https://github.com/cardoni'],
      ['LinkedIn', 'https://www.linkedin.com/in/cardoni'],
    ]) {
      const link = screen.getByRole('link', { name });
      expect(link).toHaveAttribute('href', href);
      expect(link).toHaveAttribute('rel', 'me noopener noreferrer');
    }
    for (const project of projects) {
      expect(within(work).getByRole('link', { name: new RegExp(project.name) }))
        .toHaveAttribute('href', `/work/${project.slug}`);
    }
  });

  it('summarizes applied AI, infrastructure and customer work for hiring teams', () => {
    render(<AboutPage />);
    const skills = screen.getByLabelText('Engineering skills');
    expect(skills).toHaveTextContent('model evaluation');
    expect(skills).toHaveTextContent('AWS Lambda');
    expect(skills).toHaveTextContent('JavaScript SDKs');
  });

  it('links professional experience to the article archive and independent code', () => {
    render(<AboutPage />);
    expect(screen.getByRole('region', { name: 'Experience' })).toHaveAttribute('id', 'experience');
    expect(screen.getByRole('link', { name: 'JavaScript SDK' })).toHaveAttribute('href', 'https://github.com/honeinc/hone-sdk/pull/17');
    expect(screen.getByRole('link', { name: 'Ring Summarizer' })).toHaveAttribute('href', 'https://github.com/cardoni/ring-summarizer');
    expect(screen.getByRole('link', { name: 'Read the technical guide' })).toHaveAttribute('href', '/how-to-install-and-configure-openvpn');
  });

  it.each(projects)('publishes a case study for $name with supporting links', async (project) => {
    render(await WorkPage({ params: Promise.resolve({ slug: project.slug }) }));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(project.title);
    for (const { label, href } of project.links) {
      expect(screen.getByRole('link', { name: label })).toHaveAttribute('href', href);
    }
  });

  it('keeps every original post accessible from Writing and the sitemap', async () => {
    render(await WritingPage());
    const posts = await getAllPosts();
    const urls = (await sitemap()).map(({ url }) => url);
    expect(screen.getAllByRole('article')).toHaveLength(posts.length);
    for (const { title, slug } of posts) {
      expect(screen.getByRole('heading', { name: title }).closest('a')).toHaveAttribute('href', `/${slug}`);
      expect(urls).toContain(absoluteUrl(`/${slug}`));
    }
    expect(urls).toContain(absoluteUrl('/writing'));
    for (const { slug } of generateStaticParams()) {
      expect(urls).toContain(absoluteUrl(`/work/${slug}`));
    }
  });
});
