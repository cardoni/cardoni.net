export const projects = [
  {
    slug: 'hearthguard',
    name: 'HearthGuard',
    field: 'Applied AI',
    role: 'Independent project',
    title: 'How do you tell a fall from a nap?',
    summary: 'I built a computer vision pipeline to flag possible falls at home without recording audio or identifying faces.',
    tools: ['Python', 'ONNX', 'Computer vision'],
    sections: [
      {
        title: 'Look beyond a single frame',
        text: 'Someone lying on the floor might need help. They might also be stretching. I wanted to know what a camera could tell us from the way someone got there, how long they stayed there, and whether they got back up.',
      },
      {
        title: 'Keep track of the floor',
        text: 'I used pose estimation to track how a person moves relative to the floor. That gets tricky when a chair blocks the view. The tracker can give the same person a new ID when they reappear. I tied the timer to a location on the floor so that a change in ID alone wouldn’t restart the clock.',
      },
      {
        title: 'Test the ordinary cases, too',
        text: 'I built a matrix of 36 scenarios across three camera positions. It includes hard landings on the couch and people lying down deliberately. I also built a replay tool so I can compare two versions of the pipeline on the same clips, inspect changes in false alarms, and keep replayed events from sending live alerts.',
      },
    ],
    links: [
      { label: 'Source code', href: 'https://github.com/cardoni/hearthguard' },
      { label: 'Evaluation guide', href: 'https://github.com/cardoni/hearthguard/tree/main/eval' },
    ],
  },
  {
    slug: 'hixme',
    name: 'Hixme',
    field: 'Cloud infrastructure',
    role: 'Software Engineer · 2017–2018',
    title: 'Moving hundreds of APIs to AWS Lambda',
    summary: 'I led the migration of hundreds of APIs to AWS Lambda and built a deployment process the whole backend team could use.',
    tools: ['AWS Lambda', 'Serverless', 'CI/CD'],
    sections: [
      {
        title: 'Start with one service',
        text: 'At Hixme, employees could choose health coverage for their families and sign the necessary paperwork in the browser. Behind that experience sat hundreds of APIs. As we moved toward an event-driven architecture, each new service raised the same questions. Where should the code live? Who reviews a change? How does it go live?',
      },
      {
        title: 'Make review part of the release',
        text: 'I built the first microservice that required an approved pull request before a change could deploy. That gave the next engineer a working example to follow. I used the Serverless Framework to organize services across repositories and connected our build and deployment pipelines to Slack so the team could see what shipped.',
      },
      {
        title: 'Teach it through the product',
        text: 'I also built the backend service that generated the PDF documents families signed during enrollment. In our weekly lunch sessions, I walked other engineers through internal projects and took questions about how the pieces fit together.',
      },
    ],
    links: [
      { label: 'Serverless build fix', href: 'https://github.com/goldwasserexchange/serverless-plugin-webpack/pull/36' },
    ],
  },
  {
    slug: 'float',
    name: 'Float Finance',
    field: 'Data engineering',
    role: 'Software Engineer, Data Science · 2015–2016',
    title: 'Building a credit model around cash flow',
    summary: 'I worked with founders and data scientists to build a credit scoring system from tens of millions of bank transactions.',
    tools: ['Amazon Redshift', 'R', 'Text processing'],
    sections: [
      {
        title: 'A moving picture of credit',
        text: 'Float wanted to understand what an applicant could afford based on activity in their checking and savings accounts. I led development of the system that recalculated that picture as new transactions came in.',
      },
      {
        title: 'Make transaction text useful',
        text: 'A line on a bank statement is a poor description of what someone bought. I built a modular text parser to categorize credits and debits so we could revise the rules as we encountered new descriptions.',
      },
      {
        title: 'Give the research team room to experiment',
        text: 'I built a Redshift warehouse with tens of millions of transaction records and set up a cluster of R machines. The data scientists could run simulations against historical data and study incoming transactions. I added monitoring across environments so we could trace application errors and network slowdowns.',
      },
    ],
    links: [
      { label: 'Float SDK documentation', href: 'https://github.com/hellofloat/float-sdk/pull/10' },
    ],
  },
] as const;

export type Project = typeof projects[number];
