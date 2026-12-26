import { useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { buildSearchIndex, searchDocuments } from '../../lib/search';
import { useFocusTrap } from '../../hooks/useKeyboardShortcuts';
import type { SearchDocument } from '../../types/roadmap';
import { Badge } from '../ui/Primitives';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (doc: SearchDocument) => void;
}

const reveal = (row: HTMLElement | null) => row?.scrollIntoView({ block: 'nearest' });

export function CommandPalette({ isOpen, onClose, onSelect }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useFocusTrap(isOpen, containerRef, onClose);

  const index = useMemo(() => buildSearchIndex(), []);
  const results = useMemo(() => searchDocuments(index, query), [index, query]);

  if (!isOpen) return null;

  const safeIndex = Math.min(activeIndex, Math.max(0, results.length - 1));

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) =>
        results.length ? (prev - 1 + results.length) % results.length : 0
      );
    } else if (e.key === 'Enter' && e.target instanceof HTMLInputElement && results[safeIndex]) {
      e.preventDefault();
      onSelect(results[safeIndex]);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 px-4 pt-20 backdrop-blur-xs">
      <div
        ref={containerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Command palette search"
        onKeyDown={handleKeyDown}
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[var(--accent)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search stages, tools, Azure services, traps, templates, OWASP..."
            aria-label="Search roadmap"
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded p-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="px-3 py-8 text-center text-sm text-[var(--text-secondary)]">
              No matching stages, tools, templates, or OWASP controls found.
            </div>
          ) : (
            results.map((doc, idx) => (
              <button
                key={doc.id}
                type="button"
                aria-current={idx === safeIndex}
                ref={idx === safeIndex ? reveal : undefined}
                onClick={() => onSelect(doc)}
                onMouseMove={() => setActiveIndex(idx)}
                className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                  idx === safeIndex ? 'bg-[var(--bg-elevated)]' : ''
                }`}
              >
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium text-[var(--text-primary)]">
                    {doc.title}
                  </div>
                  <div className="truncate text-xs text-[var(--text-secondary)]">
                    {doc.subtitle}
                  </div>
                </div>
                <Badge tone={idx === safeIndex ? 'accent' : 'neutral'}>{doc.kind}</Badge>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
