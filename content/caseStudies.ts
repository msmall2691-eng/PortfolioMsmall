/**
 * Case-study pages at /work/<slug>/.
 *
 * These replace the two claude.ai artifacts the Selected-work cards used to
 * point at, so every link on the site stays on megan.mlinx.studio.
 */

export type Decision = { title: string; why: string; cost: string };

export type CaseStudy = {
  slug: string;
  title: string;
  lede: string;
  metaDescription: string;
  meta: readonly { label: string; value: string }[];
  sections: readonly CaseSection[];
  liveUrl?: { href: string; label: string };
  /** Optional figure shown under the hero. */
  image?: { src: string; alt: string; caption: string; width: number; height: number };
  /** Optional flow diagram (rendered from Mermaid) shown under the figure. */
  diagram?: { src: string; alt: string; heading: string; width: number; height: number };
};

export type CaseSection =
  | { kind: 'prose'; eyebrow: string; heading: string; paragraphs: readonly string[] }
  | { kind: 'flow'; eyebrow: string; heading: string; steps: readonly { title: string; detail: string }[]; note?: string }
  | { kind: 'diagram'; eyebrow: string; heading: string; src: string; alt: string; width: number; height: number; note?: string }
  /**
   * A phone screenshot. Separate from `diagram` because that one forces
   * `min-w-[820px]` and sideways scrolling, which is right for a wide flow
   * chart and very wrong for a portrait screen.
   */
  | { kind: 'phone'; eyebrow: string; heading: string; src: string; alt: string; width: number; height: number; note?: string }
  | { kind: 'decisions'; eyebrow: string; heading: string; items: readonly Decision[] }
  | { kind: 'beforeAfter'; eyebrow: string; heading: string; rows: readonly { before: string; after: string }[] }
  | { kind: 'boxes'; eyebrow: string; heading: string; intro?: string; facts?: readonly { value: string; label: string }[]; boxes: readonly { title: string; items: readonly string[] }[]; note?: string };

