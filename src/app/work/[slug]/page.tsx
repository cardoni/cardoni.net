import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Arrow from '@/components/Arrow';
import WorkArt from '@/components/WorkArt';
import { projects } from '@/data/work';
import { buildPageMetadata } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject({ params }: Props) {
  const { slug } = await params;
  return projects.find((item) => item.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const project = await getProject(props);
  return buildPageMetadata({
    title: project.name,
    openGraphTitle: project.title,
    description: project.summary,
    pathname: `/work/${project.slug}`,
  });
}

export default async function WorkPage(props: Props) {
  const project = await getProject(props);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <article className="site-shell project-page">
      <Link href="/#work" className="text-link"><Arrow direction="left" /> Selected work</Link>
      <header className="project-intro">
        <div>
          <p className="eyebrow">{project.name} / {project.field}</p>
          <h1>{project.title}</h1>
          <p>{project.role}</p>
        </div>
        <WorkArt slug={project.slug} />
      </header>
      <div className="project-body">
        <aside>
          <h2 className="eyebrow">Tools &amp; techniques</h2>
          <ul>{project.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
          {project.links.map(({ label, href }) => (
            <a key={href} href={href} className="text-link">{label}<Arrow direction="up-right" /></a>
          ))}
        </aside>
        <div className="narrative">
          {project.sections.map(({ title, text }) => (
            <section key={title}>
              <h2>{title}</h2>
              <p>{text}</p>
            </section>
          ))}
        </div>
      </div>
      <Link className="next-work" href={`/work/${next.slug}`}>
        <span className="eyebrow">Next project</span>
        {next.name} <Arrow />
      </Link>
    </article>
  );
}
