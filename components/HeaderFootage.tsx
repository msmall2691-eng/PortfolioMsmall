'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { headerClip } from '@/content/ambient';
import { useFootagePlayback } from '@/lib/useFootagePlayback';
import { FootageToggle } from './FootageToggle';

/**
 * Framed reef aperture integrated into the editorial hero (formerly a 560px
 * full-bleed slab above the intro).
 *
 * Sitting the octopus & sea turtle loop inside a warm-paper matted frame keeps
 * the entire hero — name, summary, CTAs, proof metrics, reef footage, and
 * experience ledger — cleanly above the fold with zero scroll penalty, while
 * preserving the dark plate (--color-deep) so the underwater footage retains
 * full richness without washing into grey edges.
 *
 * Playback rules live in useFootagePlayback (prefers-reduced-motion, Save-Data,
 * viewport pause, and persistent user pause). Visitors who want to watch the
 * full 4K-mastered loop larger can open the native <dialog> lightbox.
 */
export function HeaderFootage() {
  const { playing, videoRef, bandRef, toggle } = useFootagePlayback();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);
  const [expanded, setExpanded] = useState(false);

  const openModal = useCallback(() => {
    const dlg = dialogRef.current;
    if (!dlg || dlg.open) return;
    setExpanded(true);
    dlg.showModal();
  }, []);

  const closeModal = useCallback(() => {
    const dlg = dialogRef.current;
    if (dlg?.open) dlg.close();
    setExpanded(false);
  }, []);

  useEffect(() => {
    const v = modalVideoRef.current;
    if (!v) return;
    if (expanded) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reduced) void v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [expanded]);

  return (
    <div className="relative">
      <div className="rounded-[18px] border border-rule-inner bg-card p-1.5 shadow-[0_14px_34px_-22px_rgba(11,17,24,0.34)]">
        <div
          ref={bandRef}
          className="group relative aspect-[21/9] w-full overflow-hidden rounded-[13px] bg-deep sm:aspect-[16/7.4] lg:aspect-[16/7.8]"
        >
          <video
            ref={videoRef}
            className="absolute inset-0 block size-full object-cover object-[center_45%]"
            src={headerClip.src}
            poster={headerClip.poster}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            tabIndex={-1}
          />

          {/* Subtle dark vignette landing all four edges on --color-deep (#0b1118) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(125% 110% at 50% 42%, rgba(11,17,24,0) 48%, rgba(11,17,24,0.58) 100%), linear-gradient(180deg, rgba(11,17,24,0.38) 0%, rgba(11,17,24,0) 24%, rgba(11,17,24,0) 64%, rgba(11,17,24,0.72) 100%)',
            }}
          />

          {/* Quiet specimen caption — bottom-left */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2.5 left-3 z-10 font-mono-ui text-[10.5px] tracking-[0.09em] text-white/75 uppercase"
          >
            Reef loop · ambient
          </span>

          {/* Always-visible, keyboard-reachable controls — bottom-right */}
          <div className="absolute right-2.5 bottom-2.5 z-10 flex items-center gap-1.5">
            <button
              type="button"
              onClick={openModal}
              aria-label="Expand reef footage"
              title="Expand reef footage"
              className="grid size-8 cursor-pointer place-items-center rounded-full border border-white/25 bg-black/50 text-white/90 backdrop-blur-sm transition hover:border-white/60 hover:bg-black/70 hover:text-white focus-visible:ring-2 focus-visible:ring-white/85 focus-visible:outline-none"
            >
              <svg width="11" height="11" viewBox="0 0 12 12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7.5 1.5H10.5V4.5" />
                <path d="M4.5 10.5H1.5V7.5" />
                <path d="M10.5 1.5L6.8 5.2" />
                <path d="M1.5 10.5L5.2 6.8" />
              </svg>
            </button>

            <FootageToggle
              playing={playing}
              onToggle={toggle}
              pauseLabel={headerClip.pauseLabel}
              playLabel={headerClip.playLabel}
              className="relative"
            />
          </div>
        </div>
      </div>

      {/* Native top-layer lightbox for visitors who want the full cinematic view */}
      <dialog
        ref={dialogRef}
        aria-label="Reef footage viewer"
        onClose={() => setExpanded(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeModal();
        }}
        className="m-auto w-[min(92vw,1080px)] max-w-none overflow-hidden rounded-[20px] border border-white/15 bg-deep p-0 text-white shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-xs"
      >
        <div className="relative aspect-[2.35/1] w-full bg-deep">
          {expanded ? (
            <video
              ref={modalVideoRef}
              className="block size-full object-cover"
              src={headerClip.src}
              poster={headerClip.poster}
              muted
              loop
              playsInline
              controls
            />
          ) : null}
          <button
            type="button"
            onClick={closeModal}
            aria-label="Close footage viewer"
            className="absolute top-3 right-3 z-10 grid size-9 cursor-pointer place-items-center rounded-full border border-white/25 bg-black/60 text-white/90 backdrop-blur-sm transition hover:border-white/60 hover:bg-black/80 hover:text-white focus-visible:ring-2 focus-visible:ring-white/85 focus-visible:outline-none"
          >
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
              <path d="M2 2L10 10M10 2L2 10" />
            </svg>
          </button>
        </div>
      </dialog>
    </div>
  );
}
