'use client';

import { useState, type ReactNode } from 'react';
import { bandClip, headerClip } from '@/content/ambient';
import { useFootagePlayback } from '@/lib/useFootagePlayback';
import { FootageToggle } from './FootageToggle';

type HeroScene = 'reef' | 'dive';

/**
 * Full-bleed, single-video cinematic opening frame.
 *
 * Decodes only ONE <video> element at a time (never two stacked streams) and
 * skips mask-image on video so scrolling and playback stay silky smooth. Top
 * and bottom transitions dissolve into solid #040c16 with a single static CSS
 * gradient overlay, leaving the reef octopus, sea turtle, and sunlit water
 * unobstructed across the right half of the screen.
 */
export function HeaderFootage({ children }: { children?: ReactNode }) {
  const [scene, setScene] = useState<HeroScene>('reef');
  const clip = scene === 'reef' ? headerClip : bandClip;
  const { playing, videoRef, bandRef, toggle } = useFootagePlayback<HTMLElement>(clip.src);

  return (
    <section
      aria-label="Introduction and hero"
      ref={bandRef}
      className="relative flex min-h-[clamp(500px,70svh,620px)] w-full flex-col justify-end overflow-hidden bg-[#040c16] text-ink"
    >
      {/* Single active background video — zero mask-image, zero blur */}
      <video
        ref={videoRef}
        className="pointer-events-none absolute inset-0 block size-full object-cover opacity-90"
        style={{ objectPosition: scene === 'reef' ? 'center 34%' : bandClip.objectPosition }}
        src={clip.src}
        poster={clip.poster}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
      />

      {/* Single static gradient veil: protects left copy, keeps right reef bright,
          and melts seamlessly into #040c16 below with zero horizontal seam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(96deg, rgba(4,12,22,0.86) 0%, rgba(4,12,22,0.58) 40%, rgba(4,12,22,0.12) 72%, rgba(4,12,22,0.24) 100%), linear-gradient(180deg, rgba(4,12,22,0.62) 0%, rgba(4,12,22,0.06) 24%, rgba(4,12,22,0) 66%, #040c16 100%)',
        }}
      />

      {/* Foreground editorial intro */}
      <div className="relative z-10 pt-24 sm:pt-28">{children}</div>

      {/* Quiet scene switcher + WCAG 2.2.2 Pause/Play control aligned to 1160px grid */}
      <div className="pointer-events-none absolute inset-x-0 bottom-5 z-20">
        <div className="mx-auto flex w-full max-w-[1160px] items-center justify-end gap-2 px-6">
          <div
            role="group"
            aria-label="Hero film scene"
            className="pointer-events-auto inline-flex items-center rounded-full border border-white/18 bg-[#040c16]/82 p-0.5 font-mono-ui text-[10.5px] tracking-[0.06em]"
          >
            <button
              type="button"
              onClick={() => setScene('reef')}
              aria-pressed={scene === 'reef'}
              className={`cursor-pointer rounded-full px-2.5 py-1 transition-colors ${
                scene === 'reef' ? 'bg-white/20 text-white' : 'text-white/65 hover:text-white'
              }`}
            >
              Reef
            </button>
            <button
              type="button"
              onClick={() => setScene('dive')}
              aria-pressed={scene === 'dive'}
              className={`cursor-pointer rounded-full px-2.5 py-1 transition-colors ${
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
            className="pointer-events-auto relative"
          />
        </div>
      </div>
    </section>
  );
}
