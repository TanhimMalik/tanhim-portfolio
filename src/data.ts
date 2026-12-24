import soldraShot from './assets/projects/soldra-dashboard.webp'
import soldraShotSmall from './assets/projects/soldra-dashboard-800.webp'
import soldraClip from './assets/projects/soldra.mp4'
import callbackShot from './assets/projects/callback.webp'
import callbackShotSmall from './assets/projects/callback-800.webp'
import callbackClip from './assets/projects/callback.mp4'
import shipyardShot from './assets/projects/shipyard.webp'
import shipyardShotSmall from './assets/projects/shipyard-800.webp'
import shipyardClip from './assets/projects/shipyard.mp4'
import storeAdminShot from './assets/projects/store-admin.webp'
import storeAdminShotSmall from './assets/projects/store-admin-800.webp'
import storeAdminClip from './assets/projects/store-admin.mp4'
import typescript from './assets/logos/typescript.svg'
import javascript from './assets/logos/javascript.svg'
import java from './assets/logos/java.svg'
import python from './assets/logos/python.svg'
import go from './assets/logos/go.svg'
import rLang from './assets/logos/r.svg'
import sql from './assets/logos/sql.svg'
import kdb from './assets/logos/kdb.svg'
import react from './assets/logos/react.svg'
import nextjs from './assets/logos/nextjs.svg'
import tailwind from './assets/logos/tailwindcss.svg'
import nodejs from './assets/logos/nodejs.svg'
import spring from './assets/logos/spring.svg'
import flask from './assets/logos/flask.svg'
import kafka from './assets/logos/apachekafka.svg'
import postgres from './assets/logos/postgresql.svg'
import supabase from './assets/logos/supabase.svg'
import firebase from './assets/logos/firebase.svg'
import aws from './assets/logos/amazonwebservices.svg'
import docker from './assets/logos/docker.svg'
import traefik from './assets/logos/traefik.svg'
import git from './assets/logos/git.svg'
import prometheus from './assets/logos/prometheus.svg'
import grafana from './assets/logos/grafana.svg'

export const profile = {
  name: 'Tanhim Malik',
  firstName: 'Tanhim',
  role: 'Software Engineer',
  email: 'tanhimmalik321@gmail.com',
  linkedin: 'https://www.linkedin.com/in/tanhimmalik/',
  github: 'https://github.com/TanhimMalik',
  resume: '/Tanhim-Malik-Resume.pdf',
}

export const impact = [
  {
    value: '85%',
    qualifier: 'over',
    label: 'less analysis time after I automated kdb+ data extraction and analysis',
    where: 'Jefferies',
  },
  {
    value: '60%',
    label: 'less time to detect incidents after I built an internal observability platform',
    where: 'Jefferies',
  },
  {
    value: '40%',
    qualifier: 'up to',
    label: 'faster queries after helping migrate kdb+ databases to AWS',
    where: 'Jefferies',
  },
  {
    value: '100%',
    label: 'documented ownership across cataloged products, which I helped reach by automating catalog submissions',
    where: 'Tripadvisor',
  },
]

export type Project = {
  name: string
  caseStudy?: string
  description: string
  screenshot: string
  screenshotSmall: string
  height: number
  alt: string
  clip?: string
  highlights?: { title: string; body: string }[]
  stack: string[]
  status?: string
  live?: string
  liveLabel?: string
  note?: string
  source?: string
  sourceLabel?: string
}

