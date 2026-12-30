import Link from 'next/link';
import { Container, sectionHeading } from './ui';
import { HeaderFootage } from './HeaderFootage';
import { profile, links } from '@/content/site';
import { intro, projects, moreWork, github, aboutShort } from '@/content/home';

const linkCls = 'font-medium text-accent-soft transition-colors hover:text-accent-300';

function Go({ href, children }: { href: string; children: React.ReactNode }) {
  const isNextRoute = href.startsWith('/') && !href.startsWith('/wrapped');
  return isNextRoute ? (
    <Link href={href} className={linkCls}>
      {children}
    </Link>
  ) : (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noopener' : undefined}
      className={linkCls}
    >
      {children}
    </a>
  );
}

/**
 * Opening cinema frame.
 *
 * Keeps the right half of the viewport intentionally open so Megan's 4K reef
 * film (octopus, sea turtle, sunlit coral) breathes unobstructed rather than
 * hiding behind SaaS boxes. Experience now lives in the Story chapter below.
 */
export function Intro() {
  return (
    <HeaderFootage>
      <Container className="flex flex-col gap-10 pb-14 sm:pb-16">
        <div className="flex max-w-[600px] flex-col gap-4">
          <p className="font-mono-ui text-[11px] tracking-[0.18em] text-accent-400/90 uppercase">
            {intro.eyebrow}
          </p>
          <h1 className="text-[clamp(42px,5.4vw,66px)] leading-[0.99] font-semibold tracking-[-0.035em] text-ink">
            {intro.name}
          </h1>
          <p className="text-[17px] font-medium text-accent-300/95 sm:text-[18px]">
            {intro.role}
          </p>
          <p className="max-w-[48ch] text-[15.5px] leading-[1.65] text-neutral-200/88 text-pretty sm:text-[16px]">
            {intro.line}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#work"
              className="rounded-full bg-[#f4f1ea] px-5 py-2.5 text-[14px] font-semibold text-[#06121e] shadow-[0_10px_28px_-10px_rgba(94,234,212,0.5)] transition hover:bg-accent-300 hover:text-[#04101a]"
            >
              Explore work ↓
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full border border-white/22 bg-white/[0.06] px-5 py-2.5 text-[14px] font-medium text-white backdrop-blur-sm transition hover:border-accent/60 hover:bg-accent/15 hover:text-accent-300"
            >
              Get in touch
            </a>
            <a
              href={links.github}
              target="_blank"
              rel="noopener"
              className="px-2 py-2 text-[14px] font-medium text-neutral-300 transition hover:text-accent-300"
            >
              GitHub ↗
            </a>
          </div>
        </div>

        {/* Quiet architectural proof ledger spanning the bottom waterline */}
        <dl className="grid max-w-[780px] grid-cols-2 gap-x-8 gap-y-4 border-t border-white/14 pt-5 sm:grid-cols-4">
          {intro.highlights.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-0.5">
              <dt className="order-2 font-mono-ui text-[10.5px] tracking-[0.1em] text-neutral-400 uppercase">
                {stat.label}
              </dt>
              <dd className="order-1 m-0 text-[20px] font-semibold tracking-[-0.02em] text-ink">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </HeaderFootage>
  );
}

const FEATURED_COUNT = 4;

export function Projects() {
  const featured = projects.slice(0, FEATURED_COUNT);
  const rest = projects.slice(FEATURED_COUNT);
  return (
    <section
      id="work"
      aria-labelledby="work-h"
      className="section-anchor relative overflow-x-clip"
    >
      {/* Megan's crimson reef-glow painting dissolving cleanly into upper-right dark water */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/img/art/art-reefglow.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={680}
        height={530}
        className="art-dissolve-right parallax-art-slow pointer-events-none absolute top-44 -right-12 hidden w-[460px] opacity-55 mix-blend-lighten select-none md:block xl:w-[600px]"
      />

      <Container className="relative z-10 flex flex-col gap-10 py-16 md:gap-12 md:py-24">
        <div className="flex flex-col gap-2">
          <p className="font-mono-ui text-[11px] tracking-[0.16em] text-accent-400/90 uppercase">
            Selected work
          </p>
          <h2 id="work-h" className={sectionHeading}>
            Projects
          </h2>
          <p className="max-w-[46ch] text-[15px] text-neutral-400">
            Live products and systems case studies.
          </p>
        </div>

        <ul className="m-0 grid list-none gap-7 p-0 sm:grid-cols-2 lg:gap-8">
          {featured.map((p) => (
            <li
              key={p.title}
              className="sea-glass sea-glass-interactive group relative flex flex-col overflow-hidden rounded-[20px]"
            >
              <div className="relative h-[200px] w-full overflow-hidden border-b border-white/10 bg-[#05101c] lg:h-[250px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.img}
                  alt={p.alt}
                  loading="lazy"
                  className="block size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  style={{ objectPosition: p.position ?? 'center' }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#061321]/80 to-transparent"
                />
              </div>

              <div className="flex flex-1 flex-col gap-2 p-5 sm:p-6">
                <span className="font-mono-ui text-[10.5px] tracking-[0.12em] text-accent-400/85 uppercase">
                  {p.tag}
                </span>
                <h3 className="text-[19px] font-semibold tracking-[-0.015em] text-ink">
                  <Link
                    href={p.href}
                    className="text-ink after:absolute after:inset-0 hover:text-accent-300"
                  >
                    {p.title}
                  </Link>
                </h3>
                <p className="text-[14.5px] leading-[1.6] text-neutral-300">{p.line}</p>
                <p className="mt-auto flex gap-5 pt-3 text-[13.5px]">
                  <span className="font-medium text-accent-soft transition-colors group-hover:text-accent-300">
                    {p.href.startsWith('http') ? 'Live site ↗' : 'Read case study →'}
                  </span>
                  {p.extra ? (
                    <span className="relative z-10">
                      <Go href={p.extra.href}>{p.extra.label} ↗</Go>
                    </span>
                  ) : null}
                </p>
              </div>
            </li>
          ))}
        </ul>

        {rest.length ? (
          <ul className="m-0 flex list-none flex-col border-t border-white/10 p-0">
            {rest.map((p) => (
              <li
                key={p.title}
                className="group relative flex flex-col gap-1.5 border-b border-white/10 py-5 transition-colors hover:bg-white/[0.02] sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 sm:px-3"
              >
                <div className="flex flex-col gap-1">
                  <span className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                    <h3 className="text-[17px] font-semibold text-ink">
                      <Link
                        href={p.href}
                        className="text-ink after:absolute after:inset-0 hover:text-accent-300"
                      >
                        {p.title}
                      </Link>
                    </h3>
                    <span className="font-mono-ui text-[10.5px] tracking-[0.1em] text-neutral-500 uppercase">
                      {p.tag}
                    </span>
                  </span>
                  <span className="max-w-[64ch] text-[14px] leading-[1.55] text-neutral-400">
                    {p.line}
                  </span>
                </div>
                <span className="flex shrink-0 gap-4 pt-1 text-[13.5px] sm:pt-0">
                  <span className="font-medium text-accent-soft group-hover:text-accent-300">
                    {p.href.startsWith('http') ? 'Live site ↗' : 'Case study →'}
                  </span>
                  {p.extra ? (
                    <span className="relative z-10">
                      <Go href={p.extra.href}>{p.extra.label} ↗</Go>
                    </span>
                  ) : null}
                </span>
              </li>
            ))}
          </ul>
        ) : null}
      </Container>
    </section>
  );
}

export function MoreWork() {
  return (
    <section
      id="more"
      aria-labelledby="more-h"
      className="section-anchor section-rule relative overflow-x-clip"
    >
      <Container className="relative z-10 grid gap-10 py-16 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:gap-14 md:py-24">
        <div className="flex flex-col gap-4">
          <p className="font-mono-ui text-[11px] tracking-[0.16em] text-accent-400/90 uppercase">
            Archive &amp; client work
          </p>
          <h2 id="more-h" className={sectionHeading}>
            More work
          </h2>
          <ul className="m-0 flex list-none flex-col p-0">
            {moreWork.map((row) => (
              <li
                key={row.title}
                className="flex flex-col gap-1.5 border-t border-white/10 py-5 first:border-t-0"
              >
                <span className="text-[16px] font-semibold text-ink">{row.title}</span>
                <span className="text-[14px] leading-[1.6] text-neutral-400">{row.line}</span>
                {row.thumbs ? (
                  <span className="grid max-w-[440px] grid-cols-2 gap-3 pt-2">
                    {row.thumbs.map((t) => {
                      const img = (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={t.src}
                          alt={t.alt}
                          loading="lazy"
                          width={1280}
                          height={720}
                          className="block aspect-[16/9] w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                        />
                      );
                      const cls =
                        'block overflow-hidden rounded-[10px] border border-white/12 bg-[#061220]';
                      return t.href ? (
                        <a key={t.src} href={t.href} target="_blank" rel="noopener" className={cls}>
                          {img}
                        </a>
                      ) : (
                        <span key={t.src} className={cls}>
                          {img}
                        </span>
                      );
                    })}
                  </span>
                ) : null}
                {row.links.length ? (
                  <span className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-[13.5px]">
                    {row.links.map((l) => (
                      <Go key={l.label} href={l.href}>
                        {l.label}
                      </Go>
                    ))}
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </div>

        <div
          id="github"
          className="sea-glass section-anchor flex flex-col gap-4 self-start rounded-[20px] p-6"
        >
          <h3 className="text-[17px] font-semibold text-ink">On GitHub</h3>
          <a
            href={links.github}
            target="_blank"
            rel="noopener"
            className="block overflow-hidden rounded-[12px] border border-white/12"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={github.shot.src}
              alt={github.shot.alt}
              loading="lazy"
              width={1280}
              height={720}
              className="block aspect-[16/9] w-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
            />
          </a>
          <p className="text-[14px] leading-[1.6] text-neutral-300">{github.stats}</p>
          <ul className="m-0 flex list-none flex-col p-0">
            {github.repos.map((r) => (
              <li key={r.label} className="flex flex-col border-t border-white/10 py-3">
                <Go href={r.href}>{r.label} ↗</Go>
                <span className="text-[13.5px] text-neutral-400">{r.line}</span>
              </li>
            ))}
          </ul>
          <p className="text-[13px] leading-[1.55] text-neutral-400">{github.privateNote}</p>
          <p className="flex flex-wrap gap-x-5 gap-y-1 text-[14px]">
            <Go href={links.github}>Profile ↗</Go>
            <Go href="/wrapped/">My 2026 in code →</Go>
          </p>
        </div>
      </Container>
    </section>
  );
}

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-h"
      className="section-anchor section-rule relative overflow-x-clip"
    >
      {/* Megan's warm golden anemone & clownfish painting emerging softly on the right */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/img/art/art-anemone.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={600}
        height={375}
        className="art-dissolve-left parallax-art-mid pointer-events-none absolute -right-10 -bottom-6 hidden w-[440px] -scale-x-100 opacity-65 mix-blend-lighten select-none lg:block xl:w-[540px]"
      />

      <Container className="relative z-10 grid gap-10 py-16 md:grid-cols-[200px_minmax(0,1fr)] md:gap-14 md:py-24">
        <div className="w-[144px] md:w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/meg-headshot.webp"
            alt="Megan Small"
            width={680}
            height={850}
            loading="lazy"
            className="block aspect-4/5 w-full rounded-[18px] object-cover object-[center_30%] ring-1 ring-white/15 shadow-[0_28px_60px_-20px_rgba(0,0,0,0.85)]"
          />
        </div>

        <div className="flex max-w-[66ch] flex-col gap-5">
          <div className="flex flex-col gap-2">
            <p className="font-mono-ui text-[11px] tracking-[0.16em] text-accent-400/90 uppercase">
              Background
            </p>
            <h2 id="about-h" className={sectionHeading}>
              About
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {aboutShort.paragraphs.map((p) => (
              <p key={p} className="text-[15.5px] leading-[1.7] text-neutral-300 text-pretty">
                {p}
              </p>
            ))}
          </div>

          {/* Experience timeline — moved gracefully out of the Hero so the opening film breathes */}
          <div className="mt-4 flex flex-col gap-3 border-t border-white/12 pt-6">
            <p
              id="about-experience"
              className="font-mono-ui text-[11px] tracking-[0.16em] text-accent-400/90 uppercase"
            >
              Experience
            </p>
            <ol aria-labelledby="about-experience" className="m-0 flex list-none flex-col p-0">
              {intro.experience.map((e) => (
                <li
                  key={e.what}
                  className="grid grid-cols-[84px_minmax(0,1fr)] gap-x-4 border-t border-white/10 py-3 first:border-t-0 first:pt-0 sm:grid-cols-[104px_minmax(0,1fr)]"
                >
                  <span className="pt-0.5 font-mono-ui text-[12px] text-neutral-500">{e.when}</span>
                  <span className="flex flex-col gap-0.5">
                    <span className="text-[14.5px] font-semibold text-ink">{e.what}</span>
                    <span className="text-[13.5px] text-neutral-400">{e.where}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-h" className="section-anchor section-rule">
      <Container className="pt-10 pb-12 md:pt-14 md:pb-16">
        <div className="sea-glass flex flex-wrap items-center justify-between gap-4 rounded-[18px] px-5 py-4">
          <p id="contact-h" className="text-[15.5px] font-semibold text-ink">
            Hiring for a systems role? Let&apos;s talk.
          </p>
          <p className="flex flex-wrap gap-x-5 gap-y-1 text-[14px]">
            <a href={profile.resumePath} download={profile.resumeFilename} className={linkCls}>
              Résumé (PDF) ↓
            </a>
            <a href={`mailto:${profile.email}`} className={linkCls}>
              {profile.email}
            </a>
            <Go href={links.linkedin}>LinkedIn ↗</Go>
          </p>
        </div>
      </Container>
    </section>
  );
}
