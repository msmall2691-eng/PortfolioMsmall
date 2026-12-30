import { Container, sectionHeading } from './ui';
import { profile } from '@/content/site';
import { contactRow } from '@/content/resume';

/**
 * Abyssal closing contact stage featuring Megan's crimson octopus holding a
 * glowing cyan lantern in the lower-right corner. Text is deliberately capped
 * to `max-w-[580px]` on the left so the octopus and lantern remain unobstructed.
 */
export function ClosingLantern() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-h"
      className="section-anchor relative flex min-h-[clamp(440px,54svh,580px)] items-center overflow-hidden bg-[#02060b]"
    >
      {/* Background photograph/art: octopus holding cyan lantern anchored bottom-right */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/img/ocean/octopus-lantern.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={1280}
        height={720}
        className="pointer-events-none absolute inset-0 block size-full object-cover object-[78%_bottom] opacity-95 sm:object-right-bottom"
      />

      {/* Static dissolves: top from #02070e (#resume), gentle left readability veil, bottom into #02060b footer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(95deg, rgba(2,6,11,0.92) 0%, rgba(2,6,11,0.72) 44%, rgba(2,6,11,0.12) 74%, rgba(2,6,11,0.18) 100%), linear-gradient(180deg, #02070e 0%, rgba(2,7,14,0) 24%, rgba(2,6,11,0) 76%, #02060b 100%)',
        }}
      />

      <Container className="relative z-10 py-16 md:py-24">
        <div className="flex max-w-[580px] flex-col gap-5">
          <p className="font-mono-ui text-[11px] tracking-[0.18em] text-accent-400/90 uppercase">
            Southern Maine &amp; remote · open to roles
          </p>
          <h2 id="contact-h" className={sectionHeading}>
            Let&rsquo;s build systems that actually fit.
          </h2>
          <p className="max-w-[46ch] text-[15.5px] leading-[1.65] text-neutral-300 text-pretty">
            Available for business systems, implementation, analytics, and product engineering roles.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full bg-[#f4f1ea] px-5 py-2.5 text-[14px] font-semibold text-[#06121e] transition-colors hover:bg-accent-300 hover:text-[#04101a]"
            >
              Email me
            </a>
            <a
              href={profile.resumePath}
              download={profile.resumeFilename}
              className="rounded-full border border-white/22 bg-[#040c16]/75 px-5 py-2.5 text-[14px] font-medium text-ink transition-colors hover:border-accent/60 hover:text-accent-300"
            >
              Download résumé (PDF) ↓
            </a>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-x-8 gap-y-4 border-t border-white/14 pt-6 sm:grid-cols-2">
            {contactRow.map((item) => (
              <a
                key={item.label}
                href={item.href}
                {...(item.href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}
                className="flex flex-col gap-0.5 text-ink transition-colors hover:text-accent-300"
              >
                <span className="font-mono-ui text-[10.5px] tracking-[0.12em] text-neutral-500 uppercase">
                  {item.label}
                </span>
                <span className="text-[15.5px] font-medium break-words">{item.value}</span>
              </a>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
