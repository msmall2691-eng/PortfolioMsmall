'use client';

import { useEffect } from 'react';

/**
 * Two jobs on the sticky header, both of which need to read the DOM.
 *
 * 1. Publishes its real height as `--header-h`, which the
 *    `.section-anchor` utility uses as its scroll offset. The header
 *    wraps to two rows on narrow screens, so a fixed offset would drop
 *    every anchored section behind it. CSS cannot read an element's
 *    height; this keeps the offset exact at any width and through any
 *    content change. Without JS the media-query fallbacks in globals.css
 *    still land close.
 *
 * 2. Marks it `data-stuck` once the page has scrolled off the top, which
 *    is what fades in its shadow. The header deliberately does NOT change
 *    height when it sticks: it is `position: sticky`, so it still holds
 *    its place in the flow, and shrinking it would pull the whole
 *    document up by the difference mid-scroll. Only the shadow and the
 *    background opacity move, and both are purely visual.
 */
export function HeaderOffset() {
  useEffect(() => {
    const header = document.querySelector('header');
    if (!header) return;

    const apply = () => {
      const h = Math.round(header.getBoundingClientRect().height);
      document.documentElement.style.setProperty('--header-h', `${h}px`);
    };

    // 8px of slack so a rubber-band scroll at the very top does not
    // flicker the shadow on and off.
    const onScroll = () => {
      if (window.scrollY > 8) header.setAttribute('data-stuck', '');
      else header.removeAttribute('data-stuck');
    };

    apply();
    onScroll();
    const observer = new ResizeObserver(apply);
    observer.observe(header);
    window.addEventListener('resize', apply);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', apply);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return null;
}
