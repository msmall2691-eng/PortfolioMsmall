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
  line: 'Open to business systems, RevOps, implementation and solutions engineering roles.',
} as const;

export const resumeCard = {
  name: profile.fullName,
  // Must match the PDF's subtitle exactly; they sit on the same page.
  title: 'Business Systems & RevOps | Software Implementation & Solutions Engineering',
  contact: `${profile.locationShort} · ${profile.email} · ${links.studioLabel} · github.com/${links.githubLabel}`,
  summary: `Operator-turned-systems builder with ${YEARS_IN_BUSINESS_WORD.toLowerCase()} years scaling a $1M+ multi-crew service business and architecting the CRM, quoting, automation and BI platforms it runs on. Proven end-to-end across requirements gathering, SaaS/ERP evaluation, open-source CRM extension, UAT, parallel cutovers and revenue analytics.`,
} as const;

export const jobs = [
  {
    role: 'Founder & Director of Operations',
    org: 'The Maine Cleaning Company',
    when: '2018 – present',
    points: [
      'Revenue & Account Scaling: Directed 4,900+ visits across 40 Maine towns ($1.09M since 2023; $413K peak year, +19% YoY; 4.9-star Google rating; 99.2% collection rate, bad debt under 0.1%). Expanded commercial (+59% YoY; $49.6K avg account, up to $110K+) and STR (+100% YoY) via on-site scoping and instant-estimate flows—doubling revenue/client ($2,294 to $4,887) and lifting recurring visit share from 90% to 97%+.',
      'SaaS Admin & Workflow Automation (2018–2025): Administered Jobber and Connecteam for 7 years; integrated Jobber with Airtable via REST API, eliminated duplicate records via Make, Zapier and Google Apps Script, automated Python payroll prep (~5 hrs/week saved) and synced Airbnb/VRBO iCal turnovers—raising cleaner assignment from 74% to 96% and cutting closeout lag 84% (6.7 to 1.1 days) across 220+ visit/month peaks.',
      'Platform Evaluation, Open-Source CRM Extension & Cutover (2025–2026): Evaluated 10+ field-service, ERP and CRM platforms (Housecall Pro, HubSpot, Odoo, QuickBooks, Twenty CRM); engineered a modular Twenty CRM extension (7 custom objects, idempotent nightly cron, dispatch board, signature-verified Twilio/Meta/Gmail inbox, 109 unit tests), then consolidated Jobber, Connecteam and CRM workflows into custom-built BrightBase via phased rollouts, written acceptance criteria, staff UAT and a full parallel payroll & Stripe billing cutover.',
      'Workforce, Vendors & SOPs: Hired, trained and managed 50+ employees and subcontractors with standardized SOPs, training documentation and P&L ownership; managed office vendors, bulk eco-supplies and commercial laundry accounts to cut weekly overhead.',
    ],
  },
  {
    role: 'Founder & Systems Developer',
    org: 'MLinx Studio, part-time freelance',
    when: '2026 – present',
    points: [
      'Build and hand off websites, migrations and operational tools for small businesses, from scoping to launch. Clients own every account.',
      'Launched Turn Board (turn-board.app), multi-tenant Airbnb and Vrbo turnover scheduling with accounts, team roles and Stripe subscription billing.',
      'Launched LINX (cleanlinx.pro), a New England marketplace for ID-verified cleaners with Stripe Connect payments and iCal turnover sync.',
      // Described, not named -- see the note in content/home.ts.
      'Migrated a general contractor off Wix with zero search loss (301 redirects, Search Console verification, HubSpot intake) and shipped a marketing site for an admin-services firm.',
      'Built a masonry contractor site around an in-browser 3D studio (orbit three assemblies, swap finishes/lighting, peel back veneer to block core) flowing directly into an estimate request.',
      'Launched M Linx Guide (digital STR guestbooks keeping door codes off public pages; first paying client July 2026) and eight free service-business tools at mlinx.studio/tools.',
    ],
  },
  {
    role: 'Lead Dental Assistant & Administrative Support',
    org: 'Southern Maine Practices',
    when: '2014 – 2018',
    points: ['Eaglesoft EHR/Practice Management, patient scheduling, billing documentation and staff training.'],
  },
  {
    role: 'Administrative Assistant',
    org: 'SMCC Office of the President',
    when: '2013 – 2014',
    points: ['Executive correspondence, scheduling and confidential records administration.'],
  },
] as const;

export const education = [
  {
    title: 'B.S.B.A. in Business Analytics & Artificial Intelligence',
    detail: 'Minor in Computer Science · University of Southern Maine · Expected Dec 2028 · GPA 3.58',
  },
  {
    title: 'Coursera certificates (completed)',
    detail: 'Foundations of Business Intelligence (Google) · Generative AI: Enhance Your Data Analytics Career (IBM) · Dec 2026',
  },
  {
    title: 'Forage job simulations (completed)',
    detail: 'BCG GenAI — rule-based financial chatbot in Python and pandas reading 10-K/10-Q filings · Vista Equity Partners AI in Action — NPS feedback turned into executive insights via repeatable GenAI workflows · Feb 2026',
  },
] as const;

export const contactRow = [
  { label: 'EMAIL', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'LINKEDIN', value: links.linkedinLabel, href: links.linkedin },
  { label: 'GITHUB', value: links.githubLabel, href: links.github },
  { label: 'STUDIO', value: links.studioLabel, href: links.studio },
] as const;
