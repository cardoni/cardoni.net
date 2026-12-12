export interface TelemetryMetric {
  label: string;
  value: string;
  detail?: string;
}

export interface CaseStudySection {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface CaseStudyBenchmarkRow {
  suite: string;
  scope: string;
  metric: string;
  result: string;
}

export interface ExternalLinkItem {
  label: string;
  href: string;
  note?: string;
}

export interface CaseStudy {
  slug: string;
  index: string;
  name: string;
  shortTitle: string;
  title: string;
  domain: string;
  context: string;
  period: string;
  featured?: boolean;
  schematic: 'floor-cluster' | 'serverless-mesh' | 'event-reconciler' | 'cashflow-pipeline' | 'private-network';
  summary: string;
  cardNote: string;
  stack: string[];
  highlights: TelemetryMetric[];
  sections: CaseStudySection[];
  benchmarks?: CaseStudyBenchmarkRow[];
  links: ExternalLinkItem[];
}

export interface CapabilityGroup {
  index: string;
  title: string;
  summary: string;
  technologies: string[];
}

export interface ExperienceEntry {
  company: string;
  role: string;
  subtitle?: string;
  period: string;
  location: string;
  focus: string;
  summary: string;
  accomplishments: string[];
  technologies: string[];
  caseStudySlug?: string;
  relatedPostSlug?: string;
  recognition?: string;
}

export interface OpenSourceHighlight {
  name: string;
  kind: 'Repository' | 'Upstream PR';
  period: string;
  summary: string;
  stack: string[];
  href: string;
}

export interface ProofItem {
  kicker: string;
  value: string;
  detail: string;
}

export const HERO_PROOF_ITEMS: ProofItem[] = [
  {
    kicker: '01 · Tenure',
    value: '14+ Years',
    detail: 'Shipping production backend, data, and cloud systems',
  },
  {
    kicker: '02 · Multi-Cloud',
    value: 'AWS & Azure',
    detail: 'Core PaaS, serverless, containers, IAM, and IaC',
  },
  {
    kicker: '03 · Leadership',
    value: 'VP, Lead Engineer',
    detail: 'Platform Engineering & Cloud Ops at U.S. Bank',
  },
  {
    kicker: '04 · Applied AI',
    value: 'Evaluated Systems',
    detail: 'ONNX vision pipelines, local VLMs, and replay harnesses',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'hearthguard',
    index: '01',
    name: 'HearthGuard',
    shortTitle: 'HearthGuard — Video-only fall detection & evaluation harness',
    title: 'Detecting long lies without losing track of the room',
    domain: 'Applied AI · Computer Vision · Evaluation',
    context: 'Independent System',
    period: '2026',
    featured: true,
    schematic: 'floor-cluster',
    summary:
      'A privacy-first, video-only senior safety platform built in Python 3.12 and ONNX. Designed to catch real falls and extended floor stays—even across occlusions and blind spots—backed by deterministic replay testing and wild-footage benchmarks.',
    cardNote:
      'Real-time ONNX pose inference, spatial floor-cluster state persistence, Postgres priority queuing, and a multi-benchmark evaluation harness.',
    stack: ['Python 3.12', 'ONNX Runtime', 'RTMDet / RTMPose', 'PostgreSQL', 'Next.js', 'GitHub Actions', 'Fly.io'],
    highlights: [
      { label: 'OOPS-Fall Fallen State F1', value: '96.5%', detail: '27 real accident clips (frozen holdout)' },
      { label: 'DOWN_STATE Persistence', value: '100%', detail: 'Zero cluster resets under occlusion' },
      { label: 'Wild Negative False Alarms', value: '0', detail: 'Zero alerts on non-fall holdout clips' },
      { label: 'Median State Latency', value: '1.27s', detail: '0.47s fall event · 5.94s incident' },
    ],
    sections: [
      {
        eyebrow: 'The problem',
        heading: 'Motion alerts miss slow falls—and single frames lie',
        paragraphs: [
          'Consumer cameras notify on motion, not on whether someone failed to get back up. A person lying on the carpet might be stretching, napping on a couch, or suffering a long lie after slipping behind a chair. Single-frame posture classifiers trigger constant false alarms on living-room furniture and break down the moment an object briefly occludes the subject.',
          'HearthGuard reframes detection as a stateful spatial and temporal problem. Five Architecture Decision Records establish strict boundaries from day one: a unified Python 3.12 backend with a Postgres priority queue (live safety events preempt background reprocessing), vendor-agnostic TelemetryEvent contracts, and hard privacy invariants enforced in code.',
        ],
      },
      {
        eyebrow: 'Architecture',
        heading: 'Spatial floor clusters, perspective calibration, and privacy guardrails',
        paragraphs: [
          'The vision pipeline runs Apache-2.0 COCO-only ONNX weights (RTMDet-tiny + RTMPose-s) paired with a delta-time-aware ByteTrack tracker. Because trackers routinely assign a brand-new track ID when a person reappears from behind furniture, a naive per-track timer resets right when reliability matters most.',
          'HearthGuard decouples elapsed DOWN_STATE timing from track IDs by anchoring state machines to calibrated 2D floor-plane clusters learned per camera, combined with ankle-anchored exclusion polygons for beds and couches and blind-spot disappearance tracking.',
        ],
        bullets: [
          'Strictly video-only ingest (RTSPS via PyAV with WHEP/aiortc fallback) enforcing zero decoded audio packets and zero facial recognition or biometrics.',
          'Owner-gated operations console with Dry-Run Diff -> Promote pipeline versioning so candidate vision thresholds replay silently against historical clips before sending live SMS or voice alerts.',
          'Strict model and dataset licensing hygiene: production ONNX weights stay strictly Apache-2.0/COCO while non-commercial academic datasets remain isolated to offline evaluation.',
        ],
      },
      {
        eyebrow: 'Evaluation',
        heading: 'Replacing intuition with replay matrices and frozen holdouts',
        paragraphs: [
          'Every model or state-machine change passes through three progressive tiers: a 14-scenario CI ship-gate suite checking recall, 60-second long-lie coverage, and compute budget; a 36-scenario procedural matrix across three camera mounts (high corner wide, eye-level wall, ceiling overhead) covering hard couch sits, IR night mode, and caregiver help-ups; and the pinned OmniFall benchmark.',
          'Keeping an untouched wild holdout (OOPS-Fall, 27 real accident clips) caught regressions that synthetic scenes never exposed and validated that the floor-cluster state machine stayed intact under real-world camera jitter.',
        ],
      },
    ],
    benchmarks: [
      {
        suite: 'Phase 0 CI Ship-Gate Suite',
        scope: '14 deterministic scenarios (CI-gated)',
        metric: '5 / 5 operational gates',
        result: 'Pass (recall ≥90%, long-lie ≥95%, p95 TTA ≤60s)',
      },
      {
        suite: 'Multi-Vantage Scenario Matrix',
        scope: '36 scenarios · 12 families × 3 camera mounts',
        metric: 'Fall Event F1 / Fallen State F1',
        result: '100.0% / 100.0% (up from 88.9% / 94.7%)',
      },
      {
        suite: 'OmniFall Staged (OF-Staged)',
        scope: '37 GMDCSA24 clips @ 5 fps',
        metric: 'Fallen State Recall / Neg FA',
        result: '94.1% recall · Neg FA halved (20% → 10%)',
      },
      {
        suite: 'OOPS-Fall Wild Holdout (of-itw)',
        scope: '27 real accident clips (single frozen run)',
        metric: 'Fallen State F1 / Persistence / Wild Neg FA',
        result: '96.5% F1 · 100% persistence · 0 false alarms',
      },
    ],
    links: [
      { label: 'Source repository', href: 'https://github.com/cardoni/hearthguard', note: 'Python 3.12 · Next.js · ADRs' },
      { label: 'Evaluation harness & benchmarks', href: 'https://github.com/cardoni/hearthguard/tree/main/eval', note: 'CI gates, 36-case matrix & OmniFall' },
    ],
  },
  {
    slug: 'hixme',
    index: '02',
    name: 'Hixme',
    shortTitle: 'Hixme — Migrating Hundreds of APIs to AWS Lambda',
    title: 'Moving hundreds of healthcare APIs to serverless with repeatable guardrails',
    domain: 'Cloud Platform · AWS Lambda · CI/CD',
    context: 'Kleiner Perkins–Backed Benefits Platform',
    period: '2017–2018',
    schematic: 'serverless-mesh',
    summary:
      'Led the backend migration of hundreds of disparate APIs to AWS Lambda and the Serverless Framework, established the team’s first PR-gated release pattern, and wired CI/CD visibility directly into Slack.',
    cardNote:
      'Event-driven AWS Lambda & Serverless architecture, Slack-integrated CI/CD, PR-gated microservice releases, and in-browser signed enrollment PDFs.',
    stack: ['AWS Lambda', 'Serverless Framework', 'API Gateway', 'Node.js', 'CI/CD', 'Slack', 'Webpack'],
    highlights: [
      { label: 'Migration Scope', value: '100s of APIs', detail: 'Consolidated into event-driven Lambda services' },
      { label: 'Release Governance', value: 'PR-Gated', detail: 'Engineered first approval-gated microservice' },
      { label: 'Upstream Patch', value: 'PR #36', detail: 'Fixed serverless-plugin-webpack build lifecycle' },
      { label: 'Team Enablement', value: 'Weekly', detail: 'Led engineering lunch-and-learns across teams' },
    ],
    sections: [
      {
        eyebrow: 'Context',
        heading: 'Turning sprawling endpoints into a navigable service constellation',
        paragraphs: [
          'Hixme built an individualized employee health benefits exchange where workers and families selected coverage and completed enrollment paperwork directly in the browser. Underneath that product sat hundreds of disparate backend APIs that needed to evolve into an event-driven microservices architecture without grinding delivery to a halt.',
          'Every new Lambda service raised the same structural questions: repository layout, packaging, review boundaries, deployment ownership, and operational visibility.',
        ],
      },
      {
        eyebrow: 'Execution',
        heading: 'Lead with a paved path engineers actually want to copy',
        paragraphs: [
          'I led the migration onto AWS Lambda using the Serverless Framework to organize services cleanly across repositories, and patched upstream build breakage in serverless-plugin-webpack when Serverless 1.18 changed its lifecycle hooks.',
          'Rather than writing an abstract policy document, I built the first microservice whose deployment pipeline enforced pull-request approval in GitHub/Bitbucket before shipping—giving every engineer a concrete template to clone. I connected the backend CI/CD pipelines into Slack so releases, failures, and ownership stayed visible in real time.',
        ],
        bullets: [
          'Architected the backend PDF-generation service producing binding enrollment documents for in-browser family signatures.',
          'Hosted weekly technical lunch-and-learns breaking down internal services, debugging patterns, and deployment practices.',
        ],
      },
    ],
    links: [
      {
        label: 'Upstream Serverless Webpack fix (PR #36)',
        href: 'https://github.com/goldwasserexchange/serverless-plugin-webpack/pull/36',
        note: 'Build lifecycle compatibility for Serverless 1.18+',
      },
    ],
  },
  {
    slug: 'ring-summarizer',
    index: '03',
    name: 'Ring Summarizer',
    shortTitle: 'Ring Summarizer — Local VLM Camera Digest',
    title: 'Reconciling flaky live notifications with local vision fallback',
    domain: 'Applied AI · Local VLM · FastAPI',
    context: 'Independent Utility',
    period: '2026',
    schematic: 'event-reconciler',
    summary:
      'A standalone Python/FastAPI service that distills a full day of doorbell and motion events into one calm morning digest—reconciling transient push payloads with event-history polling and local Ollama vision inference.',
    cardNote:
      'Dual-source FCM push + 60s polling reconciliation, local Qwen2.5-VL fallback on silent frames, encrypted rotating refresh tokens, and redacted logging.',
    stack: ['Python 3.11+', 'FastAPI', 'Pydantic', 'Ollama (Qwen2.5-VL)', 'FFmpeg', 'Cryptography', 'Fly.io'],
    highlights: [
      { label: 'Event Reconciliation', value: 'Push + Poll', detail: 'Transient FCM payloads + 60s history polling' },
      { label: 'Default Inference', value: 'Local VLM', detail: 'Ollama qwen2.5-vl:7b on silent frames' },
      { label: 'Retention Window', value: '7d / 30d', detail: 'Auto-purged frames (7d) and reports (30d)' },
      { label: 'Audio & Identity', value: 'Zero', detail: 'ffmpeg -an stripped; no facial recognition' },
    ],
    sections: [
      {
        eyebrow: 'The engineering problem',
        heading: 'Designing around incomplete upstream APIs',
        paragraphs: [
          'Ring’s official Partner API does not expose its AI video descriptions, and native notification text often exists only transiently inside live push payloads. If a container restarts or a push drops, the description disappears.',
          'Ring Summarizer treats upstream notifications as unreliable by design. It captures live FCM push payloads when available, continuously reconciles against 60-second Event History polls, and waits a 15-minute grace window before recovering missing descriptions by extracting silent still frames (ffmpeg -an) and running a local Ollama vision-language model.',
        ],
      },
      {
        eyebrow: 'Operational rigor',
        heading: 'Privacy and credential hygiene even at single-household scale',
        paragraphs: [
          'Even for a personal household tool, camera pipelines handle sensitive data. I built encrypted rotating refresh-token storage (cryptography), strict log redaction guards, structured counts without identity inference, automated retention pruning, and typed pytest/mypy checks deployed cleanly via Docker and GitHub Actions.',
        ],
      },
    ],
    links: [
      { label: 'Source repository', href: 'https://github.com/cardoni/ring-summarizer', note: 'MIT · FastAPI · Ollama · Fly.io' },
    ],
  },
  {
    slug: 'float-finance',
    index: '04',
    name: 'Float Finance',
    shortTitle: 'Float Finance — Real-Time Cash-Flow Credit Engine',
    title: 'Scoring credit from tens of millions of live bank transactions',
    domain: 'Data Engineering · AWS Redshift · Fintech',
    context: '500 Startups Consumer Fintech',
    period: '2015–2016',
    schematic: 'cashflow-pipeline',
    summary:
      'Partnered directly with founders and data scientists to build a FICO-alternative underwriting engine—backing sub-180-second credit funding with an AWS Redshift warehouse, an R simulation cluster, and modular transaction parsing.',
    cardNote:
      'AWS Redshift big-data store, R modeling cluster, iterative credit/debit text categorization engine, and full-environment observability.',
    stack: ['AWS Redshift', 'R Cluster', 'Node.js', 'Text Parsing', 'Data Warehousing', 'Monitoring', 'SDK Docs'],
    highlights: [
      { label: 'Underwriting SLA', value: '< 180s', detail: 'Programmatic line-of-credit decision & funding' },
      { label: 'Warehouse Scale', value: '10M+ Rows', detail: 'Secure AWS Redshift transaction datastore' },
      { label: 'Research Infra', value: 'R Cluster', detail: 'Historical simulation + real-time modeling' },
      { label: 'OSS Artifacts', value: 'SDK + Config', detail: 'Contributed YAML config & SDK documentation' },
    ],
    sections: [
      {
        eyebrow: 'Challenge',
        heading: 'Making messy bank statements legible to risk models in real time',
        paragraphs: [
          'Float Finance set out to underwrite thin-file consumers using live checking and savings cash flow rather than lagging FICO scores—evaluating and funding a line of credit in under three minutes. Raw bank transaction strings are notoriously inconsistent across institutions, making naive keyword rules brittle.',
          'Working closely with the founders and data science team, I led engineering of the continuous creditworthiness scoring system that recomputed applicant snapshots as new debit and credit activity streamed in.',
        ],
      },
      {
        eyebrow: 'Infrastructure & Research Velocity',
        heading: 'Closing the loop between data science experiments and production',
        paragraphs: [
          'I architected a secure Amazon Redshift warehouse holding tens of millions of historical credit and debit records and provisioned a dedicated cluster of R compute nodes so data scientists could run backtests and simulate rule revisions against production-scale histories.',
          'To make domain iteration fast, I built a modular transaction text-parsing engine that let the team refine categorization rules safely, and instrumented cross-environment backend monitoring to surface network bottlenecks and categorize application errors across staging and production.',
        ],
      },
    ],
    links: [
      {
        label: 'Float SDK documentation & examples (PR #10)',
        href: 'https://github.com/hellofloat/float-sdk/pull/10',
        note: 'Keeping practical examples alongside generated API docs',
      },
      {
        label: 'Confeeg YAML configuration support (PR #1)',
        href: 'https://github.com/hellofloat/confeeg/pull/1',
        note: 'Configuration loader enhancement + test suite',
      },
    ],
  },
  {
    slug: 'hone',
    index: '05',
    name: 'Hone',
    shortTitle: 'Hone — Customer SDK, API Platform & Private Network',
    title: 'Shipping customer integrations, live VC demos, and encrypted private networking on a two-person team',
    domain: 'Customer Integration · Node.js · Security',
    context: 'Audience Engagement Platform',
    period: '2014–2015',
    schematic: 'private-network',
    summary:
      'On a two-person engineering team, standardized the customer-facing JavaScript SDK, paired directly with external clients through integration, built standalone Node APIs, and secured multi-node MongoDB and Redis clusters over an automated VPN.',
    cardNote:
      'Hands-on client SDK integration, service-oriented Node.js APIs, executive VC auto-quiz demos, and automated encrypted private networking.',
    stack: ['Node.js', 'JavaScript SDK', 'MongoDB', 'Redis', 'OpenVPN', 'DigitalOcean', 'Nginx'],
    highlights: [
      { label: 'Team Footprint', value: '2 Engineers', detail: 'Full ownership from client SDK to cluster ops' },
      { label: 'Client Enablement', value: 'Direct Pairing', detail: 'Standardized SDK, docs & external integrations' },
      { label: 'Network Security', value: 'Automated VPN', detail: 'Encrypted Node, MongoDB & Redis migration' },
      { label: 'Field Writing', value: 'Published Guide', detail: 'OpenVPN private-network architecture write-up' },
    ],
    sections: [
      {
        eyebrow: 'Customer & Product Work',
        heading: 'Living on both sides of the SDK',
        paragraphs: [
          'Hone powered interactive quizzes and audience-insight units embedded across publisher and brand websites. As half of a two-person engineering team, I owned both the platform APIs and the developer experience of integrating them.',
          'I standardized our JavaScript SDK by consuming it directly inside our own product, pairing live with external client teams during onboarding, and rewriting the documentation wherever someone tripped. Watching an outside engineer integrate your API is the fastest way to discover what your interface assumes.',
        ],
        bullets: [
          'Led development of standalone Node.js services moving the platform toward a clean service-oriented architecture.',
          'Architected live VC pitch demos for the CEO that parsed target websites, detected topical content, and auto-generated interactive quiz units on the fly.',
        ],
      },
      {
        eyebrow: 'Infrastructure',
        heading: 'Securing shared private networking without breaking live clusters',
        paragraphs: [
          'DigitalOcean’s early private networking shared a flat local subnet across tenants, leaving unencrypted database traffic exposed if misconfigured. I designed an encrypted OpenVPN overlay across our private interfaces and automated the migration of our Node.js, MongoDB, and Redis clusters onto it—then published the step-by-step security guide here on cardoni.net.',
        ],
      },
    ],
    links: [
      {
        label: 'Hone JavaScript SDK Teams API (PR #17)',
        href: 'https://github.com/honeinc/hone-sdk/pull/17',
        note: 'Public SDK feature PR',
      },
      {
        label: 'Technical Guide: Securing Private Networking',
        href: '/how-to-install-and-configure-openvpn',
        note: 'Published walkthrough on cardoni.net',
      },
    ],
  },
];

export const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    index: '01',
    title: 'Applied AI & Evaluation Systems',
    summary:
      'Production-minded AI pipelines where deterministic evaluation, latency budgets, failure recovery, and privacy guardrails matter more than demo-day prompts.',
    technologies: [
      'Python 3.12',
      'ONNX Runtime',
      'Computer Vision (RTMDet / RTMPose)',
      'Local VLMs (Ollama / Qwen2.5-VL)',
      'Deterministic Eval Harnesses',
      'Replay & Diff Pipelines',
      'Structured Telemetry',
      'Privacy-by-Design',
    ],
  },
  {
    index: '02',
    title: 'Cloud Platforms — AWS & Azure PaaS',
    summary:
      'Hands-on architecture and daily operations across regulated enterprise banking and high-traffic consumer clouds—spanning serverless, managed containers, networking, and security.',
    technologies: [
      'AWS Lambda & Serverless',
      'AWS ECS / Fargate / EKS',
      'AWS RDS, Redshift & S3',
      'AWS VPC, IAM, Route 53 & CloudWatch',
      'Azure AKS & App Service',
      'Azure Functions & Service Bus',
      'Azure SQL, Storage & Key Vault',
      'IaC (Terraform / CloudFormation)',
    ],
  },
  {
    index: '03',
    title: 'Backend, APIs & Data Systems',
    summary:
      'Resilient distributed backends, event-driven services, data warehouses, and clean API contracts designed for maintainability long after launch.',
    technologies: [
      'TypeScript & Node.js',
      'Python & FastAPI',
      'Ruby on Rails',
      'PostgreSQL',
      'MongoDB & Redis',
      'Event-Driven Microservices',
      'Priority Queues & Workers',
      'Nginx, Linux & Private Networking',
    ],
  },
  {
    index: '04',
    title: 'Customer Integration & Technical Leadership',
    summary:
      'Comfortable in an enterprise architecture review, pairing directly with external engineers on an SDK, writing clear ADRs, and raising team shipping standards.',
    technologies: [
      'External SDK & API Integration',
      'Architecture Decision Records (ADRs)',
      'PR-Gated CI/CD & GitHub Actions',
      'Technical Demos & Prototyping',
      'Observability & Incident Ops',
      'Developer Enablement & Mentoring',
      'Executive Communication',
      'Technical Documentation',
    ],
  },
];

