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
  title: 'Business Systems & RevOps | Implementation & Solutions Engineering',
  contact: `${profile.locationShort} · ${profile.email} · ${links.studioLabel} · github.com/${links.githubLabel}`,
  summary: `Founder and business systems builder with ${YEARS_IN_BUSINESS_WORD.toLowerCase()} years scaling a $1M+ multi-crew service operation and shipping the CRM, quoting, automation and BI platforms it runs on. Combining operator P&L ownership with full-stack implementation, UAT and analytics.`,
} as const;

export const jobs = [
  {
    role: 'Founder & Director of Operations',
    org: 'The Maine Cleaning Company',
    when: '2018 – present',
    points: [
      'Scaled multi-segment field ops across 4,900+ visits and 40 Maine towns to $1.09M revenue since 2023 ($413K peak year, +19% YoY; 4.9-star Google rating; 99.2% collection rate, bad debt under 0.1%).',
      'Grew commercial (+59% YoY; $49.6K avg account, up to $110K+) and short-term rental (+100% YoY) lines via on-site commercial scoping and instant-estimate systems—more than doubling revenue per active client ($2,294 to $4,887) and lifting recurring visit share from 90% to 97%+.',
      'Systematized dispatch, crew delegation and vendor operations (office vendors, bulk natural cleaning supplies, commercial laundry)—raising cleaner assignment from 74% to 96%, cutting job closeout lag 84% (6.7 to 1.1 days) and absorbing summer peaks of 220+ visits/month.',
      'Ran intake, quoting, scheduling, payroll and billing, including 500+ online booking requests (~70% booked) and a 63% repeat client rate.',
      'Evaluated 10+ field-service and CRM platforms (Jobber, Housecall Pro, Connecteam, HubSpot); gathered requirements from office and field teams, documented the relational model and built BrightBase to consolidate overlapping tools.',
      'Rolled BrightBase out in phases, migrating and validating data until it ran scheduling, dispatch, invoicing, Stripe payments and subcontractor payouts—with written acceptance criteria, automated tests, staff UAT and a full parallel payroll cutover.',
      'Automated payroll prep in Python via the Connecteam API (~5 hrs/week saved) and connected Stripe, Twilio, Google Calendar, Gmail, Airbnb/VRBO iCal feeds and Facebook lead ads into one intake pipeline.',
      'Hired, trained and managed 50+ employees and subcontractors, backed by standardized SOPs, training courses and P&L ownership.',
    ],
  },
  {
    role: 'Founder & Systems Developer',
    org: 'MLinx Studio, part-time freelance',
    when: '2026 – present',
    points: [
      'Build and hand off websites and tools for small businesses, from scoping to launch. Clients own every account.',
      'Launched Turn Board (turn-board.app), cleaning-turnover scheduling for Airbnb and Vrbo hosts, with accounts, team roles and Stripe subscription billing.',
      'Launched LINX (cleanlinx.pro), a New England marketplace for hiring ID-verified cleaners, with Stripe Connect payments and iCal turnover sync.',
      // Described, not named -- see the note in content/home.ts.
      'Moved a general contractor off Wix with 301 redirects and Search Console verification, and built and launched a marketing site for an admin-services firm.',
      'Built a masonry contractor a site around an in-browser 3D studio: visitors orbit three build assemblies, swap four stone and brick finishes under three lighting moods, slide the veneer back to the block core, and turn any configuration into an estimate request.',
      'Childcare launch: brand, website, a 16-page parent guide and a social calendar for a family childcare business.',
      'Built eight free browser tools at mlinx.studio/tools, including an instant quote, a website checker and live Maine weather and tide data, plus a tide and water app for a lobsterman.',
      'Launched M Linx Guide, digital guest guides for rental hosts, with four themes, an intake questionnaire and private delivery of door codes. First paying client July 2026.',
    ],
  },
  {
    role: 'Lead Dental Assistant & Administrative Support',
    org: 'Southern Maine Practices',
    when: '2014 – 2018',
    points: ['Scheduling, documentation, patient flow and staff training.'],
  },
  {
    role: 'Administrative Assistant',
    org: 'SMCC Office of the President',
    when: '2013 – 2014',
    points: ['Correspondence, scheduling and confidential records.'],
  },
] as const;

export const education = [
  {
    title: 'B.S. Business Analytics and AI',
    detail: 'Minor in Computer Science · University of Southern Maine · Expected Dec 2028 · GPA 3.58',
  },
  {
    title: 'Coursera certificates (completed)',
    detail: 'Foundations of Business Intelligence (Google) · Generative AI: Enhance Your Data Analytics Career (IBM) · Dec 2026',
  },
  {
    title: 'Forage job simulations (completed)',
    detail: 'BCG GenAI — a rule-based financial chatbot in Python and pandas, reading 10-K and 10-Q data. Vista Equity Partners AI in Action — NPS survey feedback turned into executive-ready insights, with repeatable GenAI workflows · Feb 2026',
  },
] as const;

export const contactRow = [
  { label: 'EMAIL', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'LINKEDIN', value: links.linkedinLabel, href: links.linkedin },
  { label: 'GITHUB', value: links.githubLabel, href: links.github },
  { label: 'STUDIO', value: links.studioLabel, href: links.studio },
] as const;