export const caseStudies: readonly CaseStudy[] = [
  {
    slug: 'brightbase',
    diagram: {
      src: '/img/diagrams/brightbase.webp',
      alt: "Flow diagram: a request is quoted; if the client accepts it is scheduled, sent to the crew's phone, cleaned, invoiced and paid, then the subcontractor is paid. Recurring jobs loop back to scheduling; declined quotes get a follow-up.",
      heading: 'One job, from request to paid',
      width: 1568,
      height: 198,
    },
    title: 'BrightBase',
    lede: 'The software my cleaning company runs on. Scheduling, a crew phone app, rental turnovers, billing and payouts, in one place.',
    metaDescription:
      'Case study: BrightBase, the operations system Megan Small designed and built for The Maine Cleaning Co., now in daily use by the office and crews.',
    meta: [
      { label: 'Role', value: 'Requirements, build and rollout, with Claude Code' },
      { label: 'Stack', value: 'Python · FastAPI · React · PostgreSQL' },
      { label: 'Status', value: 'In daily use · 4,100+ tests' },
    ],
    image: {
      src: '/img/bb-schedule.webp',
      alt: 'BrightBase office schedule, color-coded by service type, client names removed',
      caption: 'The office schedule, color-coded by service type. Client names removed.',
      width: 1400,
      height: 854,
    },
    sections: [
      {
        kind: 'beforeAfter',
        eyebrow: 'THE PROBLEM',
        heading: 'Too many apps, too much retyping',
        rows: [
          { before: 'Separate apps for jobs, CRM, phone and booking', after: 'One system' },
          { before: 'Subcontractor pay typed into the bank by hand', after: 'Every payout tracked, with 1099 totals' },
          { before: '74% of visits had a cleaner recorded (2023)', after: '96% (2025)' },
          { before: 'Website requests made duplicate clients', after: 'One intake path with duplicate checks' },
        ],
      },
      {
        kind: 'flow',
        eyebrow: 'HOW I BUILT IT',
        heading: 'Four steps',
        steps: [
          { title: 'Map', detail: 'Followed a job from request to paid with the office and crews' },
          { title: 'Find', detail: 'Used bank and visit records to see where data got retyped' },
          { title: 'Specify', detail: 'Wrote rules and acceptance criteria, each tied to a test' },
          { title: 'Roll out', detail: 'Shipped in phases beside the old tools until they matched' },
        ],
      },
      {
        kind: 'diagram',
        eyebrow: 'ROLLOUT',
        heading: 'How each phase went live',
        src: '/img/diagrams/brightbase-rollout.webp',
        alt: 'Flow diagram: requirements from the office and crews become a data model and acceptance criteria. Each phase is built, then must pass automated tests and crew testing or go back for fixes. Passing phases have their data migrated and validated, run beside the old tool for a full pay period, and have invoices and Stripe payments tested before cutover. Then the next phase starts.',
        width: 1568,
        height: 344,
        note: 'Payroll stayed in Connecteam until BrightBase matched it for a full pay period, and no customer was billed until invoices and Stripe payments had been tested end to end.',
      },
      {
        kind: 'phone',
        eyebrow: 'THE CREW APP',
        heading: 'What a cleaner sees on the day',
        src: '/img/bb-crew-turnover.webp',
        alt: 'The crew phone app showing a turnover job: the time, the property, its address, a photo of the house, guest check-out and check-in times, and the booking note from the office.',
        width: 660,
        height: 1434,
        note: 'A real screen from the app. Every customer detail is sample data \u2014 property, address, guest name, booking reference and door code \u2014 and the photo is one of Megan\u2019s own properties, not a customer\u2019s.',
      },
      {
        kind: 'decisions',
        eyebrow: 'DECISIONS',
        heading: 'Three choices and their trade-offs',
        items: [
          {
            title: 'Paid per job, not per hour',
            why: 'Subcontractor payouts come only from completed work and move one way: due, sent, paid.',
            cost: 'Hourly staff needed a separate path.',
          },
          {
            title: 'Turnovers from booking calendars',
            why: 'Airbnb and VRBO checkouts become scheduled cleans automatically.',
            cost: 'Calendars refresh every 15 minutes, not instantly.',
          },
          {
            title: 'Each business walled off',
            why: 'Database-level security keeps every company’s data separate, so it can serve other businesses.',
            cost: 'Every new table needs a security rule and a test.',
          },
        ],
      },
      {
        kind: 'boxes',
        eyebrow: 'STATUS',
        heading: 'Where it stands',
        facts: [
          { value: '4,100+', label: 'automated tests' },
          { value: '96%', label: 'visits with a cleaner assigned (2025)' },
          { value: '5', label: 'phases to roll out the crew app' },
        ],
        boxes: [
          { title: 'In use', items: ['Scheduling and dispatch', 'Crew phone app, works offline', 'Invoices, payments and payouts'] },
          { title: 'Next', items: ['Retire Jobber after one billing cycle', 'Settings so other businesses can use it'] },
        ],
      },
    ],
  },
  {
    slug: 'linx',
    diagram: {
      src: '/img/diagrams/linx.webp',
      alt: 'Flow diagram: an owner posts a turnover, vetted cleaners bid, the owner awards one under a row lock and the address unlocks, the cleaner finishes, one Stripe charge pays the cleaner and the fee, and both sides review. A cancellation puts the job back on the bench.',
      heading: 'One turnover, from posted to reviewed',
      width: 1568,
      height: 206,
    },
    title: 'linx',
    lede: 'A marketplace for rental turnovers: owners post the clean between guests, vetted cleaners bid, the owner hires one.',
    metaDescription:
      'Case study: linx, a marketplace for rental turnover cleanings with vetting, bidding and Stripe Connect payouts. Built by Megan Small.',
    meta: [
      { label: 'Role', value: 'Solo, with an AI coding agent' },
      { label: 'Stack', value: 'FastAPI · PostgreSQL · React · Stripe Connect' },
      { label: 'Status', value: 'Launch ready · 900+ tests' },
    ],
    image: {
      src: '/img/linx-landing.webp',
      alt: 'The linx landing page: a rental turnover with three bids from vetted cleaners',
      caption: 'The linx landing page, captured from the app. The bids shown are the page\'s own sample.',
      width: 1280,
      height: 720,
    },
    sections: [
      {
        kind: 'decisions',
        eyebrow: 'DECISIONS',
        heading: 'Three choices and their trade-offs',
        items: [
          {
            title: 'Address hidden until hired',
            why: 'Bidders see the area, not the house or the gate code.',
            cost: 'Cleaners price without the exact address.',
          },
          {
            title: 'One winner, guaranteed',
            why: 'A database lock means two owners accepting at once can’t both win.',
            cost: 'Awards on the same job wait their turn.',
          },
          {
            title: 'One Stripe charge',
            why: 'Pays the cleaner and takes the fee together, safe to retry.',
            cost: 'Every cleaner finishes Stripe setup first.',
          },
        ],
      },
      {
        kind: 'boxes',
        eyebrow: 'STATUS',
        heading: 'Where it stands',
        // Counted against msmall2691-eng/linx @ a9780d6 (7 Nov 2026):
        //   905 backend pytest functions across 46 files
        //   17 __tablename__ declarations
        //   UserRole enum = exactly OWNER, CLEANER, ADMIN
        facts: [
          { value: '900+', label: 'automated tests' },
          { value: '17', label: 'database tables' },
          { value: '3', label: 'roles: owner, cleaner, admin' },
        ],
        boxes: [
          { title: 'Built', items: ['Posting, bidding and hiring', 'Cleaner vetting queue', 'Payments, refunds and reviews'] },
          { title: 'Before launch', items: ['Turn on Stripe tax reporting', 'Open the first region'] },
        ],
      },
    ],
  },
  {
    slug: 'agent-command-center',
    diagram: {
      src: '/img/diagrams/acc.webp',
      alt: "Flow diagram: pick an agent, it drafts the work with its crew rules; reading runs on its own, but any write or command waits for Meg's approval before it runs or is skipped, and the draft comes back to Meg.",
      heading: 'How an agent turn works',
      width: 1568,
      height: 270,
    },
    title: 'Agent Command Center',
    lede: 'One console for AI agents that help with the business, code and school. They draft; I approve anything that changes something.',
    metaDescription:
      'Case study: an AI agent command center with three crews and an approval step on every change. Built by Megan Small on Claude.',
    meta: [
      { label: 'Role', value: 'Design and build, solo' },
      { label: 'Stack', value: 'React · FastAPI · Claude Agent SDK · MCP' },
      { label: 'Rule', value: 'Nothing sends, pays or deploys without a tap' },
    ],
    image: {
      src: '/img/acc-console.webp',
      alt: 'The Agent Command Center: a roster of agents on the left and the Lead Intake agent open on the right',
      caption: 'The roster on the left, an agent on the right. Shown with sample agents.',
      width: 1400,
      height: 875,
    },
    sections: [
      {
        kind: 'boxes',
        eyebrow: 'THE CREWS',
        heading: 'Three crews, each with its own rules',
        boxes: [
          { title: 'Field', items: ['Crew briefings', 'Lead intake from Gmail', 'Follow-ups and reminders'] },
          { title: 'Build', items: ['Building and debugging', 'Security review', 'Safe database changes'] },
          { title: 'School', items: ['Plain-English tutoring', 'Study guides', 'Quiz-me practice'] },
        ],
      },
      {
        kind: 'boxes',
        eyebrow: 'THE CONNECTION',
        heading: 'A custom MCP server for BrightBase',
        intro:
          'I built an MCP (Model Context Protocol) server so the agents can work with live BrightBase requests, texts and emails through a fixed set of tools.',
        facts: [
          { value: '9', label: 'tools' },
          { value: '5', label: 'read tools, run on their own' },
          { value: '4', label: 'write tools, wait for approval' },
        ],
        boxes: [
          { title: 'Read', items: ['Customer requests and counts by status', 'Text and email threads', 'A full conversation'] },
          { title: 'Write, with approval', items: ['Send a text or an email', 'Update a request', 'Turn a request into a quote'] },
        ],
        note: 'The server runs inside the command center, so outside apps cannot connect to it.',
      },
      {
        kind: 'decisions',
        eyebrow: 'DECISIONS',
        heading: 'Three choices and their trade-offs',
        items: [
          {
            title: 'Reads run, writes wait',
            why: 'Searching runs on its own; editing files or running commands waits for approval.',
            cost: 'Big build tasks mean many taps.',
          },
          {
            title: 'Approve the exact message',
            why: 'Before a text or email goes out, the approval card shows who it goes to and what it says.',
            cost: 'Nothing goes out while I am away.',
          },
          {
            title: 'Rules belong to the crew',
            why: 'New agents inherit their crew’s rules automatically.',
            cost: 'One rule change affects the whole crew.',
          },
        ],
      },
    ],
  },
  {
    slug: 'maineclean',
    title: 'maineclean.co',
    lede: 'The cleaning company’s website. Customers get an instant price and book, and the request lands in BrightBase.',
    metaDescription:
      'Case study: maineclean.co, a booking website with instant estimates that feeds BrightBase. Built by Megan Small.',
    meta: [
      { label: 'Role', value: 'Design and build, solo' },
      { label: 'Stack', value: 'React · TypeScript · PostgreSQL' },
      { label: 'Status', value: 'Live' },
    ],
    liveUrl: { href: 'https://www.maineclean.co', label: 'Visit maineclean.co ↗' },
    image: {
      src: '/img/tmcc-estimate.webp',
      alt: 'The instant estimate form on maineclean.co',
      caption: 'The instant estimate: property type and size in, a price out.',
      width: 1400,
      height: 762,
    },
    sections: [
      {
        kind: 'flow',
        eyebrow: 'HOW IT WORKS',
        heading: 'From visit to booked job',
        steps: [
          { title: 'Price', detail: 'Pick the property type, size and how often' },
          { title: 'Request', detail: 'Send the booking request in one form' },
          { title: 'Intake', detail: 'It lands in BrightBase as one clean record' },
          { title: 'Follow up', detail: 'The office quotes and schedules from there' },
        ],
      },
      {
        kind: 'decisions',
        eyebrow: 'DECISIONS',
        heading: 'Three choices and their trade-offs',
        items: [
          {
            title: 'Price before contact',
            why: 'Visitors see an estimate without calling or emailing first.',
            cost: 'The estimate is a starting point, confirmed later.',
          },
          {
            title: 'One intake path',
            why: 'Every form goes through the same duplicate check before it reaches BrightBase.',
            cost: 'Each new form has to use that path.',
          },
          {
            title: 'Service areas from one source',
            why: 'Towns and services come from shared data, so every page agrees.',
            cost: 'Adding a town means updating the data, not a page.',
          },
        ],
      },
    ],
  },
  {
    slug: 'm-studio-tools',
    title: 'M Studio Tools',
    lede: 'Eight small browser tools for service businesses. Each answers one question, with no signup.',
    metaDescription:
      'Case study: eight no-signup browser tools for service businesses, including an instant quote estimator. Built by Megan Small.',
    meta: [
      { label: 'Role', value: 'Design and build, solo' },
      { label: 'Stack', value: 'Next.js · TypeScript · Tailwind' },
      { label: 'Live at', value: 'mlinx.studio/tools' },
    ],
    liveUrl: { href: 'https://mlinx.studio/tools', label: 'Try the tools ↗' },
    image: {
      src: '/img/mstudio-live.webp',
      alt: 'The mlinx.studio homepage: "Websites, web apps and custom tools for small businesses" over underwater footage',
      caption: 'mlinx.studio, where the tools live.',
      width: 1280,
      height: 720,
    },
    sections: [
      {
        kind: 'decisions',
        eyebrow: 'DECISIONS',
        heading: 'Three choices and their trade-offs',
        items: [
          {
            title: 'No signup',
            why: 'Anyone can see a result before giving an email.',
            cost: 'No lead capture on first use, on purpose.',
          },
          {
            title: 'Result beside the inputs',
            why: 'Change a field and the answer updates right there.',
            cost: 'On small phones it means more scrolling.',
          },
          {
            title: 'Quotes as a range',
            why: 'Matches how real quotes work.',
            cost: 'Some people want one number.',
          },
        ],
      },
      {
        kind: 'boxes',
        eyebrow: 'STATUS',
        heading: 'Done and still to do',
        boxes: [
          { title: 'Done', items: ['Eight tools live', 'Responsive on phone and desktop'] },
          { title: 'Still to do', items: ['Automated tests', 'Pricing checked against real jobs', 'Accessibility audit'] },
        ],
      },
    ],
  },
  {
    slug: 'm-linx-guide',
    title: 'M Linx Guide',
    lede: 'A phone-friendly guest guide for rentals, with door codes shown only to guests holding the right link.',
    metaDescription:
      'Case study: a digital guest guide for rental hosts, with private details kept behind a key in the link. Built by Megan Small.',
    meta: [
      { label: 'Role', value: 'Design and build, solo' },
      { label: 'Stack', value: 'Next.js · Supabase · Vercel' },
      { label: 'Status', value: 'Live · first paying client July 2026' },
    ],
    image: {
      src: '/img/gg-strip.webp',
      alt: 'Three screens from a guest guide on a phone',
      caption: 'A guest guide on a phone.',
      width: 1400,
      height: 820,
    },
    sections: [
      {
        kind: 'flow',
        eyebrow: 'HOW IT WORKS',
        heading: 'From host questions to guest page',
        steps: [
          { title: 'Intake', detail: 'Host answers a short questionnaire' },
          { title: 'Build', detail: 'The guide is made from a template' },
          { title: 'Share', detail: 'Guests open a link or QR code' },
          { title: 'Unlock', detail: 'Private details need the key' },
        ],
      },
      {
        kind: 'decisions',
        eyebrow: 'DECISIONS',
        heading: 'Three choices and their trade-offs',
        items: [
          {
            title: 'The key lives in the link',
            why: 'It sits after the #, so it never reaches the server or its logs.',
            cost: 'Lose the full link and the private part is gone until resent.',
          },
          {
            title: 'Its own database',
            why: 'Separate from every other product, with row-level security.',
            cost: 'One more project to maintain.',
          },
          {
            title: 'Four themes',
            why: 'Hosts match the guide to the property without a custom build.',
            cost: 'More styles to keep consistent.',
          },
        ],
      },
    ],
  },
  {
    slug: 'twenty-crm',
    title: 'Custom Twenty CRM Extension',
    lede: 'An open-source Twenty CRM extension that turns a general-purpose CRM into a recurring field-service operations platform—with 7 custom objects, an idempotent nightly scheduler, a crew dispatch board, and a unified omni-channel inbox.',
    metaDescription:
      'Case study: a modular Twenty CRM extension for recurring field-service scheduling, crew dispatch, and signature-verified SMS/Meta/Gmail messaging. Built by Megan Small.',
    meta: [
      { label: 'Role', value: 'Data modeling, extension engineering & testing' },
      { label: 'Stack', value: 'TypeScript · Twenty CRM SDK · PostgreSQL · Twilio · Meta Webhooks · Vitest' },
      { label: 'Status', value: 'Built & tested · 109 unit tests · Private repo' },
    ],
    sections: [
      {
        kind: 'beforeAfter',
        eyebrow: 'THE PROBLEM',
        heading: 'General-purpose CRMs don’t model recurring properties or crews',
        rows: [
          { before: 'Contacts tied to a single address field', after: 'Separate ServiceLocation records that outlive ownership changes' },
          { before: 'Recurring schedules entered manually or duplicated on re-runs', after: 'Nightly cron with unique <planId>:<date> idempotency keys' },
          { before: 'Texts, Facebook/Instagram DMs, web leads and Gmail split across apps', after: 'One signature-verified inbox attached directly to each client record' },
          { before: 'Paying per-seat CRM licenses for field cleaners who never log in', after: 'Cleaners modeled as a custom object outside paid Workspace Members' },
        ],
      },
      {
        kind: 'flow',
        eyebrow: 'DATA MODEL & WORKFLOW',
        heading: 'From recurring rule to dispatched visit',
        steps: [
          { title: 'ServiceLocation', detail: 'Stores property address, entry method, gate code and pet notes independent of the owner' },
          { title: 'ServicePlan', detail: 'Standing cadence rule (weekly, biweekly, 3-week, monthly, quarterly) attached to a property' },
          { title: 'Nightly Cron', detail: 'Materializes 8 rolling weeks of Jobs with a unique <planId>:<date> index so re-runs never duplicate' },
          { title: 'Dispatch & Inbox', detail: '7-day crew dispatch board with printable run sheets plus unified Twilio SMS, Meta and Gmail threads' },
        ],
        note: 'Keeping ServicePlan (the rule) separate from Job (a single visit) lets the office reschedule one Thursday without rewriting every Thursday after it.',
      },
      {
        kind: 'decisions',
        eyebrow: 'ARCHITECTURE DECISIONS',
        heading: 'Four engineering choices and their trade-offs',
        items: [
          {
            title: 'Phone-level STOP opt-out enforcement',
            why: 'Texting consent is checked against the destination phone number itself—not just the linked contact record—so an unlinked conversation thread can never route around an opt-out.',
            cost: 'Every outbound SMS path must run through a normalized phone lookup before dispatch.',
          },
          {
            title: 'Tap-to-move dispatch instead of drag-and-drop',
            why: 'Twenty front components execute in a Web Worker over Remote DOM, where getBoundingClientRect, ResizeObserver and drag-and-drop payloads fail silently. Tap-to-move works reliably across desktop and mobile.',
            cost: 'Less familiar at first glance than drag-and-drop calendars, though faster on phones.',
          },
          {
            title: 'Pure-function core in lib/ for 109 server-free unit tests',
            why: 'Recurrence math, timezone boundaries, phone normalization and provider webhook signature checks take no API client and no system clock—making the nightly scheduler deterministically testable without standing up a server.',
            cost: 'Requires keeping adapter glue thin around pure domain functions.',
          },
          {
            title: 'Stable universalIdentifiers & native view compatibility',
            why: 'Every custom object, field and view uses fixed universal IDs across publishes, and Jobs also expose Twenty’s native Calendar and Kanban views so operations never hinge on a single custom component.',
            cost: 'Schema renames must preserve IDs carefully; changing an ID drops and recreates the entity.',
          },
        ],
      },
      {
        kind: 'boxes',
        eyebrow: 'WHAT IT INCLUDES',
        heading: 'Scope and verification',
        facts: [
          { value: '7', label: 'Custom CRM objects' },
          { value: '12', label: 'Server-side logic functions' },
          { value: '109', label: 'Unit tests (no server needed)' },
          { value: '5', label: 'Messaging channels unified' },
        ],
        boxes: [
          {
            title: 'Custom schema & scheduling',
            items: [
              '7 custom objects: ServiceLocation, ServicePlan, Job, Crew, Cleaner, Conversation, ChannelMessage',
              'Idempotent 8-week rolling job generator backed by database unique indexes',
              '7-column crew dispatch board with printable crew run sheets',
            ],
          },
          {
            title: 'Omni-channel inbox & security',
            items: [
              'Signature-verified webhooks for Twilio SMS, Facebook Messenger and Instagram DMs',
              'Website intake webhook protected by shared secret and honeypot filtering',
              'Native Gmail sync on contact records; secrets isolated in serverVariables',
            ],
          },
        ],
        note: 'Repository stays private because its historical import scripts and test fixtures reference operational records; architecture walkthrough and code samples available on request.',
      },
    ],
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