export const EXPERIENCE_LEDGER: ExperienceEntry[] = [
  {
    company: 'U.S. Bank',
    role: 'Lead Software Engineer, Vice President',
    subtitle: 'Platform Engineering & Cloud Operations',
    period: '2022–Present',
    location: 'Los Angeles, CA',
    focus: 'Multi-cloud platform engineering, AWS & Azure PaaS operations, and technical leadership in regulated banking.',
    summary:
      'Lead hands-on platform engineering and cloud operations across U.S. Bank’s multi-cloud footprint, building reliable delivery paths and operational guardrails across core AWS and Azure PaaS services under strict financial-services security and compliance requirements.',
    accomplishments: [
      'Lead platform architecture, cloud operations, and developer enablement across AWS and Azure PaaS environments supporting mission-critical banking workloads.',
      'Guide engineering teams on cloud-native design, Infrastructure as Code, reliability engineering, observability, and secure deployment standards.',
      'Earned 2nd place in the U.S. Bank AWS GameDay (May 2025) competing on live cloud incident response, architecture optimization, and resilience.',
    ],
    technologies: [
      'AWS PaaS',
      'Azure PaaS',
      'Platform Engineering',
      'Cloud Operations',
      'IaC',
      'CI/CD',
      'Security & Governance',
      'Technical Leadership',
    ],
    recognition: '2nd Place · AWS GameDay (May 2025)',
  },
  {
    company: 'Edmunds',
    role: 'Software Engineer — Cloud Infrastructure, Security & Operations',
    period: '2018–2020',
    location: 'Santa Monica, CA',
    focus: 'High-traffic AWS infrastructure, cloud security, container operations, and edge reliability.',
    summary:
      'Engineered and operated AWS cloud infrastructure, security controls, and production operations for one of the web’s largest automotive research and review platforms.',
    accomplishments: [
      'Maintained resilient, high-throughput AWS production infrastructure and HTTPS ingress serving tens of millions of monthly automotive shoppers.',
      'Partnered across engineering and security teams on container orchestration, IAM/network hardening, automated provisioning, and operational telemetry.',
    ],
    technologies: ['AWS', 'ECS / Fargate', 'VPC & Route 53', 'Cloud Security', 'CI/CD', 'Docker', 'Observability', 'Linux'],
  },
  {
    company: 'Hixme',
    role: 'Software Engineer',
    period: '2017–2018',
    location: 'Los Angeles, CA',
    focus: 'AWS Lambda migration of hundreds of APIs, Serverless Framework, PR-gated CI/CD, and engineering mentorship.',
    summary:
      'Led the backend transition of hundreds of disparate health-benefits APIs onto AWS Lambda and established repeatable, peer-reviewed deployment standards across the engineering org.',
    accomplishments: [
      'Directed migration of hundreds of APIs to AWS Lambda using the Serverless Framework to establish a clean, event-driven microservices architecture.',
      'Engineered the company’s first PR-gated microservice deployment workflow and wired backend CI/CD pipelines into Slack for shared accountability.',
      'Architected the PDF-generation backend producing legally binding enrollment documents for in-browser family signatures, and hosted weekly engineering lunch-and-learns.',
    ],
    technologies: ['AWS Lambda', 'Serverless Framework', 'API Gateway', 'Node.js', 'CI/CD', 'GitHub / Bitbucket', 'Slack', 'PDF Services'],
    caseStudySlug: 'hixme',
  },
  {
    company: 'Float Finance',
    role: 'Software Engineer, Data Science',
    period: '2015–2016',
    location: 'Los Angeles, CA',
    focus: 'Real-time cash-flow credit scoring, AWS Redshift warehouse, R compute cluster, and transaction parsing.',
    summary:
      'Collaborated directly with founders and data scientists at a 500 Startups fintech to turn live banking transaction histories into real-time credit underwriting in under 180 seconds.',
    accomplishments: [
      'Led development of the continuous cash-flow scoring service recalculating applicant creditworthiness from live checking and savings activity.',
      'Architected a secure AWS Redshift warehouse storing tens of millions of transaction records alongside an R compute cluster for backtesting and risk simulation.',
      'Built a modular transaction text-parsing engine and cross-environment monitoring for rapid error detection and categorization.',
    ],
    technologies: ['AWS Redshift', 'R', 'Node.js', 'Data Pipelines', 'Text Parsing', 'Monitoring', 'SDK Documentation'],
    caseStudySlug: 'float-finance',
  },
  {
    company: 'Hone',
    role: 'Software Engineer',
    period: '2014–2015',
    location: 'Los Angeles, CA',
    focus: 'Two-person engineering team: Node.js APIs, client-facing JavaScript SDK, VC demos, and encrypted private networking.',
    summary:
      'Owned backend services, external customer SDK integration, executive sales/VC demos, and private-network cluster security as half of a two-person engineering team.',
    accomplishments: [
      'Standardized the JavaScript SDK by consuming it internally, directly supporting external clients through integration, and maintaining developer documentation.',
      'Led development of standalone Node.js APIs and architected live VC demos that parsed publisher sites to auto-generate interactive quiz units.',
      'Engineered an encrypted private network overlay on DigitalOcean and automated migration of production Node.js, MongoDB, and Redis clusters.',
    ],
    technologies: ['Node.js', 'JavaScript SDK', 'MongoDB', 'Redis', 'OpenVPN', 'DigitalOcean', 'Nginx', 'REST APIs'],
    caseStudySlug: 'hone',
    relatedPostSlug: 'how-to-install-and-configure-openvpn',
  },
  {
    company: 'Yello.co',
    role: 'Software Engineer, Product Marketing',
    period: '2012–2013',
    location: 'Chicago, IL',
    focus: 'Led Ruby on Rails adoption, REST APIs for web & mobile, Git/TDD/CI engineering culture.',
    summary:
      'Championed the organization’s technical transition from PHP to Ruby on Rails and established foundational modern engineering practices across early product teams.',
    accomplishments: [
      'Successfully advocated for and guided the company’s initial Ruby on Rails projects and teams (RecPass.com and RememberAM.com).',
      'Introduced Git workflows, TDD/BDD, and continuous integration while shaping engineering hiring and technical expectations.',
      'Architected RESTful APIs powering web and mobile client applications.',
    ],
    technologies: ['Ruby on Rails', 'PostgreSQL', 'REST APIs', 'Git', 'RSpec / TDD', 'CI', 'JavaScript'],
  },
  {
    company: 'The Starter League',
    role: 'Software Development Mentor & Ruby on Rails Developer',
    period: '2012–2013',
    location: 'Chicago, IL',
    focus: 'Full-stack Rails apprenticeship, Digital Schoolhouse, and mentoring incoming developers.',
    summary:
      'Relocated from Los Angeles to Chicago to transition formally into software engineering, built production Rails applications including Digital Schoolhouse, and stayed on to mentor subsequent cohorts.',
    accomplishments: [
      'Mastered Ruby on Rails, PostgreSQL, RESTful architecture, TDD, authentication, and production deployments.',
      'Collaborated on Digital Schoolhouse (schoolhouse.io) and mentored new software engineers on debugging, testing, and shipping cleanly.',
    ],
    technologies: ['Ruby on Rails', 'PostgreSQL', 'JavaScript', 'HTML5 / CSS3', 'RSpec', 'Heroku', 'Mentoring'],
    relatedPostSlug: 'code-academy-has-begun',
  },
  {
    company: 'Spire.io',
    role: 'Community Manager & Product Evangelist',
    period: '2011–2012',
    location: 'Los Angeles, CA',
    focus: 'Executive product communication, weekly company keynotes, and multi-platform launches.',
    summary:
      'Partnered directly with the CMO on go-to-market analytics and positioning for web, iOS, and Android products, presenting weekly company-wide keynotes and executive recommendations.',
    accomplishments: [
      'Planned and analyzed acquisition and product launches across web, iPhone, Android, and experimental MVP releases.',
      'Delivered weekly all-hands keynotes translating product metrics into actionable recommendations for leadership.',
    ],
    technologies: ['Product Strategy', 'Executive Presentations', 'Analytics', 'Web & Mobile Launches'],
  },
  {
    company: 'Inside.com (Mahalo.com)',
    role: 'Community Manager',
    period: '2010–2011',
    location: 'Santa Monica, CA',
    focus: 'Operations for 210 remote writers & editors on a top-200 site (13M monthly uniques) and internal tool design.',
    summary:
      'Managed editorial operations for 210 remote writers and editors at Mahalo.com—and spent so much time whiteboarding internal workflow tools with engineers that it sparked my move into software engineering.',
    accomplishments: [
      'Built recruiting, vetting, training, assignment-tracking, and quality systems supporting 210 remote contributors on a 13M-monthly-visitor web property.',
      'Led feature scoping, prioritization, and mockups directly alongside engineering teams to remove operational bottlenecks.',
    ],
    technologies: ['Workflow Systems', 'Product Scoping', 'Operations at Scale', 'Cross-Functional Leadership'],
  },
];

