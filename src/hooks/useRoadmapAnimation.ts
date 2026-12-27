import { useEffect, type RefObject } from 'react';

/**
 * Marks the diagram's steps as they come into view; the CSS does the animating.
 * Wide screens play all steps once the stage row is visible, narrow ones play each step on its own.
 */
export function useRoadmapAnimation(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const figure = ref.current;
    if (!figure || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const steps = [...figure.querySelectorAll('[data-step]')];
    const wide = window.matchMedia('(min-width: 1024px)').matches;
    const observer = new IntersectionObserver(
      (entries) => {
        const seen = entries.filter((e) => e.isIntersecting).map((e) => e.target);
        if (seen.length === 0) return;
        seen.forEach((el) => observer.unobserve(el));
        (wide ? steps : seen).forEach((el) => el.setAttribute('data-seen', ''));
        figure.setAttribute('data-anim', 'running');
        // A cancelled animation rejects, so wait for all to settle either way.
        void Promise.allSettled(figure.getAnimations({ subtree: true }).map((a) => a.finished)).then(() => {
          if (steps.every((el) => el.hasAttribute('data-seen'))) figure.setAttribute('data-anim', 'done');
        });
      },
      { threshold: 0.4 }
    );
    (wide ? [figure.querySelector('ol')!] : steps).forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ref]);
}
