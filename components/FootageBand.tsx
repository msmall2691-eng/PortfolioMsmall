'use client';

import { bandClip } from '@/content/ambient';
import { useFootagePlayback } from '@/lib/useFootagePlayback';
import { FootageToggle } from './FootageToggle';

/**
 * Full-bleed footage lower down the page, used as the transition into the
 * closing section rather than as a feature of its own: dock pilings and
 * mooring ropes dropping away into the water, the camera descending.
 *
 * This was the page header until Megan picked the reef for that slot. The
 * two still come from one 4K master, which is what keeps them looking like
 * one film instead of two stock clips.
 *
 * This slot is much wider than the clip, so object-cover drops about a
 * third of the height. `objectPosition` keeps the top, where the waterline
 * and the knots are — see content/ambient.ts for why that is done in CSS
 * rather than by re-cutting.
 *
 * Playback rules live in useFootagePlayback, shared with HeaderFootage. The
 * pause control is required by WCAG 2.2.2 because this loops — keep it
 * keyboard reachable and always visible.
 *
 * On the light page this is one of only two dark surfaces, and that is the
 * job it now does: a near-black plate (--color-deep) that breaks the page
 * in half. It feathers into the plate, never into the page — see the note
 * in HeaderFootage for why fading dark footage toward off-white fails.
 */
export function FootageBand() {
  const { playing, videoRef, bandRef, toggle } = useFootagePlayback();

  return (
    <section aria-label="Ambient footage" className="relative w-full overflow-hidden">
      <div
        ref={bandRef}
        className="relative h-[clamp(165px,21vw,265px)] w-full overflow-hidden"
        /* Behind the poster while it loads, so the band never flashes the
           page colour — which on a light page would be a bright flash. */
        style={{ backgroundColor: 'var(--color-deep)' }}
      >
        <video
          ref={videoRef}
          className="absolute inset-0 block size-full object-cover"
          style={{ objectPosition: bandClip.objectPosition }}
          src={bandClip.src}
          poster={bandClip.poster}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
        />

        {/* Feathers both edges of the clip into the plate colour. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #0b1118 0%, rgba(11,17,24,0) 16%, rgba(11,17,24,0) 84%, #0b1118 100%)',
          }}
        />

        {/* Megan's custom bioluminescent sea creatures drifting softly through the dive band */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/img/sea/glowjelly.webp"
          alt=""
          aria-hidden="true"
          loading="lazy"
          width={96}
          height={96}
          className="ocean-drift pointer-events-none absolute top-[18%] left-[10%] w-[64px] opacity-65 mix-blend-screen select-none sm:w-[82px]"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/img/sea/jelly.webp"
          alt=""
          aria-hidden="true"
          loading="lazy"
          width={76}
          height={76}
          className="ocean-drift-slow pointer-events-none absolute right-[16%] bottom-[20%] hidden w-[66px] opacity-55 mix-blend-screen select-none sm:block"
        />

        <FootageToggle
          playing={playing}
          onToggle={toggle}
          pauseLabel={bandClip.pauseLabel}
          playLabel={bandClip.playLabel}
        />
      </div>
    </section>
  );
}
