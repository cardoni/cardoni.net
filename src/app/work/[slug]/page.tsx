import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SystemSchematic from '@/components/SystemSchematic';
import { CASE_STUDIES, getCaseStudyBySlug } from '@/data/portfolio';
import { buildPageMetadata, siteConfig } from '@/lib/site';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    return {
      title: 'Case study not found',
      robots: { index: false, follow: false },
    };
  }

  return buildPageMetadata({
    title: `${study.name} — Case Study`,
    openGraphTitle: study.shortTitle,
    description: study.summary,
    pathname: `/work/${study.slug}`,
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  const currentIndex = CASE_STUDIES.findIndex((item) => item.slug === study.slug);
  const prevStudy = currentIndex > 0 ? CASE_STUDIES[currentIndex - 1] : null;
  const nextStudy = currentIndex < CASE_STUDIES.length - 1 ? CASE_STUDIES[currentIndex + 1] : null;

  return (
    <div className="case-study-page">
      <section className="band-bottom">
        <div className="site-shell frame-shell case-study-header">
          <Link href="/work" className="article-back">
            <span aria-hidden="true">←</span> All selected work
          </Link>

          <div className="case-study-hero">
            <div className="case-study-hero-copy">
              <p className="section-eyebrow">
                <span className="section-index">{study.index}</span>
                <span aria-hidden="true">/</span>
                <span>{study.context} · {study.period}</span>
              </p>
              <h1 className="font-reading">{study.title}</h1>
              <p className="case-study-deck">{study.summary}</p>
              <ul className="tech-chips" aria-label="Technologies used">
                {study.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </div>

            <div className="case-study-hero-schematic">
              <div className="schematic-plate">
                <p className="schematic-plate-label">
                  {`FIG. ${study.index} // SYSTEM TOPOLOGY`}
                </p>
                <SystemSchematic kind={study.schematic} />
                <p className="schematic-plate-caption">{study.domain}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TELEMETRY METRIC STRIP */}
      <section className="band-bottom" aria-label="Key system metrics">
        <dl className="site-shell frame-shell proof-strip">
          {study.highlights.map((metric) => (
            <div key={metric.label} className="proof-cell">
              <dt className="proof-kicker">{metric.label}</dt>
              <dd className="proof-value">{metric.value}</dd>
              {metric.detail && <dd className="proof-detail">{metric.detail}</dd>}
            </div>
          ))}
        </dl>
      </section>

      {/* ARCHITECTURAL BODY */}
      <section className="band-bottom">
        <div className="site-shell frame-shell case-study-body">
          <div className="case-study-sections">
            {study.sections.map((section) => (
              <section key={section.heading} className="case-study-section">
                <p className="eyebrow">{section.eyebrow}</p>
                <h2 className="font-reading">{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.bullets && (
                  <ul className="full-ledger-bullets">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {study.benchmarks && study.benchmarks.length > 0 && (
              <section className="case-study-section" aria-labelledby="benchmarks-heading">
                <p className="eyebrow">Recorded Evaluation Results</p>
                <h2 id="benchmarks-heading" className="font-reading">
                  Benchmark &amp; replay matrix
                </h2>
                <div className="benchmark-table-wrap">
                  <table className="benchmark-table">
                    <thead>
                      <tr>
                        <th scope="col">Suite</th>
                        <th scope="col">Scope</th>
                        <th scope="col">Measured Metric</th>
                        <th scope="col">Recorded Result</th>
                      </tr>
                    </thead>
                    <tbody>
                      {study.benchmarks.map((row) => (
                        <tr key={row.suite}>
                          <td><strong>{row.suite}</strong></td>
                          <td>{row.scope}</td>
                          <td>{row.metric}</td>
                          <td className="benchmark-result">{row.result}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}
          </div>

          <aside className="case-study-sidebar" aria-label="References and artifacts">
            <div className="dossier-box">
              <p className="eyebrow">Public Artifacts &amp; Links</p>
              <ul className="artifact-link-list">
                {study.links.map((item) => {
                  const isExternal = /^https?:\/\//.test(item.href);
                  return (
                    <li key={item.href}>
                      {isExternal ? (
                        <a href={item.href} target="_blank" rel="noopener noreferrer">
                          <span>{item.label} ↗</span>
                          {item.note && <small>{item.note}</small>}
                        </a>
                      ) : (
                        <Link href={item.href}>
                          <span>{item.label} →</span>
                          {item.note && <small>{item.note}</small>}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className="dossier-actions">
                <a className="btn-primary" href={`mailto:${siteConfig.author.email}`}>
                  Discuss this architecture
                </a>
                <Link className="btn-secondary" href="/about">
                  Full Experience Ledger
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* PREV / NEXT NAVIGATION */}
      <nav className="site-shell frame-shell case-study-pager" aria-label="Other case studies">
        <div className="pager-slot">
          {prevStudy ? (
            <Link href={`/work/${prevStudy.slug}`} className="pager-link">
              <span className="eyebrow">← Previous Dossier</span>
              <strong className="font-reading">{prevStudy.shortTitle}</strong>
            </Link>
          ) : (
            <Link href="/work" className="pager-link">
              <span className="eyebrow">← Index</span>
              <strong className="font-reading">Back to Selected Work</strong>
            </Link>
          )}
        </div>
        <div className="pager-slot pager-slot-right">
          {nextStudy ? (
            <Link href={`/work/${nextStudy.slug}`} className="pager-link">
              <span className="eyebrow">Next Dossier →</span>
              <strong className="font-reading">{nextStudy.shortTitle}</strong>
            </Link>
          ) : (
            <Link href="/writing" className="pager-link">
              <span className="eyebrow">Continue →</span>
              <strong className="font-reading">Browse Technical Writing</strong>
            </Link>
          )}
        </div>
      </nav>
    </div>
  );
}
