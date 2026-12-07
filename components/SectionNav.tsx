'use client';

import { useEffect, useRef, useState } from 'react';
import { nav } from '@/content/site';

/**
 * The header's section links, with the current section marked.
 *
 * WHY THIS IS A CLIENT COMPONENT. The page is one long document and the
 * nav is six anchors into it. Without a current-section marker the header
 * is a static list and a reader has no idea where they are in 7,400px of
 * page -- which is most of what made the scroll feel endless.
 *
 * PROGRESSIVE ENHANCEMENT, same contract as RevealOnScroll. The links are
 * plain anchors and work with no JavaScript at all; the marker is the only
 * thing that needs it. Nothing is hidden or disabled while it is absent,
 * so a scripting failure costs a highlight, not navigation.
 *
 * WHY NOT scroll position arithmetic. Section heights here range from
 * 430px to 1,769px and change with viewport width, so any hard-coded
 * boundary is wrong at some size. An IntersectionObserver with a band
 * pinned just under the sticky header asks the browser the question
 * directly: which section is at the top of what the reader can see.
 */
export function SectionNav() {
  const [active, setActive] = useState<string | null>(null);
  // The observer is rebuilt when the header resizes, so keep the last
  // height to avoid rebuilding on every sub-pixel ResizeObserver tick.
  const headerH = useRef(0);

  useEffect(() => {
    const ids = nav.map((n) => n.href.replace('#', ''));
    let io: IntersectionObserver | null = null;
    const visible = new Set<string>();

    const build = () => {
      io?.disconnect();
      visible.clear();
      const h = headerH.current;
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) visible.add(e.target.id);
            else visible.delete(e.target.id);
          }
          /*
            Several sections straddle the band at once at every boundary,
            and the LAST of them in document order is the right answer:
            that is the one the reader is arriving at. Taking the first
            instead left the marker on "Work" while the "Data & analytics"
            heading was plainly on screen, because #work is 1,154px tall
            and its tail was still in the band.
          */
          let current: string | null = null;
          for (const id of ids) if (visible.has(id)) current = id;
          setActive(current);
        },
        {
          // A band from just under the header down to a third of the
          // viewport. Narrow enough that the marker changes when a new
          // heading reaches the top, not when a section merely appears.
          rootMargin: `-${h + 4}px 0px -67% 0px`,
          threshold: 0,
        },
      );
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) io.observe(el);
      }
    };

    const readHeader = () => {
      const el = document.querySelector('header');
      const h = el ? Math.round(el.getBoundingClientRect().height) : 0;
      if (h !== headerH.current) {
        headerH.current = h;
        build();
      }
    };

    readHeader();
    const header = document.querySelector('header');
    const ro = header ? new ResizeObserver(readHeader) : null;
    if (header && ro) ro.observe(header);

    // Above the first section there is no current section; the observer
    // alone would leave the last match stuck on while the reader is back
    // at the hero.
    const onScroll = () => {
      if (window.scrollY < 8) setActive(null);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      io?.disconnect();
      ro?.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <nav
      aria-label="Sections"
      className="order-last -mx-6 -my-2 flex w-[calc(100%+48px)] gap-[18px] overflow-x-auto px-6 text-[14px] whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:order-none sm:mx-0 sm:ml-auto sm:w-auto sm:gap-[20px] sm:overflow-visible sm:px-0"
    >
      {nav.map((item) => {
        const id = item.href.replace('#', '');
        const isActive = active === id;
        return (
          <a
            key={item.href}
            href={item.href}
            aria-current={isActive ? 'true' : undefined}
            className={`relative inline-flex min-h-10 items-center pb-[3px] transition-colors duration-200 sm:min-h-0 ${
              isActive ? 'text-accent-700' : 'text-neutral-300 hover:text-accent-700'
            }`}
          >
            {item.label}
            {/*
              The marker is a 2px rule under the label, not a colour change
              alone: colour alone is not a usable signal for everyone, and
              this is the only wayfinding the page has. It scales from the
              centre so moving between items reads as the same mark sliding
              rather than two separate things blinking.

              `bottom-0`, INSIDE the link box, not `-bottom-0.5` below it.
              The nav is a horizontal scroller on narrow screens, and
              `overflow-x: auto` forces `overflow-y: auto` too, so a bar
              hanging 2px below the box was clipped away entirely at 390px
              -- leaving the mobile marker as colour alone, which is the
              thing the paragraph above says not to do. The 3px of padding
              is what keeps it off the text.
            */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-center rounded-full bg-accent transition-transform duration-200 ease-out ${
                isActive ? 'scale-x-100' : 'scale-x-0'
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
}
