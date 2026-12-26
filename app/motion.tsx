'use client';

import { useEffect } from 'react';

export function Motion() {
  useEffect(() => {
    let disposed = false;
    let revert: (() => void) | undefined;

    async function setup() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const stage = document.querySelector('.morph-stage');
        const shop = stage?.querySelector('.morph-shop');
        const web = stage?.querySelector('.morph-web');
        const phone = stage?.querySelector('.morph-phone');
        if (stage && shop && web && phone) {
          gsap.timeline({ scrollTrigger: { trigger: stage, start: 'top 92%', end: 'center 46%', scrub: 0.55 } })
            .fromTo(shop, { yPercent: 0, rotate: -5 }, { yPercent: -12, xPercent: -12, rotate: -10, scale: 0.87, ease: 'none' }, 0)
            .fromTo(web, { xPercent: 12, yPercent: 20, rotate: 6, scale: 0.83, clipPath: 'inset(0 0 46% 0 round 12px)' }, { xPercent: 0, yPercent: 0, rotate: 0, scale: 1, clipPath: 'inset(0 0 0% 0 round 12px)', ease: 'none' }, 0)
            .fromTo(phone, { yPercent: 34, rotate: 12, opacity: 0.55 }, { yPercent: 0, rotate: 5, opacity: 1, ease: 'none' }, 0.3);
        }
        gsap.fromTo('.search-window', { xPercent: 8, rotate: 8 }, { xPercent: 0, rotate: -7, ease: 'none',
          scrollTrigger: { trigger: '.search-art', start: 'top bottom', end: 'center 48%', scrub: true } });
      });
      media.add('(prefers-reduced-motion: no-preference) and (pointer: fine)', () => {
        const hero = document.querySelector<HTMLElement>('.hero-visual');
        const art = hero?.querySelector('picture');
        if (!hero || !art) return;
        const x = gsap.quickTo(art, 'x', { duration: 0.65, ease: 'power3.out' });
        const y = gsap.quickTo(art, 'y', { duration: 0.65, ease: 'power3.out' });
        function move(event: PointerEvent) {
          const bounds = hero!.getBoundingClientRect();
          x((event.clientX - bounds.left - bounds.width / 2) / 32);
          y((event.clientY - bounds.top - bounds.height / 2) / 32);
        }
        function reset() { x(0); y(0); }
        hero.addEventListener('pointermove', move, { passive: true });
        hero.addEventListener('pointerleave', reset);
        return () => {
          hero.removeEventListener('pointermove', move);
          hero.removeEventListener('pointerleave', reset);
          x.tween.kill();
          y.tween.kill();
        };
      });
      revert = () => media.revert();
    }

    const timer = window.setTimeout(() => { void setup().catch(() => {}); }, 150);
    return () => { disposed = true; window.clearTimeout(timer); revert?.(); };
  }, []);

  return null;
}
