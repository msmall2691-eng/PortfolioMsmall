import { Container, Eyebrow, sectionHeading } from './ui';
import { toolkit, skillGroups, credentials } from '@/content/skills';

export function Toolkit() {
  return (
    <section
      id="skills"
      aria-labelledby="sk-h"
      className="section-anchor relative overflow-hidden bg-[#020810]"
    >
      {/* Subtle top ground blend from #030a12 (About) -> #020810 (Skills) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#030a12] to-transparent"
      />

      {/* Megan's glowing jellyfish constellation dissolved cleanly into upper-right #020810 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 hidden h-[460px] w-[58%] overflow-hidden lg:block"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/img/ocean/biolum-jellies.webp"
          alt=""
          loading="lazy"
          width={1280}
          height={960}
          className="block size-full object-cover object-[56%_44%] opacity-50"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #020810 0%, rgba(2,8,16,0.72) 32%, rgba(2,8,16,0.18) 72%, #020810 100%), linear-gradient(180deg, #020810 0%, rgba(2,8,16,0) 24%, rgba(2,8,16,0) 68%, #020810 100%)',
          }}
        />
      </div>

      <Container className="relative z-10 flex flex-col gap-10 py-16 md:gap-12 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <Eyebrow>Capabilities</Eyebrow>
            <h2 id="sk-h" className={sectionHeading}>
              {toolkit.heading}
            </h2>
          </div>
          <p className="max-w-[50ch] text-[15px] text-neutral-400">{toolkit.intro}</p>
        </div>

        <div className="group/sk flex flex-col gap-6">
          <input id="sk-more" type="checkbox" className="peer sr-only" />
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,330px),1fr))] items-start gap-5">
            {skillGroups.map((group, i) => (
              <div
                key={group.n}
                className={`ocean-card flex-col gap-3 rounded-[18px] p-6 ${
                  i < 3 ? 'flex' : 'hidden group-has-[:checked]/sk:flex lg:flex'
                }`}
              >
                <div className="flex items-baseline gap-3">
                  <span
                    aria-hidden="true"
                    className="font-mono-ui text-[11.5px] font-medium text-accent-400/85"
                  >
                    {group.n}
                  </span>
                  <h3 className="text-[16.5px] font-semibold text-ink">{group.name}</h3>
                </div>
                <p className="-mt-1.5 text-[13px] text-neutral-400">{group.sub}</p>
                <p className="text-[14px] leading-[1.75] text-neutral-300">
                  {group.tools.join('  ·  ')}
                </p>
              </div>
            ))}
          </div>

          <label
            htmlFor="sk-more"
            className="inline-flex min-h-11 cursor-pointer items-center self-center rounded-full border border-white/20 bg-[#081524] px-5 text-[14px] font-medium text-ink transition-colors hover:border-accent/60 hover:text-accent-300 group-has-[:checked]/sk:hidden lg:hidden"
          >
            Show all capabilities ↓
          </label>
        </div>

        {/* Clean 2x3 hairline credential ledger */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-6 border-t border-white/12 pt-8 sm:grid-cols-2 lg:grid-cols-3">
          {credentials.map((cred) => (
            <div key={cred.title} className="flex flex-col gap-1">
              <span className="font-mono-ui text-[10.5px] tracking-[0.12em] text-accent-400/85 uppercase">
                {cred.tag}
              </span>
              <span className="text-[15.5px] font-semibold text-ink">{cred.title}</span>
              <span className="text-[13.5px] text-neutral-400">{cred.detail}</span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
