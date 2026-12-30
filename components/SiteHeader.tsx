import { Container } from './ui';
import { SectionNav } from './SectionNav';
import { profile } from '@/content/site';

/**
 * Quiet, architectural navigation header.
 *
 * Floats transparently over the opening reef film at scroll y = 0 so the video
 * extends edge-to-edge to the very top of the viewport, then dissolves into
 * frosted abyssal glass (`header[data-stuck]`) the moment the visitor dives in.
 */
export function SiteHeader() {
  return (
    <header
      data-site-header
      className="fixed inset-x-0 top-0 z-30 border-b border-transparent bg-transparent transition-[box-shadow,background-color,border-color,backdrop-filter] duration-300 data-[stuck]:border-white/12 data-[stuck]:bg-[rgba(4,12,22,0.88)] data-[stuck]:shadow-[0_14px_36px_-18px_rgba(0,0,0,0.75)] data-[stuck]:backdrop-blur-lg"
    >
      <Container className="flex flex-wrap items-center gap-x-6 gap-y-2.5 py-3.5 sm:gap-y-3 sm:py-4">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.01em] text-ink transition-colors hover:text-accent-300"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/meg-headshot.webp"
            alt=""
            width={30}
            height={30}
            className="size-[30px] rounded-full object-cover object-[center_30%] ring-1 ring-white/25 transition group-hover:ring-accent/70"
          />
          {profile.name}
        </a>

        <SectionNav />

        <a
          href={profile.resumePath}
          download={profile.resumeFilename}
          className="ml-auto rounded-full border border-white/22 bg-white/[0.08] px-4 py-1.5 text-[13px] font-medium text-ink backdrop-blur-sm transition hover:border-accent/60 hover:bg-accent/15 hover:text-accent-300 sm:ml-0"
        >
          <span className="sm:hidden">Résumé ↓</span>
          <span className="hidden sm:inline">Résumé PDF ↓</span>
        </a>
      </Container>

      {/* Native CSS scroll-driven luminous dive waterline */}
      <div aria-hidden="true" className="dive-progress-bar" />
    </header>
  );
}
