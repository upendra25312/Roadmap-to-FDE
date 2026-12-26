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
      element.setAttribute('data-highlight', 'true');
      element.scrollIntoView({ block: 'center' });
      element.focus({ preventScroll: true });
    }, 60);
    return () => {
      window.clearTimeout(timer);
      element?.removeAttribute('data-highlight');
    };
  }, [itemId, key]);

  return itemId;
}
