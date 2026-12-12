import type { Metadata } from 'next';
import Link from 'next/link';
import PortraitDossier from '@/components/PortraitDossier';
import {
  CAPABILITY_GROUPS,
  EXPERIENCE_LEDGER,
  OPEN_SOURCE_HIGHLIGHTS,
} from '@/data/portfolio';
import { buildPageMetadata, serializeJsonLd, siteConfig, SITE_URL } from '@/lib/site';

const description =
  'About Greg Cardoni — VP, Lead Software Engineer with 14+ years in backend systems, AWS & Azure cloud platforms, customer integrations, and evaluated applied AI.';

export const metadata: Metadata = buildPageMetadata({
  title: 'About',
  openGraphTitle: 'About Greg Cardoni — Backend, Cloud Platform & Applied AI',
  description,
  pathname: '/about',
  profile: {
    firstName: 'Greg',
    lastName: 'Cardoni',
    username: siteConfig.author.handle,
  },
});

const profileJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': `${SITE_URL}/about#profile`,
  url: `${SITE_URL}/about`,
  name: 'About Greg Cardoni',
  mainEntity: {
    '@type': 'Person',
    '@id': siteConfig.author.id,
    name: siteConfig.author.name,
    jobTitle: 'Lead Software Engineer, Platform Engineering & Cloud Operations',
    url: SITE_URL,
    email: `mailto:${siteConfig.author.email}`,
    description,
    sameAs: siteConfig.author.sameAs,
    worksFor: {
      '@type': 'Organization',
      name: 'U.S. Bank',
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'California State University, Northridge',
    },
    knowsAbout: [
      'Backend engineering',
      'AWS PaaS',
      'Azure PaaS',
      'Platform engineering',
      'Applied AI',
      'Model evaluation',
      'Customer SDK integration',
      'Philosophy',
    ],
  },
};

