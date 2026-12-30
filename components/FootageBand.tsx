'use client';

import { bandClip } from '@/content/ambient';
import { useFootagePlayback } from '@/lib/useFootagePlayback';
import { FootageToggle } from './FootageToggle';

/**
 * Full-bleed descending mooring-rope interlude between Data and About.
 *
 * Uses static CSS linear-gradients instead of mask-image on <video> so
 * playback and scrolling stay completely lag-free while melting smoothly into
 * #030a12 above and below.
 */
export function FootageBand() {
  const { playing, videoRef, bandRef, toggle } = useFootagePlayback();

  return (
    <section aria-label="Ambient footage" className="relative w-full overflow-hidden bg-[#030a12]">
      <div
        ref={bandRef}
        className="relative flex h-[clamp(240px,28vw,360px)] w-full items-center justify-center overflow-hidden bg-[#030a12]"
      >
        <video
          ref={videoRef}
          className="pointer-events-none absolute inset-0 block size-full object-cover opacity-88"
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

        {/* Static top & bottom dissolve directly into #030a12 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #030a12 0%, rgba(3,10,18,0.16) 24%, rgba(3,10,18,0.16) 76%, #030a12 100%)',
          }}
        />

        <p className="relative z-10 max-w-[34ch] px-6 text-center text-[clamp(18px,2.2vw,24px)] leading-[1.4] font-medium tracking-[-0.02em] text-ink/92 text-balance drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)]">
          Eight years running a real operation — modeled in data, built in code.
        </p>

        <div className="pointer-events-none absolute inset-x-0 bottom-4 z-20">
          <div className="mx-auto flex w-full max-w-[1160px] items-center justify-end px-6">
            <FootageToggle
              playing={playing}
              onToggle={toggle}
              pauseLabel={bandClip.pauseLabel}
              playLabel={bandClip.playLabel}
              className="pointer-events-auto relative"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
