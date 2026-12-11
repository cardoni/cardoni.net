import type { Metadata } from 'next';
import Link from 'next/link';
import Arrow from '@/components/Arrow';
import SocialIcon from '@/components/SocialIcon';
import { buildPageMetadata, serializeJsonLd, siteConfig, SITE_URL } from '@/lib/site';

const description = 'Greg Cardoni is a lead software engineer in Los Angeles working on cloud platforms, backend systems, and independent AI projects.';

export const metadata: Metadata = buildPageMetadata({
  title: 'About',
  openGraphTitle: 'About Greg Cardoni',
  description,
  pathname: '/about',
  profile: { firstName: 'Greg', lastName: 'Cardoni', username: siteConfig.author.handle },
});

const experience = [
  {
    company: 'U.S. Bank',
    dates: '2022 – Present',
    role: 'Lead Software Engineer, Vice President',
    detail: 'I work in platform engineering and cloud operations. In May 2025, I placed second at an AWS GameDay.',
  },
  {
    company: 'Edmunds',
    dates: '2018 – 2020',
    role: 'Software Engineer',
    detail: 'I worked on cloud infrastructure, security, and operations for the automotive research and reviews site.',
  },
  {
    company: 'Hixme',
    dates: '2017 – 2018',
    role: 'Software Engineer',
    detail: 'I led a migration of hundreds of APIs to AWS Lambda, built our backend CI/CD pipelines, and wrote the service that generated health plan enrollment documents.',
    href: '/work/hixme',
  },
  {
    company: 'Float Finance',
    dates: '2015 – 2016',
    role: 'Software Engineer, Data Science',
    detail: 'I led development of a cash flow scoring system and built the Redshift warehouse and R cluster our data scientists used to study millions of transactions.',
    href: '/work/float',
  },
  {
    company: 'Hone',
    dates: '2014 – 2015',
    role: 'Software Engineer',
    detail: 'On a two-person engineering team, I built Node.js APIs, worked directly with customers integrating our JavaScript SDK, and automated the move of our Node.js, MongoDB, and Redis clusters to a private network.',
    href: '/how-to-install-and-configure-openvpn',
  },
  {
    company: 'Yello',
    dates: '2012 – 2013',
    role: 'Software Engineer, Product Marketing',
    detail: 'I guided the first Rails projects, designed APIs for web and mobile clients, and introduced Git, automated testing, and continuous integration. I also mentored developers at The Starter League in Chicago.',
  },
];

export default function AboutPage() {
  return (
    <div className="site-shell about-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd({
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          '@id': `${SITE_URL}/about#profile`,
          url: `${SITE_URL}/about`,
          name: 'About Greg Cardoni',
          mainEntity: { '@id': siteConfig.author.id },
        }) }}
      />
      <div className="about-intro">
        <header>
          <p className="eyebrow">About</p>
          <h1>Greg Cardoni</h1>
          <p>Lead Software Engineer<br />Los Angeles, CA</p>
          <div className="profile-links">
            <SocialIcon platform="github" showLabel />
            <SocialIcon platform="linkedin" showLabel />
          </div>
        </header>
        <div className="narrative">
          <p className="lead">
            My first job in tech was getting 210 writers and editors to work together.
            I was the person asking the engineers for better tools.
          </p>
          <p>
            At Mahalo, I had to know who was working on each assignment and which pieces were ready
            to publish. I’d sit down with the developers to sketch out how the tools ought to work.
            Eventually I wanted to be the one writing the code. In 2012, I moved from Los Angeles to
            Chicago to learn Ruby on Rails at <Link href="/code-academy-has-begun">The Starter League</Link>.
          </p>
          <p>
            A few years later, at Hone, I was on the other side of the table. I helped customers
            integrate our <a href="https://github.com/honeinc/hone-sdk/pull/17">JavaScript SDK</a>,
            used it in our own product, and wrote the documentation.
            I still like to sit with the people who use what I build. Watching someone try to
            follow your instructions is a remarkably good way to find out what you left out.
          </p>
          <p>
            These days I’m a lead engineer in platform engineering at U.S. Bank. Outside work, I build
            AI tools for the home. <Link href="/work/hearthguard">HearthGuard</Link> looks for possible
            falls using body position and movement. <a href="https://github.com/cardoni/ring-summarizer">Ring Summarizer</a> turns
            a day’s worth of doorbell alerts into one morning report. If an alert goes missing, it checks
            the camera history and can use a local vision model to describe still frames.
          </p>
          <p>
            I earned a B.A. in philosophy at Cal State Northridge, graduating cum laude from the honors program.
            One question from that degree keeps coming up in my AI work. What would count as evidence
            that we’re wrong? For a fall detector, that means testing what happens when someone sits
            down hard on a couch.
          </p>
          <p>
            I’m interested in working directly with customers to figure out where AI can help,
            then building the services, tests, and infrastructure to run it in production.{' '}
            <a href={`mailto:${siteConfig.author.email}`}>Get in touch</a>.
          </p>
        </div>
        <dl className="skills" aria-label="Engineering skills">
          <div>
            <dt className="eyebrow">Applied AI</dt>
            <dd>Python, ONNX, computer vision, model evaluation, local inference with Ollama</dd>
          </div>
          <div>
            <dt className="eyebrow">Backend &amp; data</dt>
            <dd>Node.js, Ruby on Rails, PostgreSQL, MongoDB, Redis, Amazon Redshift</dd>
          </div>
          <div>
            <dt className="eyebrow">Infrastructure</dt>
            <dd>AWS Lambda, Docker, GitHub Actions, CI/CD, monitoring, private networking</dd>
          </div>
          <div>
            <dt className="eyebrow">Customer integration</dt>
            <dd>API design, JavaScript SDKs, technical demos, documentation, developer training</dd>
          </div>
        </dl>
      </div>
      <section id="experience" aria-labelledby="experience-title">
        <div className="section-heading">
          <h2 id="experience-title">Experience</h2>
          <a className="text-link" href="https://www.linkedin.com/in/cardoni">LinkedIn <Arrow direction="up-right" /></a>
        </div>
        {experience.map(({ company, dates, role, detail, href }) => (
          <article className="job" key={company}>
            <div><h3>{company}</h3><p>{dates}</p></div>
            <div>
              <h4>{role}</h4>
              <p>{detail}</p>
              {href && <Link className="text-link" href={href}>
                {href.startsWith('/work/') ? 'Read case study' : 'Read the technical guide'} <Arrow />
              </Link>}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
