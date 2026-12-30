/**
 * The web résumé rendered on the paper card, plus the contact row.
 *
 * Keep this in step with public/Megan-Small-Resume.pdf — the page offers
 * both and a visitor will notice if they disagree.
 */
import { profile, links, YEARS_IN_BUSINESS_WORD } from './site';

export const resumeHeader = {
  eyebrow: 'RÉSUMÉ',
  heading: 'Experience and education',
  line: 'Open to business systems, implementation, analytics and product roles in Southern Maine & remote.',
} as const;

export const resumeMetrics = [
  { value: '$1.09M', label: 'Modeled Revenue', detail: '3,113 invoices · 188 clients' },
  { value: '31 → 3', label: 'Tools Consolidated', detail: 'Audited & built in-house' },
  { value: '84%', label: 'Faster Visit Closeout', detail: '6.7 days down to 1.1 days' },
  { value: '5,300+', label: 'Automated CI Tests', detail: 'Single GitHub Actions run' },
] as const;

export const resumeCard = {
  name: profile.fullName,
  // Must match the PDF's subtitle exactly; they sit on the same page.
  title: 'Business Systems · Implementation · Analytics & Product',
  contact: `${profile.locationShort} · ${profile.email} · ${links.studioLabel} · github.com/${links.githubLabel}`,
  summary: `Founder and operations director turned software architect with ${YEARS_IN_BUSINESS_WORD.toLowerCase()} years scaling a 40-town service business (4,900+ visits, $1.09M modeled revenue). Progressed from a 5+ year Jobber power user into a systems integrator and full-stack builder—auditing 31 platforms, replacing three paid tools with custom full-stack software (BrightBase and a forked Twenty CRM), and commercializing proven automations into live SaaS apps.`,
} as const;

export const jobs = [
  {
    role: 'Founder, Director of Operations & Systems Architect',
    org: 'The Maine Cleaning Company · 40 Maine Towns',
    when: '2018 – Present',
    points: [
      'Multi-Segment Operations & P&L: Scaled delivery across 40 towns (4,900+ visits; 220+/mo peak) across Commercial (9 clients; $446K / 41.1%; $654 avg.), Residential (162; $370K / 34.0%; $243 avg.), and Short-Term Rental (17; $271K / 24.9%; 907 turns; $299 avg.), plus off-site storage and outsourced linen ops.',
      'People & Financial Control: Hired and trained 50+ W2 staff and subcontractors (incl. 2 managers) with 3–7 year retention. Managed payroll, contracts, and billing across Gusto, QuickBooks, and Square, sustaining a 99.2% collection rate and <0.1% bad debt.',
      'Stack Evaluation & Automation: Leveraged 5+ years in Jobber to audit 31 platforms (incl. Connecteam, Housecall Pro) and wire Airtable, Make, Zapier, Twilio, GPS, and cloud APIs. Automated Python payroll exports (~5 hrs/wk saved) and iCal dispatch—lifting cleaner assignment 74% → 96% and cutting closeout 84% (6.7 → 1.1 days).',
      'Custom Platform Rollout: Shipped BrightBase (React, TypeScript, FastAPI, 71 PostgreSQL tables), replacing 3 paid tools with instant-estimate intake, Google Maps imaging, Airbnb/Vrbo sync, offline crew app, Twilio SMS, and Stripe payouts—validated via UAT, parallel payroll cutover, and 5,300+ CI tests.',
      'Revenue Intelligence (Power BI): Built 4 star-schema models (68 DAX measures, Python/Power Query ETL) on anonymized Jobber data—tracking $413.6K in 2024 revenue (+19.4% YoY vs. matching 2023 dates; +59.1% commercial, +99.7% rentals), 62.8% rebooking, recurring visits rising 90% → 97%, and +20% booked value per scheduled hour.',
    ],
  },
  {
    role: 'Founder & Product Developer',
    org: 'MLinx Studio · 2,412 commits & 1,274 PRs (2026)',
    when: '2026 – Present',
    points: [
      'Commercialized SaaS Apps: Productized iCal, Twilio, GPS, and Stripe Connect workflows into live products: Turn Board (turn-board.app, Airbnb/Vrbo turns & login-free crew links), LINX (cleanlinx.pro, ID-verified cleaner marketplace with Stripe Connect payouts), M Linx Guide (guest guidebooks with gated door codes), and Potline (plotlines.ai.studio, offline-first Gulf of Maine marine forecasts & trap logs).',
      'AI Systems & Client Delivery: Built Agent Command Center (custom MCP server + Claude Agent SDK with human approval gates on all writes), 8 free service-business web tools, a NH masonry contractor site with an in-browser 3D material/lighting studio, and 2 NH client site migrations with redirects, HubSpot pipelines, and handoff guides.',
    ],
  },
  {
    role: 'Lead Dental Assistant & Administrative Support',
    org: 'Southern Maine dental practices',
    when: '2014 – 2018',
    points: ['Eaglesoft EHR/Practice Management, patient scheduling, billing documentation and staff training.'],
  },
  {
    role: 'Administrative Assistant',
    org: 'Southern Maine Community College, Office of the President',
    when: '2013 – 2014',
    points: ['Executive correspondence, scheduling and confidential records administration.'],
  },
] as const;

export const resumeProjects = [
  {
    title: 'BrightBase Operations Platform',
    stack: 'React · TypeScript · FastAPI · 71 PostgreSQL Tables · 5,300+ CI Tests',
    href: '/work/brightbase/',
  },
  {
    title: 'Twenty CRM Custom Extension',
    stack: 'TypeScript · Twenty SDK · 7 Custom Objects · 109 Unit Tests',
    href: '/work/twenty-crm/',
  },
  {
    title: 'Power BI Revenue & Operations Suite',
    stack: 'PBIP/TMDL · 68 DAX Measures · pandas · 4 Star-Schema Models',
    href: '#data',
  },
] as const;

export const education = [
  {
    title: 'B.S.B.A. in Business Analytics & Artificial Intelligence',
    detail: 'Minor in Computer Science · University of Southern Maine · Expected Dec 2028 · GPA 3.58',
  },
  {
    title: 'Certifications & Simulations',
    detail: 'Google Foundations of Business Intelligence & IBM GenAI for Data Analytics (Coursera, Dec 2026) · BCG GenAI 10-K/10-Q Python Bot & Vista Equity AI in Action NPS GenAI (Forage, Feb 2026)',
  },
] as const;

export const contactRow = [
  { label: 'EMAIL', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'LINKEDIN', value: links.linkedinLabel, href: links.linkedin },
  { label: 'GITHUB', value: links.githubLabel, href: links.github },
  { label: 'STUDIO', value: links.studioLabel, href: links.studio },
] as const;
