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

export function ResumeSection() {
  return (
    <section
      id="resume"
      aria-labelledby="ct-h"
      className="section-anchor section-rule relative overflow-x-clip bg-gradient-to-b from-transparent via-[#02070f]/80 to-[#02060c]"
    >
      <Container className="section-anchor relative z-10 flex flex-col gap-12 py-18 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-2.5">
            <Eyebrow>{resumeHeader.eyebrow}</Eyebrow>
            <h2 id="ct-h" className={sectionHeading}>
              {resumeHeader.heading}
            </h2>
            <p className="text-[15.5px] text-neutral-300">{resumeHeader.line}</p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <a
              href={profile.resumePath}
              download={profile.resumeFilename}
              className="rounded-full bg-[#f4f1ea] px-5 py-2.5 text-[14px] font-semibold text-[#06121e] shadow-[0_8px_24px_-10px_rgba(94,234,212,0.5)] transition hover:bg-accent-300 hover:text-[#04101a]"
            >
              Download PDF ↓
            </a>
            <a
              href={profile.resumePath}
              target="_blank"
              rel="noopener"
              className="rounded-full border border-white/20 bg-white/[0.06] px-5 py-2.5 text-[14px] font-medium text-ink backdrop-blur-sm transition hover:border-accent/60 hover:bg-accent/15 hover:text-accent-300"
            >
              Open PDF ↗
            </a>
            <a
              href={profile.masterResumePath}
              download={profile.masterResumeFilename}
              className="rounded-full border border-white/14 bg-transparent px-4 py-2.5 text-[13.5px] font-medium text-neutral-300 transition hover:border-accent/55 hover:text-accent-300"
            >
              Master / ATS PDF ↓
            </a>
          </div>
        </div>

        {/* The nav's "Contact" target. Keep this id here and keep this first. */}
        <div id="contact" className="section-anchor flex flex-col gap-3">
          <p className="font-mono-ui text-[11px] tracking-[0.16em] text-accent-400/90 uppercase">
            Contact
          </p>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,180px),1fr))] border-y border-white/12">
            {contactRow.map((item) => (
              <a
                key={item.label}
                href={item.href}
                {...(item.href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}
                className="flex flex-col gap-1 py-4 pr-5 text-ink transition hover:text-accent-300"
              >
                <span className="font-mono-ui text-[11px] tracking-[0.12em] text-neutral-500">
                  {item.label}
                </span>
                <span className="text-[16.5px] font-medium break-words">{item.value}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Museum-lit warm-paper Résumé Dossier resting cleanly at the abyssal floor */}
        <div className="rounded-[22px] bg-paper p-[clamp(24px,5vw,56px)] text-paper-ink shadow-[0_36px_96px_-24px_rgba(0,0,0,0.92),0_0_0_1px_rgba(255,255,255,0.12)]">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-2 border-b border-paper-rule pb-6">
              <p className="text-[clamp(26px,3vw,34px)] font-bold tracking-[-0.02em]">
                {resumeCard.name}
              </p>
              <p className="text-[15px] font-medium text-paper-label">{resumeCard.title}</p>
              <p className="max-w-[78ch] pt-2 text-[15px] leading-[1.65] text-paper-body">
                {resumeCard.summary}
              </p>

              <dl className="mt-4 grid grid-cols-2 gap-3 rounded-[12px] border border-paper-rule bg-[#f2efe8] p-3.5 sm:grid-cols-4 sm:gap-0 sm:divide-x sm:divide-paper-rule sm:p-4">
                {resumeMetrics.map((m) => (
                  <div
                    key={m.label}
                    className="flex flex-col gap-0.5 sm:px-4 sm:first:pl-1 sm:last:pr-1"
                  >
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
              <p className="text-[11.5px] font-bold tracking-[0.14em] text-paper-soft">
                EXPERIENCE
              </p>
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
                  <div
                    key={proj.title}
                    className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5"
                  >
                    {proj.href.startsWith('/') ? (
                      <Link
                        href={proj.href}
                        className="text-[14.5px] font-bold text-paper-ink hover:text-paper-label"
                      >
                        {proj.title} →
                      </Link>
                    ) : (
                      <a
                        href={proj.href}
                        className="text-[14.5px] font-bold text-paper-ink hover:text-paper-label"
                      >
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