export const OPEN_SOURCE_HIGHLIGHTS: OpenSourceHighlight[] = [
  {
    name: 'cardoni/hearthguard',
    kind: 'Repository',
    period: '2026',
    summary: 'Video-only senior fall-detection platform with ONNX pose inference, spatial floor state machine, 5 ADRs, and multi-tier eval harness.',
    stack: ['Python 3.12', 'ONNX', 'PostgreSQL', 'Next.js'],
    href: 'https://github.com/cardoni/hearthguard',
  },
  {
    name: 'cardoni/ring-summarizer',
    kind: 'Repository',
    period: '2026',
    summary: 'Daily Ring camera activity digest reconciling live FCM pushes with Event History polling and local Ollama vision fallback.',
    stack: ['Python', 'FastAPI', 'Ollama', 'Fly.io'],
    href: 'https://github.com/cardoni/ring-summarizer',
  },
  {
    name: 'cardoni/cardonibot',
    kind: 'Repository',
    period: '2026',
    summary: 'Multi-channel personal AI assistant deployment inside Cloudflare Workers & Sandbox containers with R2 persistence and Access policies.',
    stack: ['TypeScript', 'Cloudflare Workers', 'AI Gateway', 'R2'],
    href: 'https://github.com/cardoni/cardonibot',
  },
  {
    name: 'cardoni/hoa-friend',
    kind: 'Repository',
    period: '2026',
    summary: 'Virtual 3D-CSS bookshelf inventory tool pairing Express, SQLite, and a CLI designed for LLM-assisted photo cataloging.',
    stack: ['JavaScript', 'CSS 3D', 'SQLite', 'CLI'],
    href: 'https://github.com/cardoni/hoa-friend',
  },
  {
    name: 'serverless-plugin-webpack#36',
    kind: 'Upstream PR',
    period: '2017',
    summary: 'Fixed webpack build lifecycle errors introduced in Serverless Framework 1.18+ while leading Hixme’s Lambda migration.',
    stack: ['AWS Lambda', 'Serverless', 'Webpack'],
    href: 'https://github.com/goldwasserexchange/serverless-plugin-webpack/pull/36',
  },
  {
    name: 'hone-sdk#17 & float-sdk#10',
    kind: 'Upstream PR',
    period: '2015–2016',
    summary: 'Added Teams API support to Hone’s customer JavaScript SDK and preserved practical developer examples in Float’s generated SDK docs.',
    stack: ['JavaScript SDK', 'API Design', 'Docs'],
    href: 'https://github.com/honeinc/hone-sdk/pull/17',
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((study) => study.slug === slug);
}
