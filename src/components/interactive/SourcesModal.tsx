import { useRef } from 'react';
import { X } from 'lucide-react';
import { SOURCES_REGISTRY } from '../../data/sources';
import { DISCLAIMER } from '../../data/azure';
import { useFocusTrap } from '../../hooks/useKeyboardShortcuts';
import { Badge, SourceLinks } from '../ui/Primitives';

interface SourcesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SourcesModal({ isOpen, onClose }: SourcesModalProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  useFocusTrap(isOpen, containerRef, onClose);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 px-4 backdrop-blur-xs">
      <div
        ref={containerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="sources-modal-title"
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <Badge tone="accent">IP &amp; CITATIONS</Badge>
            <h2 id="sources-modal-title" className="mt-2 text-xl font-bold text-[var(--text-primary)]">
              Sources &amp; Attribution
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sources modal"
            className="rounded-lg border border-[var(--border-subtle)] p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-3 text-sm text-[var(--text-secondary)]">
          <strong className="text-[var(--text-primary)]">Independent Field Guide Disclaimer:</strong> {DISCLAIMER}
        </p>

        <div className="mt-4 space-y-3">
          {SOURCES_REGISTRY.map((src) => (
            <div
              key={src.id}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-4"
            >
              <Badge tone="info">{src.category}</Badge>
              <div className="mt-1.5 text-sm font-semibold text-[var(--text-primary)]">{src.title}</div>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">{src.details}</p>
              <div className="mt-2">
                <SourceLinks links={src.links} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