export const projects: Project[] = [
  {
    name: 'Callback',
    caseStudy: '/work/callback/',
    description:
      'An automatic job-application tracker. It records each application from Gmail and a Chrome extension, keeps its status up to date with a full timeline and one-click undo, and scores how well each job fits your resume.',
    screenshot: callbackShot,
    screenshotSmall: callbackShotSmall,
    height: 900,
    alt: "Callback's overview with sample data: what needs attention, and a timeline of each application from first contact to its current stage.",
    clip: callbackClip,
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Postgres (Supabase)', 'Drizzle', 'Claude API', 'Vitest'],
    live: 'https://trackr-coral-gamma.vercel.app/demo',
    liveLabel: 'Live demo',
    note: 'No sign-up needed',
    source: 'https://github.com/TanhimMalik/trackr',
    sourceLabel: 'Code',
    highlights: [
      {
        title: 'History as an event log',
        body: "Gmail, the extension and the user all report changes, often out of order. Each one is an append-only event and status is replayed from them, so a late email can't move an application backward, duplicates collapse on a dedupe key, and undo just reverts an event and replays.",
      },
      {
        title: 'Fit scores that show their work',
        body: "Claude rates a posting against your resume on four parts (skills, seniority, domain, and location/pay) and quotes the posting for each. Code does the arithmetic, so the same ratings always give the same score. A quote that isn't in the posting caps its part, and what the posting doesn't say scores low instead of being guessed.",
      },
      {
        title: 'Rules first, a model only where measured',
        body: "Deterministic rules classify most recruiting email, and a language model sees only what they can't settle. Rejections and offers it finds on its own wait for you to confirm. On 103 held-out, hand-labeled messages from one inbox, it classifies 92% of job email correctly and calls the model for only 10.",
      },
      {
        title: '800+ tests, CI on every push',
        body: 'Unit tests for the domain logic, integration tests against an in-memory Postgres (with a fake Gmail and a fake model), and Playwright with axe driving the demo. GitHub Actions runs the checks and the build on every push.',
      },
    ],
  },
  {
    name: 'Shipyard',
    caseStudy: '/work/shipyard/',
    description:
      'A single-host deployment platform. Give it a Git repository and it builds the Dockerfile, checks that the new container is ready before sending it traffic, and brings the app back if its container crashes.',
    screenshot: shipyardShot,
    screenshotSmall: shipyardShotSmall,
    height: 960,
    alt: "Shipyard's project page for a todo app: the active route, a running container, the desired release, and recent deployments marked activated and superseded.",
    clip: shipyardClip,
    stack: ['Go', 'Next.js 16', 'TypeScript', 'PostgreSQL', 'Docker', 'BuildKit', 'Traefik'],
    source: 'https://github.com/TanhimMalik/shipyard',
    sourceLabel: 'Code',
    note: 'Runs locally for now, no public demo yet.',
    highlights: [
      {
        title: 'From Git to a running container',
        body: 'A Go worker fetches an approved repository and records the exact commit before building its Dockerfile with BuildKit. It starts the resulting image through the Docker SDK, while PostgreSQL tracks each deployment stage and its failure reason.',
      },
      {
        title: 'Check the replacement before switching traffic',
        body: "A new container starts alongside the current release and must pass HTTP readiness before Traefik switches traffic. The worker verifies that the proxy reaches the intended instance before confirming the deployment. A failed readiness check leaves the previous release's route unchanged.",
      },
      {
        title: 'Recover without rebuilding',
        body: 'PostgreSQL stores the desired release separately from observed container state. If the active container crashes or disappears, a reconciler starts a replacement from the saved image, checks readiness, and restores routing without fetching or rebuilding the source.',
      },
      {
        title: 'Live events and real container logs',
        body: 'The Next.js dashboard follows saved deployment events over Server-Sent Events and streams Docker stdout and stderr separately. Events resume by ID after a disconnect; log reconnections load a fresh tail. Deployment failures and recovery activity appear alongside the actual container output.',
      },
    ],
  },
  {
    name: 'Soldra',
    caseStudy: '/work/soldra/',
    description:
      'Profit and tax tracking for online resellers. It imports sales from six marketplaces, takes off every fee and item cost, and shows what to set aside each tax quarter.',
    screenshot: soldraShot,
    screenshotSmall: soldraShotSmall,
    height: 756,
    alt: "Soldra's dashboard: profit kept this year, total sold, fees paid, number of sales and the next tax payment date, with earnings broken out by platform.",
    clip: soldraClip,
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Postgres', 'Drizzle', 'Stripe', 'Vitest'],
    status: 'Work in progress',
    note: 'Private repo, happy to walk through the code.',
    highlights: [
      {
        title: 'One importer, six CSV formats',
        body: 'eBay, Poshmark, Mercari, Whatnot, Depop and Etsy all export differently, and each has its own parser and test suite. A bad row is reported by row number instead of failing the file, and re-importing an overlapping export never double counts.',
      },
      {
        title: 'Fees are data, not code',
        body: "Each platform's rule is a row in a table: a percentage, a tiered rate like Poshmark's (20%, or $2.95 under $15), plus per-order and processing charges. A fee change is a table update, not a deploy, and when an export reports the actual fee, that number wins over the estimate.",
      },
      {
        title: "Quarterly tax on the IRS's real calendar",
        body: "Self-employment tax on 92.35% of net profit, plus the income and state rates you enter, split into the IRS's uneven estimated-tax periods: Q2 covers only April and May, and Q4 is paid the following January.",
      },
    ],
  },
  {
    name: 'E-Commerce Admin Dashboard',
    description:
      'An admin dashboard for an online store: product management backed by Firestore, sign-in-gated editing, an orders table, and sales charts.',
    screenshot: storeAdminShot,
    screenshotSmall: storeAdminShotSmall,
    height: 756,
    alt: 'E-Commerce Admin Dashboard overview: sales, users, products and conversion rate cards above a sales line chart and a category pie chart.',
    clip: storeAdminClip,
    stack: ['React', 'Vite', 'Tailwind CSS', 'Firebase', 'Recharts', 'Framer Motion'],
    live: 'https://store-admin-dashboard-eight.vercel.app',
    source: 'https://github.com/TanhimMalik/Store-Admin-Dashboard',
  },
]

