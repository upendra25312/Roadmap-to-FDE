import { useId, type CSSProperties } from 'react';
import type { LucideIcon } from 'lucide-react';

/* A raised, glowing icon on a small slab. Drawn twice: a dark copy behind gives it depth. Decoration only. */
export function GlowIcon({ icon: Icon, size = 3 }: { icon: LucideIcon; size?: number }) {
  const id = useId();
  return (
    <span aria-hidden="true" className="glow" style={{ '--s': `${size}rem` } as CSSProperties}>
      <svg width="0" height="0" className="absolute">
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="24" y2="24">
          <stop offset="0" stopColor="#e58bff" />
          <stop offset="0.55" stopColor="#f4609f" />
          <stop offset="1" stopColor="#ffca8b" />
        </linearGradient>
      </svg>
      <span className="glow-slab" />
      <Icon className="glow-depth" strokeWidth={2.6} />
      <Icon className="glow-face" strokeWidth={2.2} stroke={`url(#${id})`} />
    </span>
  );
}
