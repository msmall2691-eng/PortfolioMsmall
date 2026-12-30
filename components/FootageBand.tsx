'use client';

import { bandClip } from '@/content/ambient';
import { useFootagePlayback } from '@/lib/useFootagePlayback';
import { FootageToggle } from './FootageToggle';

/**
 * Full-bleed cinematic interlude featuring Megan's descending mooring-rope 4K
 * film — pure, unobstructed video dissolving softly into the dark water above
 * and below, anchored by a single quiet editorial line.
 */
export function FootageBand() {
  const { playing, videoRef, bandRef, toggle } = useFootagePlayback();

  return (
    <section aria-label="Ambient footage" className="relative w-full overflow-hidden">
      <div
        ref={bandRef}
        className="relative flex h-[clamp(250px,30vw,390px)] w-full items-center justify-center overflow-hidden bg-transparent"
      >
        {/* Top & bottom alpha dissolve so the descending film melts directly into the live ocean canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            maskImage:
              'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.6) 14%, #000 28%, #000 72%, rgba(0,0,0,0.6) 86%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.6) 14%, #000 28%, #000 72%, rgba(0,0,0,0.6) 86%, transparent 100%)',
          }}
        >
          <video
            ref={videoRef}
            className="absolute inset-0 block size-full object-cover opacity-90"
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
          <div className="absolute inset-0 bg-[#040c16]/22" />
        </div>

        {/* Single serene editorial pause line floating in open water */}
        <p className="relative z-10 max-w-[34ch] px-6 text-center text-[clamp(18px,2.2vw,24px)] leading-[1.4] font-medium tracking-[-0.02em] text-ink/90 text-balance drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]">
          Eight years scaling a real operation — modeled in data, built in code.
        </p>

        {/* Quiet Pause/Play control aligned to the 1160px grid */}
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
