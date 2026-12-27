import { useEffect } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';

/** Scrolls to, highlights and focuses the element named by ?item= (set by search). */
export function useItemFocus() {
  const [searchParams] = useSearchParams();
  const { key } = useLocation();
  const itemId = searchParams.get('item');

  useEffect(() => {
    if (!itemId) return;
    let element: HTMLElement | null = null;
    const timer = window.setTimeout(() => {
      element = document.querySelector<HTMLElement>(`[data-item-id="${CSS.escape(itemId)}"]`);
      if (!element) return;
      if (element instanceof HTMLDetailsElement) element.open = true;
      element.setAttribute('data-highlight', 'true');
      // A tall target is shown from its top, clear of the sticky header (scroll-margin).
      const tall = element.offsetHeight > window.innerHeight * 0.7;
      element.scrollIntoView({ block: tall ? 'start' : 'center' });
      element.focus({ preventScroll: true });
    }, 60);
    return () => {
      window.clearTimeout(timer);
      element?.removeAttribute('data-highlight');
    };
  }, [itemId, key]);

  return itemId;
}
