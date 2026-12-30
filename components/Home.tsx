import Link from "next/link";
import { Container, sectionHeading } from './ui';
import { HeaderFootage } from './HeaderFootage';
import { profile, links } from "@/content/site";
import { intro, projects, moreWork, github, aboutShort } from "@/content/home";

// Section heading size lives in ui.tsx as `sectionHeading`. See the note there.
const linkCls = "font-medium text-accent-soft hover:text-accent-700";

function Go({ href, children }: { href: string; children: React.ReactNode }) {
  return href.startsWith("/") ? (
    <Link href={href} className={linkCls}>
      {children}
    </Link>
  ) : (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener" className={linkCls}>
      {children}
    </a>
  );
}

export function Intro() {
  return (
    <HeaderFootage>
      <Container className="grid gap-7 py-[clamp(28px,4vw,50px)] pb-14 sm:pb-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.92fr)] lg:items-center lg:gap-10">
        <div className="flex flex-col gap-3">
          <p className="font-mono-ui text-[11px] tracking-[0.14em] text-[#9be7ef]/90">
            {intro.eyebrow}
          </p>
          <h1 className="text-[clamp(34px,3.8vw,46px)] leading-[1.06] font-semibold tracking-[-0.028em] text-[#faf9f6]">
            {intro.name}
          </h1>
          <p className="text-[16.5px] font-medium text-[#d5d0ff]">{intro.role}</p>
          <p className="max-w-[50ch] text-[15.5px] leading-[1.6] text-white/85 text-pretty">
            {intro.line}
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <a
              href={profile.resumePath}
              download={profile.resumeFilename}
              className="rounded-[9px] bg-[#faf9f6] px-4 py-2.5 text-[14px] font-semibold text-[#151821] transition hover:bg-white hover:text-[#151821]"
            >
              Résumé (PDF) ↓
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="rounded-[9px] border border-white/25 bg-white/8 px-4 py-2.5 text-[14px] font-semibold text-white backdrop-blur-xs transition hover:border-white/55 hover:bg-white/15 hover:text-white"
            >
              Email me
            </a>
            <a
              href={links.github}
              target="_blank"
              rel="noopener"
              className="rounded-[9px] border border-white/25 bg-white/8 px-4 py-2.5 text-[14px] font-semibold text-white backdrop-blur-xs transition hover:border-white/55 hover:bg-white/15 hover:text-white"
            >
              GitHub ↗
            </a>
            <a
              href="#work"
              className="px-1.5 py-2 text-[14px] font-medium text-[#9be7ef] transition hover:text-white"
            >
              See work ↓
            </a>
          </div>

          {/* Crisp hairline proof ledger resting directly over the dark ocean scrim */}
          <dl className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-white/15 pt-4 sm:grid-cols-4">
            {intro.highlights.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-0.5">
                <dt className="order-2 font-mono-ui text-[10.5px] tracking-[0.06em] text-white/65 uppercase">
                  {stat.label}
                </dt>
                <dd className="order-1 m-0 text-[18px] font-semibold tracking-[-0.02em] text-white">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Frosted deep-ocean glass panel keeping Experience razor-sharp over the moving reef */}
        <div className="rounded-[16px] border border-white/14 bg-[#0b1118]/62 p-4 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.65)] backdrop-blur-md sm:p-5">
          <div className="flex flex-col gap-2.5">
            <p
              id="intro-experience"
              className="font-mono-ui text-[11px] tracking-[0.14em] text-[#9be7ef]/85"
            >
              EXPERIENCE
            </p>
            <ol aria-labelledby="intro-experience" className="m-0 flex list-none flex-col p-0">
              {intro.experience.map((e) => (
                <li
                  key={e.what}
                  className="grid grid-cols-[76px_minmax(0,1fr)] gap-x-2.5 border-t border-white/12 py-2 first:border-t-0 first:pt-0 last:pb-0 sm:grid-cols-[88px_minmax(0,1fr)] sm:gap-x-3 sm:py-2.5"
                >
                  <span className="pt-0.5 font-mono-ui text-[11.5px] text-white/60">{e.when}</span>
                  <span className="flex flex-col">
                    <span className="text-[13.5px] font-semibold leading-[1.32] text-[#faf9f6] sm:text-[14px]">
                      {e.what}
                    </span>
                    <span className="text-[12.5px] text-white/68">{e.where}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </HeaderFootage>
  );
}

/**
 * The first four projects carry a screenshot; the rest are text rows.
 *
 * Six image cards stacked on a phone put 2,350px between the hero and
 * anything else — the screenshots are the proof, but only for the work
 * worth leading with. The rest keep their case-study pages and read as
 * a list, which is also what gives the section a top four at all.
 */
const FEATURED_COUNT = 4;

export function Projects() {
  const featured = projects.slice(0, FEATURED_COUNT);
  const rest = projects.slice(FEATURED_COUNT);
  return (
    <section id="work" aria-labelledby="work-h" className="section-anchor section-rule relative overflow-hidden">
      {/* Megan's pre-feathered reef-glow octopus emerging softly from the upper-right margin */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/img/art/art-reefglow.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={540}
        height={420}
        className="art-feather-right pointer-events-none absolute -top-8 -right-8 hidden w-[360px] opacity-[0.34] select-none md:block lg:w-[440px]"
      />
      <Container className="relative z-10 flex flex-col gap-5 py-9 md:gap-6 md:py-12">
        <div className="flex flex-col gap-1.5">
          <h2 id="work-h" className={sectionHeading}>Projects</h2>
          <p className="max-w-[46ch] text-[14px] text-neutral-400">Live products and short case studies.</p>
        </div>
        <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2">
          {featured.map((p) => (
            <li key={p.title} className="group relative flex flex-col overflow-hidden rounded-card border border-rule-inner bg-card transition-transform duration-150 hover:-translate-y-0.5">
              {/*
                The height is bounded, not an aspect ratio. With aspect-[16/9]
                the image grew with its column, so a two-up card on a desktop
                carried a 307px screenshot — the tallest block on the page, and
                all it bought was a second row of the same lead cards. A fixed
                height crops wider as the column widens instead, which is what
                you want from a screenshot. Raise it only at lg: the two-column
                grid starts at sm but the column is still ~350px at 768, where
                210px would be a crop TALLER than 16:9.
              */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.img}
                alt={p.alt}
                loading="lazy"
                className="block h-[170px] w-full border-b border-rule-inner object-cover lg:h-[210px]"
                style={{ objectPosition: p.position ?? "center" }}
              />
              <div className="flex flex-1 flex-col gap-1 p-3.5">
                <span className="font-mono-ui text-[11px] tracking-[0.08em] text-neutral-500 uppercase">{p.tag}</span>
                <h3 className="text-[16.5px] font-semibold">
                  <Link href={p.href} className="text-ink after:absolute after:inset-0 hover:text-accent-700">
                    {p.title}
                  </Link>
                </h3>
                <p className="text-[14.5px] leading-[1.5] text-neutral-300">{p.line}</p>
                {/*
                  The card title carries `after:inset-0`, a stretched link that
                  makes the whole card clickable. Anything given its own stacking
                  context sits ABOVE that overlay and stops being part of the card
                  link -- so `relative z-10` belongs on the secondary link alone,
                  never on this row. With it on the row, "Case study →" became the
                  one dead spot on the card: the element that looks most like the
                  link was the only place a click did nothing. Measured dead at
                  390, 768 and 1440 before this.
                */}
                <p className="mt-auto flex gap-4 pt-0.5 text-[14px]">
                  <span className="text-accent-soft">{p.href.startsWith('http') ? 'Live site ↗' : 'Case study →'}</span>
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
          <ul className="m-0 flex list-none flex-col p-0">
            {rest.map((p) => (
              <li key={p.title} className="group relative flex flex-col gap-1 border-t border-rule-inner py-3.5">
                <span className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                  <h3 className="text-[16.5px] font-semibold">
                    <Link href={p.href} className="text-ink after:absolute after:inset-0 hover:text-accent-700">
                      {p.title}
                    </Link>
                  </h3>
                  <span className="font-mono-ui text-[11px] tracking-[0.08em] text-neutral-500 uppercase">{p.tag}</span>
                </span>
                <span className="text-[14px] leading-[1.5] text-neutral-400">{p.line}</span>
                {/* Same stretched-link rule as the cards above. */}
                <span className="flex gap-4 pt-0.5 text-[14px]">
                  <span className="text-accent-soft">{p.href.startsWith('http') ? 'Live site ↗' : 'Case study →'}</span>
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
    <section id="more" aria-labelledby="more-h" className="section-anchor section-rule">
      <Container className="grid gap-7 py-9 md:gap-10 md:py-12 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-3">
          <h2 id="more-h" className={sectionHeading}>More work</h2>
          <ul className="m-0 flex list-none flex-col p-0">
            {moreWork.map((row) => (
              <li key={row.title} className="flex flex-col gap-1 border-t border-rule-inner py-3.5 first:border-t-0">
                <span className="text-[15.5px] font-semibold">{row.title}</span>
                <span className="text-[14px] leading-[1.5] text-neutral-400">{row.line}</span>
                {row.thumbs ? (
                  <span className="grid max-w-[420px] grid-cols-2 gap-2.5 pt-1.5">
                    {row.thumbs.map((t) => {
                      const img = (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={t.src} alt={t.alt} loading="lazy" width={1280} height={720} className="block aspect-[16/9] w-full object-cover object-top" />
                      );
                      const cls = 'block overflow-hidden rounded-[8px] border border-rule-inner';
                      /*
                        No href means no <a>. Client thumbs deliberately carry
                        no link, and an anchor without href is not focusable
                        and not a link -- it would read to a keyboard or
                        screen-reader user as something to activate that does
                        nothing.
                      */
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
                  <span className="flex flex-wrap gap-x-4 gap-y-1 text-[14px]">
                    {row.links.map((l) => (
                      <Go key={l.label} href={l.href}>{l.label}</Go>
                    ))}
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </div>

        <div id="github" className="section-anchor flex flex-col gap-3 self-start rounded-card border border-rule-inner bg-card p-5">
          {/* An h3: this is a card inside #more, not a section of its own. */}
          <h3 className="text-[16.5px] font-semibold">On GitHub</h3>
          {/*
            A real capture of the live profile, not a mock. It links out,
            unlike the client thumbs above, because this one is Megan's own.
          */}
          <a
            href={links.github}
            target="_blank"
            rel="noopener"
            className="block overflow-hidden rounded-[8px] border border-rule-inner"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={github.shot.src}
              alt={github.shot.alt}
              loading="lazy"
              width={1280}
              height={720}
              className="block aspect-[16/9] w-full object-cover object-top"
            />
          </a>
          <p className="text-[14px] leading-[1.5] text-neutral-300">{github.stats}</p>
          <ul className="m-0 flex list-none flex-col p-0">
            {github.repos.map((r) => (
              <li key={r.label} className="flex flex-col border-t border-rule-inner py-2.5">
                <Go href={r.href}>{r.label} ↗</Go>
                <span className="text-[13.5px] text-neutral-400">{r.line}</span>
              </li>
            ))}
          </ul>
          <p className="text-[13px] leading-[1.5] text-neutral-400">{github.privateNote}</p>
          <p className="flex flex-wrap gap-x-4 gap-y-1 text-[14px]">
            <Go href={links.github}>Profile ↗</Go>
            <Go href="/wrapped/">My 2026 in code →</Go>
          </p>
        </div>
      </Container>
    </section>
  );
}

/**
 * About and the contact card are two sections, not one.
 *
 * They used to be a single block at the foot of the page, which put "who is
 * this person" at 4,580px on a phone — past the work, past the data, past the
 * long tail. About now sits directly after Projects, so a reader meets the
 * person once the four cards have made the case and before the stats band
 * asks them to read numbers. Data & analytics and More work follow.
 *
 * The contact card did NOT travel with it. It is the page's one call to
 * action, and a call to action in the middle leaves the page ending on a list
 * of repositories with nothing to do next.
 */
export function About() {
  return (
    <section id="about" aria-labelledby="about-h" className="section-anchor section-rule relative overflow-hidden">
      {/* Megan's warm golden anemone + clownfish artwork blended gently into the lower-right margin */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/img/art/art-anemone.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={480}
        height={300}
        className="art-feather-corner pointer-events-none absolute -right-14 -bottom-6 hidden w-[260px] opacity-[0.36] select-none xl:block xl:w-[320px]"
      />
      <Container className="relative z-10 grid gap-6 py-9 md:grid-cols-[180px_minmax(0,72ch)] md:gap-10 md:py-12">
        <div className="relative w-[120px] md:w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/meg-headshot.webp"
            alt="Megan Small"
            width={680}
            height={850}
            loading="lazy"
            className="block aspect-4/5 w-full rounded-[14px] object-cover object-[center_30%] shadow-[0_12px_28px_-16px_rgba(29,31,38,0.28)]"
          />
          {/* Subtle coastal sea-turtle companion tucked at the portrait corner */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/sea/turtle.webp"
            alt=""
            aria-hidden="true"
            loading="lazy"
            width={88}
            height={58}
            className="ocean-drift-slow pointer-events-none absolute -right-5 -bottom-4 hidden w-[72px] opacity-85 drop-shadow-xs select-none md:block"
          />
        </div>
        <div className="flex flex-col gap-3">
          <h2 id="about-h" className={sectionHeading}>About</h2>
          {aboutShort.paragraphs.map((p) => (
            <p key={p} className="text-[15px] leading-[1.6] text-neutral-300 text-pretty">{p}</p>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-h" className="section-anchor section-rule">
      <Container className="pt-9 pb-10 md:pt-12 md:pb-14">
        {/*
          gap-4 is load-bearing: at 768 the three links sit on one row beside
          the heading with very little room to spare, and widening this to
          gap-x-5 wrapped them onto a second row — a card 29px TALLER than the
          one this padding change was shrinking. Only the padding moves, and
          only on a phone.
        */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-card border border-rule-inner bg-card px-4 py-3.5 md:px-5 md:py-4">
          <p id="contact-h" className="text-[15.5px] font-semibold">Hiring for a systems role? Let&apos;s talk.</p>
          <p className="flex flex-wrap gap-x-5 gap-y-1 text-[14px]">
            <a href={profile.resumePath} download={profile.resumeFilename} className={linkCls}>Résumé (PDF) ↓</a>
            <a href={`mailto:${profile.email}`} className={linkCls}>{profile.email}</a>
            <Go href={links.linkedin}>LinkedIn ↗</Go>
          </p>
        </div>
      </Container>
    </section>
  );
}
