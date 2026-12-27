import type { CSSProperties } from 'react';
import type { LucideIcon } from 'lucide-react';

/* A white icon on a gradient tile. Decoration only. */
export function GlowIcon({ icon: Icon, size = 3 }: { icon: LucideIcon; size?: number }) {
  return (
    <span aria-hidden="true" className="tile-icon grid shrink-0 place-items-center" style={{ width: `${size}rem`, height: `${size}rem` } as CSSProperties}>
      <Icon className="h-3/5 w-3/5" strokeWidth={1.75} />
    </span>
  );
}
