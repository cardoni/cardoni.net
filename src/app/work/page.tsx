import type { Metadata } from 'next';
import Link from 'next/link';
import SystemSchematic from '@/components/SystemSchematic';
import { CASE_STUDIES, OPEN_SOURCE_HIGHLIGHTS } from '@/data/portfolio';
import { buildPageMetadata } from '@/lib/site';

const description =
  'Selected engineering systems, architecture dossiers, cloud platform migrations, and public GitHub work by Greg Cardoni.';

export const metadata: Metadata = buildPageMetadata({
  title: 'Selected Work',
  openGraphTitle: 'Selected Engineering Work — Greg Cardoni',
  description,
  pathname: '/work',
});

export default function WorkIndexPage() {
  return (
    <div className="work-page">
      <section className="band-bottom">
        <header className="site-shell frame-shell page-masthead">
          <p className="eyebrow eyebrow-ruled">Selected Work // Architecture &amp; Delivery</p>
          <h1 className="font-reading">Systems shipped, migrated, and measured.</h1>
          <p className="page-masthead-deck">
            Case studies across applied AI pipelines, serverless migrations, real-time fintech data platforms,
            customer SDK integrations, and multi-cloud enterprise operations.
          </p>
        </header>
      </section>

      <section className="band-bottom" aria-labelledby="case-studies-heading">
        <div className="site-shell frame-shell section-pad">
          <header className="section-bar">
            <div>
              <p className="section-eyebrow">
                <span className="section-index">01</span>
                <span aria-hidden="true">/</span>
                <span>Architecture Dossiers</span>
              </p>
              <h2 id="case-studies-heading" className="section-title font-reading">
                Five technical walkthroughs.
              </h2>
            </div>
          </header>

          <div className="work-dossier-list">
            {CASE_STUDIES.map((study) => (
              <article key={study.slug} className="work-dossier-row">
                <div className="work-dossier-schematic">
                  <SystemSchematic kind={study.schematic} />
                </div>

                <div className="work-dossier-main">
                  <p className="card-meta">
                    <span className="card-index">{study.index}</span>
                    <span>{study.period} · {study.context} · {study.domain}</span>
                  </p>
                  <h3 className="font-reading">
                    <Link href={`/work/${study.slug}`} className="card-title-link">
                      {study.shortTitle}
                    </Link>
                  </h3>
                  <p className="card-body">{study.summary}</p>

                  <dl className="telemetry-inline">
                    {study.highlights.slice(0, 3).map((metric) => (
                      <div key={metric.label}>
                        <dt>{metric.label}</dt>
                        <dd>{metric.value}</dd>
                      </div>
                    ))}
                  </dl>

                  <footer className="system-card-footer">
                    <ul className="tech-chips">
                      {study.stack.map((tech) => (
                        <li key={tech}>{tech}</li>
                      ))}
                    </ul>
                    <Link href={`/work/${study.slug}`} className="card-cta">
                      Open dossier <span aria-hidden="true">→</span>
                    </Link>
                  </footer>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band-bottom" aria-labelledby="enterprise-cloud-heading">
        <div className="site-shell frame-shell section-pad">
          <header className="section-bar">
            <div>
              <p className="section-eyebrow">
                <span className="section-index">02</span>
                <span aria-hidden="true">/</span>
                <span>Enterprise Cloud Platforms</span>
              </p>
              <h2 id="enterprise-cloud-heading" className="section-title font-reading">
                Regulated operations across AWS and Azure.
              </h2>
            </div>
            <Link href="/about#experience" className="inline-action">
              Experience ledger <span aria-hidden="true">→</span>
            </Link>
          </header>

          <div className="enterprise-grid">
            <article className="capability-cell">
              <p className="card-meta">
                <span className="card-index">2022–Present</span>
                <span>U.S. Bank · VP, Lead Software Engineer</span>
              </p>
              <h3 className="capability-title">Platform Engineering &amp; Cloud Operations</h3>
              <p className="capability-summary">
                Hands-on platform engineering and daily cloud operations across AWS and Microsoft Azure PaaS
                services inside a regulated banking environment—balancing developer velocity, security governance,
                resilience, and observability. Finished 2nd place in the U.S. Bank AWS GameDay (May 2025).
              </p>
              <ul className="tech-chips">
                <li>AWS PaaS</li>
                <li>Azure PaaS</li>
                <li>Platform Engineering</li>
                <li>IaC &amp; CI/CD</li>
                <li>Security &amp; Compliance</li>
              </ul>
            </article>

            <article className="capability-cell">
              <p className="card-meta">
                <span className="card-index">2018–2020</span>
                <span>Edmunds · Software Engineer</span>
              </p>
              <h3 className="capability-title">Cloud Infrastructure, Security &amp; Operations</h3>
              <p className="capability-summary">
                Built, hardened, and operated AWS infrastructure for one of the highest-traffic automotive
                research platforms on the web—focusing on container compute, HTTPS ingress, VPC networking,
                deployment automation, and production observability.
              </p>
              <ul className="tech-chips">
                <li>AWS ECS / Fargate</li>
                <li>VPC &amp; Route 53</li>
                <li>Cloud Security</li>
                <li>Docker &amp; CI/CD</li>
                <li>Observability</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section aria-labelledby="work-oss-heading">
        <div className="site-shell frame-shell section-pad">
          <header className="section-bar">
            <div>
              <p className="section-eyebrow">
                <span className="section-index">03</span>
                <span aria-hidden="true">/</span>
                <span>Open Source &amp; Recent Builds</span>
              </p>
              <h2 id="work-oss-heading" className="section-title font-reading">
                Repositories &amp; upstream contributions.
              </h2>
            </div>
            <a
              className="inline-action"
              href="https://github.com/cardoni"
              target="_blank"
              rel="me noopener noreferrer"
            >
              View GitHub <span aria-hidden="true">↗</span>
            </a>
          </header>

          <div className="oss-grid">
            {OPEN_SOURCE_HIGHLIGHTS.map((item) => (
              <article key={item.name} className="oss-card">
                <p className="card-meta">
                  <span className="card-index">{item.period}</span>
                  <span>{item.kind}</span>
                </p>
                <h3>
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="card-title-link">
                    {item.name} <span aria-hidden="true">↗</span>
                  </a>
                </h3>
                <p className="card-body">{item.summary}</p>
                <ul className="tech-chips">
                  {item.stack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
