import Link from 'next/link';
import { Container, Eyebrow, sectionHeading } from './ui';
import { profile } from '@/content/site';
import {
  resumeHeader,
  resumeMetrics,
  resumeCard,
  jobs,
  resumeProjects,
  education,
  contactRow,
} from '@/content/resume';

/**
 * Résumé and contact.
 *
 * CONTACT COMES FIRST, and it carries `id="contact"`. Both of those are
 * deliberate and both were bugs.
 *
 * The id used to sit on the <Container> wrapping this whole section, so the
 * nav's "Contact" link scrolled to 5541px while the email and LinkedIn row
 * was at 6534px -- 993px, more than a full screen, further down. The single
 * link a hiring manager is most likely to use was pointing at the résumé
 * heading. Now the id is on the thing it names, and that thing is the first
 * thing in the section.
 *
 * THE CARD IS A SUMMARY, NOT THE WHOLE RÉSUMÉ. It used to render every
 * bullet of every role: 721 words, of which 379 were those bullets. They
 * were also collapsed behind a 620px fade, so most of them were invisible
 * until you clicked -- a click to reveal text that a second click downloads
 * in better form. The PDF is offered multiple times on this page and it is
 * the artefact people actually keep.
 *
 * So the card now carries the summary, the 4 headline metrics, the roles with
 * their dates, selected technical projects, and education. `jobs[].points`
 * stays in content/resume.ts; full detail is in both downloadable PDFs above.
 */
export function ResumeSection() {
  return (
    <section
      id="resume"
      aria-labelledby="ct-h"
      className="section-anchor section-rule relative overflow-hidden bg-surface-3"
    >
      {/* Megan's indigo octopus illustration softly echoing her brand palette in the top-right margin */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/img/art/art-octopus.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={520}
        height={390}
        className="art-feather-right pointer-events-none absolute -top-6 -right-12 hidden w-[360px] opacity-[0.22] select-none lg:block xl:w-[440px]"
      />
      <Container className="section-anchor relative z-10 flex flex-col gap-10 pt-20 pb-18">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div className="flex flex-col gap-2.5">
            <Eyebrow>{resumeHeader.eyebrow}</Eyebrow>
            <h2
              id="ct-h"
              className={sectionHeading}
            >
              {resumeHeader.heading}
            </h2>
            <p className="text-[15.5px] text-neutral-300">{resumeHeader.line}</p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <a
              href={profile.resumePath}
              download={profile.resumeFilename}
              className="rounded-[10px] bg-ink px-[18px] py-[11px] text-[14.5px] font-semibold text-ink-invert hover:bg-accent"
            >
              Download PDF ↓
            </a>
            <a
              href={profile.resumePath}
              target="_blank"
              rel="noopener"
              className="rounded-[10px] border border-rule-outline px-[18px] py-[11px] text-[14.5px] font-semibold text-ink hover:border-accent hover:text-accent-700"
            >
              Open PDF ↗
            </a>
            <a
              href={profile.masterResumePath}
              download={profile.masterResumeFilename}
              className="rounded-[10px] border border-rule-inner bg-card px-[16px] py-[11px] text-[14px] font-medium text-neutral-300 hover:border-accent hover:text-accent-700"
            >
              Master / ATS PDF ↓
            </a>
          </div>
        </div>

        {/* The nav's "Contact" target. Keep this id here and keep this first. */}
        <div id="contact" className="section-anchor flex flex-col gap-1.5">
          <p className="text-[18px] font-semibold">Get in touch</p>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,170px),1fr))] border-t border-rule-inner">
            {contactRow.map((item) => (
              <a
                key={item.label}
                href={item.href}
                {...(item.href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}
                className="flex flex-col gap-1 py-4 pr-5 text-ink hover:text-accent-300"
              >
                <span className="font-mono-ui text-[11.5px] tracking-[0.1em] text-neutral-500">
                  {item.label}
                </span>
                {/*
                  No `truncate` here. At 768 the grid resolved to 3x240px and
                  the LinkedIn value was cut off mid-string -- a contact
                  detail a reader cannot use. The 170px minimum lets a long
                  value wrap to its own row instead. The handle is short now
                  (in/engmeg26), so nothing clips today; keep this anyway,
                  because the next long value would clip again.
                */}
                <span className="text-[17px] font-medium break-words">{item.value}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="rounded-[18px] bg-paper p-[clamp(24px,5vw,56px)] text-paper-ink shadow-[0_20px_50px_rgba(28,30,50,0.10)]">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-2 border-b border-paper-rule pb-6">
              <p className="text-[clamp(26px,3vw,34px)] font-bold tracking-[-0.02em]">
                {resumeCard.name}
              </p>
              <p className="text-[15px] font-medium text-paper-label">{resumeCard.title}</p>
              {/*
                resumeCard.contact is not rendered. It is the same email,
                studio and GitHub as the contact row directly above this card.
              */}
              <p className="max-w-[78ch] pt-2 text-[15px] leading-[1.65] text-paper-body">
                {resumeCard.summary}
              </p>

              <dl className="mt-4 grid grid-cols-2 gap-3 rounded-[12px] border border-paper-rule bg-surface-3/60 p-3.5 sm:grid-cols-4 sm:gap-0 sm:divide-x sm:divide-paper-rule sm:p-4">
                {resumeMetrics.map((m) => (
                  <div key={m.label} className="flex flex-col gap-0.5 sm:px-4 sm:first:pl-1 sm:last:pr-1">
                    <dt className="order-2 text-[12px] font-semibold text-paper-ink">{m.label}</dt>
                    <dd className="order-1 m-0 text-[20px] font-bold tracking-[-0.02em] text-paper-ink">
                      {m.value}
                    </dd>
                    <dd className="order-3 m-0 text-[11.5px] text-paper-soft">{m.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="flex flex-col gap-4">
              <p className="text-[11.5px] font-bold tracking-[0.14em] text-paper-soft">EXPERIENCE</p>
              {jobs.map((job) => (
                <div key={job.role} className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                  <span className="text-[15.5px] font-bold">{job.role}</span>
                  <span className="text-[13.5px] text-paper-muted">{job.org}</span>
                  <span className="font-mono-ui text-[12.5px] text-paper-soft">{job.when}</span>
                </div>
              ))}
              <p className="text-[14px] text-paper-soft">
                Full metrics and role bullets are in the 2-page PDF and Master / ATS PDF above.
              </p>
            </div>

            <div className="flex flex-col gap-3 border-t border-paper-rule pt-6">
              <p className="text-[11.5px] font-bold tracking-[0.14em] text-paper-soft">
                SELECTED TECHNICAL PROJECTS
              </p>
              <div className="flex flex-col gap-2.5">
                {resumeProjects.map((proj) => (
                  <div key={proj.title} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                    {proj.href.startsWith('/') ? (
                      <Link href={proj.href} className="text-[14.5px] font-bold text-paper-ink hover:text-accent">
                        {proj.title} →
                      </Link>
                    ) : (
                      <a href={proj.href} className="text-[14.5px] font-bold text-paper-ink hover:text-accent">
                        {proj.title} →
                      </a>
                    )}
                    <span className="font-mono-ui text-[12px] text-paper-label">{proj.stack}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-paper-rule pt-6">
              <p className="text-[11.5px] font-bold tracking-[0.14em] text-paper-soft">
                EDUCATION AND CREDENTIALS
              </p>
              {education.map((item) => (
                <div key={item.title} className="flex flex-col gap-0.5">
                  <span className="text-[14.5px] font-bold">{item.title}</span>
                  <span className="text-[13.5px] text-paper-muted">{item.detail}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
