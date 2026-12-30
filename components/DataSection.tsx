'use client';

import { useState } from 'react';
import { Container, Eyebrow, SmartLink, isReachable, sectionHeading } from './ui';
import {
  dataSection,
  kpis,
  charts,
  barWidth,
  daxMeasure,
  type ChartId,
} from '@/content/data';
import { bloomClip } from '@/content/ambient';
import { useFootagePlayback } from '@/lib/useFootagePlayback';
import { FootageToggle } from './FootageToggle';

type SectionLink = { href: string; label: string };
const sectionLinks: readonly SectionLink[] = [];

export function DataSection() {
  const [active, setActive] = useState<ChartId>('segment');
  const chart = charts.find((c) => c.id === active) ?? charts[0]!;
  const { playing, videoRef, bandRef, toggle } = useFootagePlayback<HTMLElement>(bloomClip.src);

  const visibleLinks = sectionLinks.filter((l) => isReachable(l.href));
  const hasValues = chart.rows.some((r) => r.display !== '');

  return (
    <section
      id="data"
      ref={bandRef}
      aria-labelledby="data-h"
      className="section-anchor relative overflow-hidden bg-[#030a12]"
    >
      {/* Megan's 11-second sculptural bioluminescent Bloom wave glowing on the right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 hidden h-[440px] w-[58%] overflow-hidden lg:block"
      >
        <video
          ref={videoRef}
          className="block size-full object-cover object-center opacity-75"
          src={bloomClip.src}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #030a12 0%, rgba(3,10,18,0.68) 28%, rgba(3,10,18,0.08) 72%, #030a12 100%), linear-gradient(180deg, #030a12 0%, rgba(3,10,18,0) 20%, rgba(3,10,18,0) 68%, #030a12 100%)',
          }}
        />
      </div>

      <Container className="relative z-10 flex flex-col gap-10 py-16 md:gap-12 md:py-24">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex max-w-[640px] flex-col gap-3">
            <Eyebrow>{dataSection.eyebrow}</Eyebrow>
            <h2 id="data-h" className={sectionHeading}>
              {dataSection.heading}
            </h2>
            <p className="text-[15.5px] leading-[1.68] text-neutral-300 text-pretty">
              {dataSection.intro}
            </p>
            {visibleLinks.length > 0 ? (
              <div className="flex flex-wrap gap-x-5 gap-y-1.5 pt-0.5 text-[14px] font-semibold">
                {visibleLinks.map((link) => (
                  <SmartLink
                    key={link.label}
                    href={link.href}
                    className="border-b-2 border-accent pb-0.5 text-accent-soft hover:text-accent-300"
                  >
                    {link.label}
                  </SmartLink>
                ))}
              </div>
            ) : null}
          </div>

          <FootageToggle
            playing={playing}
            onToggle={toggle}
            pauseLabel={bloomClip.pauseLabel}
            playLabel={bloomClip.playLabel}
            className="relative hidden lg:grid"
          />
        </div>

        {/* Open architectural hairline KPI strip */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-5 border-y border-white/12 py-6 sm:grid-cols-4">
          {kpis.map((kpi) => (
            <div key={kpi.label} className="flex flex-col gap-1">
              <span className="text-[26px] font-semibold tracking-[-0.03em] text-ink md:text-[32px]">
                {kpi.value}
              </span>
              <span className="text-[13px] leading-[1.4] text-neutral-400">{kpi.label}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-8 md:gap-12">
          <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-5">
            <div
              role="group"
              aria-label="Choose a chart"
              className="flex gap-6 border-b border-white/12"
            >
              {charts.map((c) => {
                const on = c.id === active;
                return (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setActive(c.id)}
                    className={`-mb-px cursor-pointer border-0 border-b-2 bg-transparent pb-3 font-[inherit] text-[14px] font-semibold transition-colors ${
                      on
                        ? 'border-accent text-accent-300'
                        : 'border-transparent text-neutral-400 hover:text-ink'
                    }`}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>

            <p
              aria-live="polite"
              className="min-h-10 text-[14.5px] leading-[1.6] text-neutral-300"
            >
              {chart.note}
            </p>

            <div className="flex flex-col gap-3.5">
              {chart.rows.map((row) => (
                <div
                  key={row.key}
                  className={`grid items-center gap-x-3 sm:gap-x-4 ${
                    hasValues
                      ? 'grid-cols-[104px_minmax(0,1fr)_54px] sm:grid-cols-[152px_minmax(0,1fr)_68px]'
                      : 'grid-cols-[104px_minmax(0,1fr)] sm:grid-cols-[152px_minmax(0,1fr)]'
                  }`}
                >
                  <span className="text-[13.5px] leading-[1.3] text-neutral-200 sm:text-[14px]">
                    {row.key}
                  </span>
                  <span className="h-[18px] overflow-hidden rounded-[4px] bg-white/[0.06] sm:h-[20px]">
                    <span
                      className="block h-full rounded-[3px] bg-gradient-to-r from-[#0d9488] via-[#38d6d0] to-[#7dd3fc] transition-[width] duration-400 ease-out"
                      style={{ width: barWidth(chart, row) }}
                    />
                  </span>
                  {hasValues ? (
                    <span className="text-right font-mono-ui text-[12.5px] text-accent-300 sm:text-[13px]">
                      {row.display}
                    </span>
                  ) : null}
                </div>
              ))}
            </div>

            <p className="font-mono-ui text-[11.5px] leading-[1.45] text-neutral-500">
              {chart.source}
            </p>
          </div>

          <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-3">
            <p className="text-[14px] font-semibold text-ink">{daxMeasure.title}</p>
            <div className="ocean-card overflow-hidden rounded-[18px]">
              <pre className="m-0 max-h-[180px] overflow-auto bg-transparent p-5 font-mono-ui text-[12px] leading-[1.7] whitespace-pre text-[#dff4f6] md:max-h-none md:p-6 md:text-[12.5px]">
                {daxMeasure.code}
              </pre>
            </div>
            <p className="text-[13px] leading-[1.55] text-neutral-400">
              {dataSection.privacyNote}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
