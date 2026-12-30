'use client';

import { useState, type ReactNode } from 'react';
import { bandClip, headerClip } from '@/content/ambient';
import { useFootagePlayback } from '@/lib/useFootagePlayback';
import { FootageToggle } from './FootageToggle';

type HeroScene = 'reef' | 'dive';

/**
 * Compact full-bleed atmospheric hero backdrop.
 *
 * Keeps Megan's custom reef octopus/turtle video loop IN the hero background
 * (with an optional Reef / Dive mood toggle using both matched 4K loops) while
 * laying her name, summary, CTAs, proof metrics, and frosted Experience panel
 * directly over it. That cuts above-the-fold scroll in half so Projects peeks
 * onto the very first screen, while giving her underwater brand atmosphere a
 * tailored, editorial presence.
 *
 * Playback rules live in useFootagePlayback: reduced motion and Save-Data never
 * fetch the video (showing the poster instead), playback pauses off-screen, and
 * the WCAG 2.2.2 pause control stays visible and keyboard-reachable.
 */
export function HeaderFootage({ children }: { children?: ReactNode }) {
  const [scene, setScene] = useState<HeroScene>('reef');
  const clip = scene === 'reef' ? headerClip : bandClip;
  const { playing, videoRef, bandRef, toggle } = useFootagePlayback<HTMLElement>(clip.src);

  return (
    <section
      aria-label="Introduction and hero"
      ref={bandRef}
      className="relative w-full overflow-hidden border-b border-[#1f2937]/60 bg-deep text-[#faf9f6]"
    >
      {/* Full-bleed ambient ocean video in the hero background */}
      <video
        ref={videoRef}
        className="pointer-events-none absolute inset-0 block size-full object-cover opacity-[0.62] transition-opacity duration-500"
        style={{ objectPosition: scene === 'reef' ? 'center 38%' : bandClip.objectPosition }}
        src={clip.src}
        poster={clip.poster}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
      />

      {/* Directional ocean scrim: keeps left typography at AAA contrast while letting
          the glowing octopus, sea turtle, and fish shimmer softly across the right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(102deg, rgba(11,17,24,0.92) 0%, rgba(11,17,24,0.74) 45%, rgba(11,17,24,0.42) 78%, rgba(11,17,24,0.62) 100%), linear-gradient(180deg, rgba(11,17,24,0.68) 0%, rgba(11,17,24,0.08) 18%, rgba(11,17,24,0.12) 74%, rgba(11,17,24,0.94) 100%)',
        }}
      />

      {/* Subtle bioluminescent jellyfish accent drifting in upper-right deep water */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/img/sea/glowjelly.webp"
        alt=""
        aria-hidden="true"
        loading="eager"
        width={140}
        height={140}
        className="ocean-drift pointer-events-none absolute -top-2 right-[6%] hidden w-[96px] opacity-35 mix-blend-screen select-none lg:block"
      />

      {/* Hero foreground content */}
      <div className="relative z-10">{children}</div>

      {/* Quiet bottom-right ambient scene switcher + WCAG 2.2.2 Pause/Play control */}
      <div className="absolute right-3.5 bottom-3 z-20 flex items-center gap-1.5 sm:right-5">
        <div
          role="group"
          aria-label="Hero background loop"
          className="hidden items-center rounded-full border border-white/18 bg-black/45 p-0.5 font-mono-ui text-[10.5px] tracking-[0.06em] backdrop-blur-sm sm:inline-flex"
        >
          <button
            type="button"
            onClick={() => setScene('reef')}
            aria-pressed={scene === 'reef'}
            className={`cursor-pointer rounded-full px-2.5 py-1 transition ${
              scene === 'reef' ? 'bg-white/20 text-white' : 'text-white/65 hover:text-white'
            }`}
          >
            Reef
          </button>
          <button
            type="button"
            onClick={() => setScene('dive')}
            aria-pressed={scene === 'dive'}
            className={`cursor-pointer rounded-full px-2.5 py-1 transition ${
              scene === 'dive' ? 'bg-white/20 text-white' : 'text-white/65 hover:text-white'
            }`}
          >
            Dive
          </button>
        </div>

        <FootageToggle
          playing={playing}
          onToggle={toggle}
          pauseLabel={clip.pauseLabel}
          playLabel={clip.playLabel}
          className="relative"
        />
      </div>
    </section>
  );
}
