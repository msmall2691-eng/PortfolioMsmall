'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { bandClip, headerClip } from '@/content/ambient';
import { FootageToggle } from './FootageToggle';

type HeroScene = 'reef' | 'dive';

/**
 * Full-bleed cinematic ocean opening frame.
 *
 * Extends edge-to-edge behind the floating transparent header so the reef
 * octopus, sea turtle, and sunlit water read like an opening film frame rather
 * than a boxed landing page. Toggling Reef <-> Dive performs a genuine 750ms
 * dual-layer opacity crossfade once the second stream is buffered — zero dark
 * reload flash, zero pasted cutouts.
 */
export function HeaderFootage({ children }: { children?: ReactNode }) {
  const [scene, setScene] = useState<HeroScene>('reef');
  const [diveRequested, setDiveRequested] = useState(false);
  const [diveReady, setDiveReady] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [playing, setPlaying] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const reefRef = useRef<HTMLVideoElement | null>(null);
  const diveRef = useRef<HTMLVideoElement | null>(null);
  const inViewRef = useRef(true);
  const userPausedRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    type Conn = EventTarget & { saveData?: boolean };
    const conn = (navigator as Navigator & { connection?: Conn }).connection;
    const saveData = () => Boolean(conn?.saveData);

    const sync = () => setReduced(mq.matches || saveData());
    sync();
    mq.addEventListener('change', sync);
    conn?.addEventListener?.('change', sync);
    return () => {
      mq.removeEventListener('change', sync);
      conn?.removeEventListener?.('change', sync);
    };
  }, []);

  const syncPlayback = useCallback(
    (targetScene: HeroScene, isInView: boolean, isReduced: boolean) => {
      const reef = reefRef.current;
      const dive = diveRef.current;
      const shouldPlay = !isReduced && isInView && !userPausedRef.current;

      if (!shouldPlay) {
        reef?.pause();
        dive?.pause();
        return;
      }

      if (targetScene === 'reef') {
        dive?.pause();
        void reef?.play().catch(() => {});
      } else if (dive && dive.readyState >= 2) {
        void dive.play().catch(() => {});
        reef?.pause();
      } else {
        void dive?.play().catch(() => {});
      }
    },
    [],
  );

  useEffect(() => {
    const active = scene === 'reef' ? reefRef.current : diveRef.current;
    if (!active) return;

    const onPlay = () => setPlaying(true);
    const onPause = () => {
      const r = reefRef.current;
      const d = diveRef.current;
      setPlaying(Boolean((r && !r.paused) || (d && !d.paused)));
    };

    active.addEventListener('play', onPlay);
    active.addEventListener('pause', onPause);
    if (!active.paused) setPlaying(true);

    return () => {
      active.removeEventListener('play', onPlay);
      active.removeEventListener('pause', onPause);
    };
  }, [scene, diveRequested]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        inViewRef.current = entry.isIntersecting;
        syncPlayback(scene, entry.isIntersecting, reduced);
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [scene, reduced, syncPlayback]);

  useEffect(() => {
    syncPlayback(scene, inViewRef.current, reduced);
  }, [scene, reduced, diveReady, syncPlayback]);

  const selectScene = useCallback((next: HeroScene) => {
    if (next === 'dive') setDiveRequested(true);
    setScene(next);
  }, []);

  const toggle = useCallback(() => {
    const target = scene === 'reef' ? reefRef.current : diveRef.current;
    if (!target) return;
    if (playing) {
      userPausedRef.current = true;
      reefRef.current?.pause();
      diveRef.current?.pause();
      setPlaying(false);
    } else {
      userPausedRef.current = false;
      void target.play().catch(() => {});
    }
  }, [playing, scene]);

  const showDiveLayer = scene === 'dive' && (diveReady || reduced);
  const activeClip = scene === 'reef' ? headerClip : bandClip;

  return (
    <section
      aria-label="Introduction and hero"
      ref={sectionRef}
      className="relative flex min-h-[clamp(520px,74svh,660px)] w-full flex-col justify-end overflow-hidden bg-transparent text-ink"
    >
      {/* Masked video backdrop: melts smoothly into the live ocean canvas below with zero horizontal seam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          maskImage:
            'linear-gradient(to bottom, #000 0%, #000 72%, rgba(0,0,0,0.55) 88%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, #000 0%, #000 72%, rgba(0,0,0,0.55) 88%, transparent 100%)',
        }}
      >
        {/* Layer 1: Reef Night 4K loop — bright, vivid, unobstructed */}
        <video
          ref={reefRef}
          className={`pointer-events-none absolute inset-0 block size-full object-cover transition-opacity duration-700 ease-out ${
            showDiveLayer ? 'opacity-0' : 'opacity-[0.94]'
          }`}
          style={{ objectPosition: 'center 34%' }}
          src={headerClip.src}
          poster={headerClip.poster}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
        />

        {/* Layer 2: Dive Ropes 4K loop — pre-warmed on hover/focus, crossfades once buffered */}
        <video
          ref={diveRef}
          className={`pointer-events-none absolute inset-0 block size-full object-cover transition-opacity duration-700 ease-out ${
            showDiveLayer ? 'opacity-[0.94]' : 'opacity-0'
          }`}
          style={{ objectPosition: bandClip.objectPosition }}
          src={diveRequested && !reduced ? bandClip.src : undefined}
          poster={bandClip.poster}
          muted
          loop
          playsInline
          preload={diveRequested ? 'auto' : 'none'}
          onCanPlay={() => setDiveReady(true)}
          aria-hidden="true"
          tabIndex={-1}
        />

        {/* Directional readability veil that keeps the right half of the reef film luminous */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(96deg, rgba(4,11,20,0.84) 0%, rgba(4,12,22,0.58) 38%, rgba(4,12,22,0.10) 72%, rgba(4,12,22,0.24) 100%), linear-gradient(180deg, rgba(4,11,20,0.62) 0%, rgba(4,11,20,0.04) 26%, rgba(4,12,22,0) 68%)',
          }}
        />
      </div>

      {/* Foreground editorial copy */}
      <div className="relative z-10 pt-24 sm:pt-28">{children}</div>

      {/* Whisper-quiet film controls aligned to the right edge of the 1160px grid */}
      <div className="pointer-events-none absolute inset-x-0 bottom-5 z-20">
        <div className="mx-auto flex w-full max-w-[1160px] items-center justify-end gap-2 px-6">
          <div
            role="group"
            aria-label="Hero film scene"
            className="pointer-events-auto inline-flex items-center rounded-full border border-white/15 bg-[#040d18]/55 p-0.5 font-mono-ui text-[10.5px] tracking-[0.06em] backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => selectScene('reef')}
              aria-pressed={scene === 'reef'}
              className={`cursor-pointer rounded-full px-2.5 py-1 transition ${
                scene === 'reef'
                  ? 'bg-white/18 text-white'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Reef
            </button>
            <button
              type="button"
              onMouseEnter={() => setDiveRequested(true)}
              onFocus={() => setDiveRequested(true)}
              onClick={() => selectScene('dive')}
              aria-pressed={scene === 'dive'}
              className={`cursor-pointer rounded-full px-2.5 py-1 transition ${
                scene === 'dive'
                  ? 'bg-white/18 text-white'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Dive
            </button>
          </div>

          <FootageToggle
            playing={playing}
            onToggle={toggle}
            pauseLabel={activeClip.pauseLabel}
            playLabel={activeClip.playLabel}
            className="pointer-events-auto relative"
          />
        </div>
      </div>
    </section>
  );
}