export const thisSite = {
  name: 'This site',
  description: 'Built with React, Vite and Tailwind CSS, and deployed on Vercel.',
  source: 'https://github.com/TanhimMalik/tanhim-portfolio',
}

export const experience = [
  {
    company: 'Tripadvisor',
    role: 'Apprentice Software Engineer',
    team: 'Cloud & Platform Engineering',
    period: 'Mar 2024 – Oct 2024',
    location: 'New York, NY',
    points: [
      'Built internal developer platform features as TypeScript and React plugins for Cortex, automating service creation, resource management and engineering workflows.',
      'Built a GitLab-to-GitHub migration assistant with API integrations, async status polling, validation and error handling, so teams could migrate their own repos.',
      'Automated AWS infrastructure provisioning and deployments with AWS CDK and TypeScript across the monitoring, scaffolding and migration tool stacks.',
      'Moved service-catalog workflows from file-based processes to bulk Cortex API submissions, helping reach 100% documented ownership across cataloged products.',
    ],
    stack: ['TypeScript', 'React', 'Node.js', 'AWS CDK', 'Cortex', 'Docker'],
  },
  {
    company: 'Jefferies',
    role: 'Software Engineer Intern',
    team: 'Fixed Income / Trading Systems',
    period: 'Feb 2023 – Aug 2023',
    location: 'New York, NY',
    points: [
      'Developed and supported Java applications for the ION Trading Platform, integrating custom APIs to improve trader workflows.',
      'Built a risk aggregation app for the mortgage trading desks with Java, Spring Boot and Kafka, supporting the COO, CFO and dozens of traders.',
      'Built an internal observability platform with Python, Prometheus, Grafana, Loki and Promtail: seven dashboards and critical alerts that cut incident detection time by 60%.',
      'Automated kdb+ data extraction and analysis with Python and Unix scripting, cutting analysis time by more than 85%, and helped migrate kdb+ databases to AWS for up to 40% faster queries.',
    ],
    stack: ['Java', 'Spring Boot', 'Kafka', 'Python', 'Prometheus', 'Grafana', 'Loki', 'kdb+', 'AWS'],
  },
]

export const education = [
  { school: 'Western Governors University', credential: 'B.S. Computer Science', period: 'In progress' },
  { school: 'Year Up NY', credential: 'Technical Diploma, Software Development', period: 'Aug 2023' },
]

export type StackItem = { name: string; logo: string; darkLogo?: boolean; note?: string }

export const stack: { group: string; items: StackItem[] }[] = [
  {
    group: 'Languages',
    items: [
      { name: 'TypeScript', logo: typescript },
      { name: 'Java', logo: java },
      { name: 'Python', logo: python },
      { name: 'Go', logo: go },
      { name: 'SQL', logo: sql },
      { name: 'JavaScript', logo: javascript },
      { name: 'R', logo: rLang },
    ],
  },
  {
    group: 'Backend & data',
    items: [
      { name: 'Node.js', logo: nodejs },
      { name: 'Spring Boot', logo: spring },
      { name: 'Kafka', logo: kafka, darkLogo: true },
      { name: 'Flask', logo: flask, darkLogo: true },
      { name: 'PostgreSQL', logo: postgres },
      { name: 'kdb+', logo: kdb, darkLogo: true, note: 'Time-series database' },
      { name: 'Supabase', logo: supabase },
      { name: 'Firebase', logo: firebase },
    ],
  },
  {
    group: 'Cloud & infrastructure',
    items: [
      { name: 'AWS', logo: aws, darkLogo: true, note: 'EC2, S3, Lambda, Redshift, CDK' },
      { name: 'Docker', logo: docker },
      { name: 'Traefik', logo: traefik },
      { name: 'Git', logo: git },
    ],
  },
  {
    group: 'Observability',
    items: [
      { name: 'Prometheus', logo: prometheus },
      { name: 'Grafana', logo: grafana, note: 'Dashboards, alerts, Loki logs' },
    ],
  },
  {
    group: 'Frontend',
    items: [
      { name: 'React', logo: react },
      { name: 'Next.js', logo: nextjs, darkLogo: true },
      { name: 'Tailwind CSS', logo: tailwind },
    ],
  },
]