export default function AboutPage() {
  return (
    <div className="about-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(profileJsonLd) }}
      />

      {/* ABOUT MASTHEAD */}
      <section className="band-bottom">
        <header className="site-shell frame-shell about-masthead">
          <div className="about-masthead-copy">
            <p className="eyebrow eyebrow-ruled">About / Greg Cardoni</p>
            <h1 className="font-reading">
              From editorial rooms to cloud platforms and evaluated AI.
            </h1>
            <p className="about-masthead-deck">
              Fourteen years of shipping backend services, multi-cloud infrastructure across AWS and Azure,
              and customer-facing technical integrations—guided by a habit of testing assumptions before trusting them in production.
            </p>
          </div>
          <div className="about-masthead-portrait">
            <PortraitDossier variant="compact" priority />
          </div>
        </header>
      </section>

      {/* NARRATIVE + ARCHITECTURAL DOSSIER */}
      <section className="band-bottom">
        <div className="site-shell frame-shell about-story-grid">
          <article className="about-narrative">
            <p className="narrative-lead">
              My first job in technology wasn&apos;t writing code—it was running operations for 210 remote
              writers and editors at Mahalo.com, a top-200 site serving 13 million monthly visitors.
            </p>
            <p>
              To keep that operation moving, I spent half my week sitting beside engineers sketching
              assignment trackers, review queues, and publishing workflows. Before long, I wanted to build
              the systems myself. After a stint running product launches and weekly all-hands keynotes
              alongside the CMO at Spire.io, I moved from Los Angeles to Chicago in 2012 to study Ruby on Rails
              at <Link href="/code-academy-has-begun">The Starter League</Link>, stayed on as a mentor, and joined
              Yello.co—where I championed the team&apos;s move from PHP to Rails and helped introduce Git,
              test-driven development, continuous integration, and RESTful APIs.
            </p>
            <p>
              Those early startup years taught me to stay close to the people actually using what I build.
              At <Link href="/work/hone">Hone</Link>, on a two-person engineering team, I lived on both sides of our
              API surface: building standalone Node.js services, standardizing our JavaScript SDK, sitting
              directly with external clients to get their integrations working, and building live VC demos
              that parsed publisher pages into interactive quizzes. When our shared cloud network needed real
              isolation, I designed an encrypted OpenVPN layer and automated the migration of our Node, MongoDB,
              and Redis clusters onto it.
            </p>
            <p>
              From there, my work deepened into data infrastructure, backend scale, and cloud operations.
              At <Link href="/work/float-finance">Float Finance</Link>, I partnered directly with founders and data
              scientists to turn tens of millions of checking and savings transactions into a real-time cash-flow
              underwriting engine backed by Amazon Redshift and an R simulation cluster.
              At <Link href="/work/hixme">Hixme</Link>, I led the migration of hundreds of disparate healthcare APIs
              onto AWS Lambda with the Serverless Framework, engineered the team&apos;s first PR-gated microservice
              release workflow, wired CI/CD into Slack, and ran weekly engineering lunch-and-learns.
            </p>
            <p>
              At Edmunds, I focused full-time on AWS cloud infrastructure, security, and production operations
              for tens of millions of monthly automotive shoppers. Since 2022, I&apos;ve served as a Lead Software
              Engineer and Vice President in Platform Engineering and Cloud Operations at U.S. Bank—working daily
              across both AWS and Azure and their core PaaS offerings to give engineering teams secure, compliant,
              and reliable paths to production. In May 2025, I finished second place in the bank&apos;s AWS GameDay.
            </p>
            <p>
              Lately, I&apos;ve been applying that exact backend and operational discipline to applied AI.
              My independent project <Link href="/work/hearthguard">HearthGuard</Link> is a video-only senior
              fall-detection platform built in Python 3.12, ONNX, and PostgreSQL with five Architecture Decision
              Records, strict audio and biometric privacy invariants, and a three-tier evaluation harness spanning
              synthetic camera-angle matrices and real accident holdout clips.{' '}
              <Link href="/work/ring-summarizer">Ring Summarizer</Link> tackles messy consumer APIs by reconciling
              transient push payloads with periodic event polling and local Ollama vision inference.
            </p>
            <p>
              Before engineering, I graduated cum laude from the Honors Program in Philosophy at California State
              University, Northridge. One habit from that training shows up in every infrastructure migration and
              AI evaluation I run: state your assumptions plainly, test the cases most likely to prove you wrong,
              and treat a working demo as the starting line rather than the finish.
            </p>
            <p>
              I&apos;m now looking for my next role—working directly alongside customers and technical teams to
              scope complex problems and engineer the backend services, cloud infrastructure, and evaluation
              systems that make applied AI dependable in production.
            </p>
          </article>

          <aside className="about-dossier-col" aria-label="Greg Cardoni dossier">
            <div className="dossier-box">
              <p className="eyebrow">Dossier</p>
              <dl className="dossier-list">
                <div>
                  <dt>Current Role</dt>
                  <dd>VP, Lead Software Engineer · Platform Engineering &amp; Cloud Operations, U.S. Bank</dd>
                </div>
                <div>
                  <dt>Location</dt>
                  <dd>Greater Los Angeles, CA</dd>
                </div>
                <div>
                  <dt>Cloud Depth</dt>
                  <dd>AWS &amp; Microsoft Azure (core PaaS, serverless, containers, networking, security, IaC)</dd>
                </div>
                <div>
                  <dt>Applied AI Focus</dt>
                  <dd>Python 3.12, ONNX vision pipelines, local &amp; cloud VLMs, deterministic eval harnesses</dd>
                </div>
                <div>
                  <dt>Education</dt>
                  <dd>
                    B.A. Philosophy, Honors Program — CSU Northridge (Cum Laude, 3.8 GPA, Dean&apos;s List, Co-President Student Philosophy Society)
                  </dd>
                </div>
                <div>
                  <dt>Global Study</dt>
                  <dd>Semester at Sea (University of Virginia academic sponsor — 10 countries)</dd>
                </div>
                <div>
                  <dt>Recognition</dt>
                  <dd>2nd Place · U.S. Bank AWS GameDay (May 2025) · GitHub Arctic Code Vault Contributor</dd>
                </div>
              </dl>

              <div className="dossier-actions">
                <a className="btn-primary" href={`mailto:${siteConfig.author.email}`}>
                  {siteConfig.author.email}
                </a>
                <div className="dossier-links">
                  <a href="https://www.linkedin.com/in/cardoni" target="_blank" rel="me noopener noreferrer">
                    LinkedIn ↗
                  </a>
                  <a href="https://github.com/cardoni" target="_blank" rel="me noopener noreferrer">
                    GitHub ↗
                  </a>
                  <a href="https://x.com/cardoni" target="_blank" rel="me noopener noreferrer">
                    X ↗
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* COMPLETE EXPERIENCE LEDGER */}
      <section id="experience" className="band-bottom scroll-reveal" aria-labelledby="experience-heading">
        <div className="site-shell frame-shell section-pad">
          <header className="section-bar">
            <div>
              <p className="section-eyebrow">
                <span className="section-index">01</span>
                <span aria-hidden="true">/</span>
                <span>Experience Ledger (2010–Present)</span>
              </p>
              <h2 id="experience-heading" className="section-title font-reading">
                Full career history &amp; systems delivered.
              </h2>
            </div>
            <a
              className="inline-action"
              href="https://www.linkedin.com/in/cardoni"
              target="_blank"
              rel="me noopener noreferrer"
            >
              LinkedIn Profile <span aria-hidden="true">↗</span>
            </a>
          </header>

          <div className="full-ledger">
            {EXPERIENCE_LEDGER.map((entry) => (
              <article key={`${entry.company}-${entry.period}`} className="full-ledger-entry">
                <div className="full-ledger-meta">
                  <p className="ledger-period">{entry.period}</p>
                  <p className="full-ledger-location">{entry.location}</p>
                  {entry.recognition && (
                    <p className="ledger-recognition">{entry.recognition}</p>
                  )}
                </div>

                <div className="full-ledger-content">
                  <div className="full-ledger-header">
                    <h3>{entry.company}</h3>
                    <p className="full-ledger-role">
                      {entry.role}
                      {entry.subtitle ? ` — ${entry.subtitle}` : ''}
                    </p>
                  </div>
                  <p className="full-ledger-summary">{entry.summary}</p>
                  <ul className="full-ledger-bullets">
                    {entry.accomplishments.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="full-ledger-footer">
                    <ul className="tech-chips" aria-label={`${entry.company} technologies`}>
                      {entry.technologies.map((tech) => (
                        <li key={tech}>{tech}</li>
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
                          Read related guide <span aria-hidden="true">→</span>
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CORE CAPABILITIES */}
      <section className="band-bottom scroll-reveal" aria-labelledby="about-skills-heading">
        <div className="site-shell frame-shell section-pad">
          <header className="section-bar">
            <div>
              <p className="section-eyebrow">
                <span className="section-index">02</span>
                <span aria-hidden="true">/</span>
                <span>Technical Inventory</span>
              </p>
              <h2 id="about-skills-heading" className="section-title font-reading">
                Tools, platforms, and engineering practices.
              </h2>
            </div>
          </header>

          <div className="capabilities-matrix">
            {CAPABILITY_GROUPS.map((group) => (
              <article key={group.index} className="capability-cell">
                <p className="card-index">{group.index}</p>
                <h3 className="capability-title">{group.title}</h3>
                <p className="capability-summary">{group.summary}</p>
                <ul className="tech-chips">
                  {group.technologies.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* OPEN SOURCE & PROTOTYPES */}
      <section className="scroll-reveal" aria-labelledby="oss-heading">
        <div className="site-shell frame-shell section-pad">
          <header className="section-bar">
            <div>
              <p className="section-eyebrow">
                <span className="section-index">03</span>
                <span aria-hidden="true">/</span>
                <span>Public Code &amp; Upstream Work</span>
              </p>
              <h2 id="oss-heading" className="section-title font-reading">
                Code you can inspect directly on GitHub.
              </h2>
            </div>
            <a
              className="inline-action"
              href="https://github.com/cardoni"
              target="_blank"
              rel="me noopener noreferrer"
            >
              github.com/cardoni <span aria-hidden="true">↗</span>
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
