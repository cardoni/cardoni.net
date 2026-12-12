import type { Metadata } from 'next';
import Link from 'next/link';
import PortraitDossier from '@/components/PortraitDossier';
import SystemSchematic from '@/components/SystemSchematic';
import {
  CAPABILITY_GROUPS,
  CASE_STUDIES,
  EXPERIENCE_LEDGER,
  HERO_PROOF_ITEMS,
} from '@/data/portfolio';
import { getAllPosts } from '@/lib/mdx';
import { buildPageMetadata, siteConfig } from '@/lib/site';

export const metadata: Metadata = buildPageMetadata({
  title: { absolute: siteConfig.title },
  openGraphTitle: siteConfig.title,
  description: siteConfig.description,
  pathname: '/',
});

const FEATURED_NOTE_SLUGS = [
  'how-to-install-and-configure-openvpn',
  'a-b-testing-with-nginx',
  'parsing-proper-nouns-with-regex',
  'code-academy-has-begun',
];

export default async function HomePage() {
  const allPosts = await getAllPosts();
  const featuredNotes = FEATURED_NOTE_SLUGS
    .map((slug) => allPosts.find((post) => post.slug === slug))
    .filter((post): post is NonNullable<typeof post> => Boolean(post));
  const displayedNotes = featuredNotes.length > 0 ? featuredNotes : allPosts.slice(0, 4);

  const [primaryStudy, ...otherStudies] = CASE_STUDIES;
  const sideStudies = otherStudies.slice(0, 2);
  const secondaryStudies = otherStudies.slice(2);
  const careerPreview = EXPERIENCE_LEDGER.slice(0, 6);

  return (
    <div className="home-page">
      {/* HERO MASTHEAD */}
      <section className="band-bottom" aria-labelledby="hero-heading">
        <div className="site-shell frame-shell hero-grid">
          <div className="hero-main">
            <div className="hero-mobile-portrait">
              <PortraitDossier variant="compact" priority />
            </div>

            <p className="eyebrow">
              Los Angeles, CA · Backend, Cloud Platform &amp; Applied AI
            </p>
            <h1 id="hero-heading" className="hero-title font-reading">
              Production systems built to hold up under pressure.
            </h1>
            <p className="hero-deck">
              I&apos;m Greg Cardoni—a software engineer with over a decade specializing in backend architecture,
              AWS and Azure cloud platforms, and hands-on customer integration. Today I lead platform engineering
              and cloud operations at U.S. Bank while building rigorously evaluated applied AI systems in Python and TypeScript.
            </p>

            <div className="hero-actions">
              <a className="btn-primary" href="#selected-systems">
                Explore Selected Work <span aria-hidden="true">→</span>
              </a>
              <Link className="btn-secondary" href="/about">
                About &amp; Experience
              </Link>
              <a className="btn-secondary btn-mono" href={`mailto:${siteConfig.author.email}`}>
                {siteConfig.author.email}
              </a>
            </div>
          </div>

          <div className="hero-aside">
            <PortraitDossier variant="hero" priority />
          </div>
        </div>
      </section>

      {/* STRUCTURAL PROOF STRIP */}
      <section className="band-bottom" aria-label="Engineering credentials at a glance">
        <dl className="site-shell frame-shell proof-strip">
          {HERO_PROOF_ITEMS.map((item) => (
            <div key={item.kicker} className="proof-cell">
              <dt className="proof-kicker">{item.kicker}</dt>
              <dd className="proof-value">{item.value}</dd>
              <dd className="proof-detail">{item.detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 01 / SELECTED SYSTEMS */}
      <section id="selected-systems" className="band-bottom scroll-reveal" aria-labelledby="systems-heading">
        <div className="site-shell frame-shell section-pad">
          <header className="section-bar">
            <div>
              <p className="section-eyebrow">
                <span className="section-index">01</span>
                <span aria-hidden="true">/</span>
                <span>Selected Systems</span>
              </p>
              <h2 id="systems-heading" className="section-title font-reading">
                Production engineering, migrations, and evaluated AI.
              </h2>
            </div>
            <Link href="/work" className="inline-action">
              Full work index <span aria-hidden="true">→</span>
            </Link>
          </header>

          <div className="systems-asymmetric">
            {/* Featured Primary System Card */}
            <article className="system-card system-card-featured">
              <div className="system-card-accent" aria-hidden="true" />
              <div className="system-featured-top">
                <div className="system-featured-copy">
                  <p className="card-meta">
                    <span className="card-index">{primaryStudy.index}</span>
                    <span>{primaryStudy.domain}</span>
                  </p>
                  <h3 className="font-reading">
                    <Link href={`/work/${primaryStudy.slug}`} className="card-title-link">
                      {primaryStudy.shortTitle}
                    </Link>
                  </h3>
                  <p className="card-body">{primaryStudy.summary}</p>
                </div>
                <div className="system-featured-diagram">
                  <SystemSchematic kind={primaryStudy.schematic} />
                </div>
              </div>

              <dl className="telemetry-grid" aria-label="HearthGuard verified evaluation metrics">
                {primaryStudy.highlights.map((metric) => (
                  <div key={metric.label} className="telemetry-cell">
                    <dt>{metric.label}</dt>
                    <dd>{metric.value}</dd>
                  </div>
                ))}
              </dl>

              <footer className="system-card-footer">
                <ul className="tech-chips" aria-label="Technologies used">
                  {primaryStudy.stack.slice(0, 5).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Link href={`/work/${primaryStudy.slug}`} className="card-cta">
                  Read architecture dossier <span aria-hidden="true">→</span>
                </Link>
              </footer>
            </article>

            {/* Side Stacked Cards (02 & 03) */}
            <div className="systems-stack">
              {sideStudies.map((study) => (
                <article key={study.slug} className="system-card system-card-compact">
                  <p className="card-meta">
                    <span className="card-index">{study.index}</span>
                    <span>{study.period} · {study.domain}</span>
                  </p>
                  <h3 className="font-reading">
                    <Link href={`/work/${study.slug}`} className="card-title-link">
                      {study.shortTitle}
                    </Link>
                  </h3>
                  <p className="card-body">{study.cardNote}</p>
                  <footer className="system-card-footer">
                    <ul className="tech-chips" aria-label="Technologies used">
                      {study.stack.slice(0, 4).map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <Link href={`/work/${study.slug}`} className="card-cta">
                      Case study <span aria-hidden="true">→</span>
                    </Link>
                  </footer>
                </article>
              ))}
            </div>
          </div>

          {/* Secondary Row (04 & 05) */}
          <div className="systems-secondary-row">
            {secondaryStudies.map((study) => (
              <article key={study.slug} className="system-card system-card-compact">
                <p className="card-meta">
                  <span className="card-index">{study.index}</span>
                  <span>{study.period} · {study.domain}</span>
                </p>
                <h3 className="font-reading">
                  <Link href={`/work/${study.slug}`} className="card-title-link">
                    {study.shortTitle}
                  </Link>
                </h3>
                <p className="card-body">{study.cardNote}</p>
                <footer className="system-card-footer">
                  <ul className="tech-chips" aria-label="Technologies used">
                    {study.stack.slice(0, 4).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <Link href={`/work/${study.slug}`} className="card-cta">
                    Case study <span aria-hidden="true">→</span>
                  </Link>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 02 / CAPABILITIES & STACK MATRIX */}
      <section className="band-bottom scroll-reveal" aria-labelledby="capabilities-heading">
        <div className="site-shell frame-shell section-pad">
          <header className="section-bar">
            <div>
              <p className="section-eyebrow">
                <span className="section-index">02</span>
                <span aria-hidden="true">/</span>
                <span>Capabilities &amp; Stack Matrix</span>
              </p>
              <h2 id="capabilities-heading" className="section-title font-reading">
                Where backend depth meets real-world deployment.
              </h2>
            </div>
          </header>

          <div className="capabilities-matrix">
            {CAPABILITY_GROUPS.map((group) => (
              <article key={group.index} className="capability-cell">
                <p className="card-index">{group.index}</p>
                <h3 className="capability-title">{group.title}</h3>
                <p className="capability-summary">{group.summary}</p>
                <ul className="tech-chips" aria-label={`${group.title} technologies`}>
                  {group.technologies.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 03 / EXPERIENCE LEDGER */}
      <section className="band-bottom scroll-reveal" aria-labelledby="ledger-heading">
        <div className="site-shell frame-shell section-pad">
          <header className="section-bar">
            <div>
              <p className="section-eyebrow">
                <span className="section-index">03</span>
                <span aria-hidden="true">/</span>
                <span>Experience Ledger</span>
              </p>
              <h2 id="ledger-heading" className="section-title font-reading">
                From early startups to regulated enterprise clouds.
              </h2>
            </div>
            <Link href="/about#experience" className="inline-action">
              Complete 9-role history <span aria-hidden="true">→</span>
            </Link>
          </header>

          <div className="ledger-list">
            {careerPreview.map((entry) => (
              <details key={entry.company} className="ledger-disclosure">
                <summary className="ledger-row">
                  <span className="ledger-period">{entry.period}</span>
                  <span className="ledger-org">
                    <strong>{entry.company}</strong>
                    <span className="ledger-role">{entry.role}</span>
                  </span>
                  <span className="ledger-focus">{entry.focus}</span>
                  <span className="ledger-tags-col">
                    {entry.technologies.slice(0, 3).map((tag) => (
                      <span key={tag} className="ledger-chip">{tag}</span>
                    ))}
                  </span>
                  <span className="ledger-toggle-icon" aria-hidden="true">+</span>
                </summary>
                <div className="ledger-body">
                  <div className="ledger-body-inner">
                    <p>{entry.summary}</p>
                    <ul>
                      {entry.accomplishments.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                    <div className="ledger-body-footer">
                      <ul className="tech-chips" aria-label={`${entry.company} stack`}>
                        {entry.technologies.map((tag) => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>
                      <div className="ledger-body-links">
                        {entry.caseStudySlug && (
                          <Link href={`/work/${entry.caseStudySlug}`} className="card-cta">
                            Read case study <span aria-hidden="true">→</span>
                          </Link>
                        )}
                        {entry.relatedPostSlug && (
                          <Link href={`/${entry.relatedPostSlug}`} className="card-cta">
                            Read technical guide <span aria-hidden="true">→</span>
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 04 / WRITING & FIELD NOTES */}
      <section id="writing" className="band-bottom scroll-reveal" aria-labelledby="writing-heading">
        <div className="site-shell frame-shell section-pad">
          <header className="section-bar">
            <div>
              <p className="section-eyebrow">
                <span className="section-index">04</span>
                <span aria-hidden="true">/</span>
                <span>Field Notes &amp; How-Tos</span>
              </p>
              <h2 id="writing-heading" className="section-title font-reading">
                Technical writing from the notebook.
              </h2>
            </div>
            <Link href="/writing" className="inline-action">
              All {allPosts.length} notes &amp; archive <span aria-hidden="true">→</span>
            </Link>
          </header>

          <div className="notes-index">
            {displayedNotes.map((post, idx) => (
              <article key={post.slug} className="note-row">
                <Link href={`/${post.slug}`} className="note-row-link">
                  <span className="note-row-index" aria-hidden="true">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="note-row-body">
                    <h3 className="font-reading">{post.title}</h3>
                    <p>{post.excerpt}</p>
                  </div>
                  <div className="note-row-meta">
                    <span>{post.categories[0] || 'Engineering'}</span>
                    <span>{post.readTime}</span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DIRECT CONTACT BAND */}
      <section className="scroll-reveal" aria-labelledby="contact-heading">
        <div className="site-shell frame-shell contact-band">
          <div className="contact-band-copy">
            <p className="eyebrow">Next Chapter // Open to Select Engineering Roles</p>
            <h2 id="contact-heading" className="font-reading">
              Building applied AI into real enterprise stacks?
            </h2>
            <p>
              I&apos;m looking for my next role working closely with teams and customers to move AI capabilities
              out of prototypes and into dependable backend and cloud infrastructure. If you&apos;re hiring
              an engineer who owns the whole surface—architecture, integration, evaluation, and operations—let&apos;s talk.
            </p>
          </div>
          <div className="contact-band-actions">
            <a className="btn-primary" href={`mailto:${siteConfig.author.email}`}>
              Email {siteConfig.author.email} <span aria-hidden="true">→</span>
            </a>
            <div className="contact-band-links">
              <a href="https://www.linkedin.com/in/cardoni" target="_blank" rel="me noopener noreferrer">
                LinkedIn ↗
              </a>
              <a href="https://github.com/cardoni" target="_blank" rel="me noopener noreferrer">
                GitHub ↗
              </a>
              <Link href="/about">Full Resume &amp; Background</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
