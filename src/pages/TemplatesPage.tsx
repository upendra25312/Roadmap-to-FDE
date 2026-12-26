import { useState } from 'react';
import { TEMPLATES } from '../data/templates';
import { Badge, Card, CopyButton, DownloadButton } from '../components/ui/Primitives';
import { CostCalculator } from '../components/interactive/CostCalculator';

export function TemplatesPage({ onAnnounce }: { onAnnounce: (msg: string) => void }) {
  const [selectedId, setSelectedId] = useState<string>(TEMPLATES[0].id);
  const selected = TEMPLATES.find((t) => t.id === selectedId) ?? TEMPLATES[0];

  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <Badge tone="accent">PRACTITIONER VAULT</Badge>
        <h1 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          Copy-Ready Templates &amp; Unit Economics Calculator
        </h1>
        <p className="max-w-[68ch] text-sm text-[var(--text-secondary)] sm:text-base">
          Eight complete, production-ready Markdown and JSON artifacts—plus a live Cost-per-Task calculator with break-even sensitivity.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-2 lg:col-span-4">
          {TEMPLATES.map((tpl) => {
            const active = tpl.id === selected.id;
            return (
              <button
                key={tpl.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedId(tpl.id)}
                className={`w-full rounded-xl border p-3.5 text-left transition-colors ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[var(--accent)]">{tpl.filename}</span>
                  <Badge tone="neutral">{tpl.stageIds.join(' · ')}</Badge>
                </div>
                <div className="mt-1 text-sm font-semibold text-[var(--text-primary)]">{tpl.title}</div>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">{tpl.summary}</p>
              </button>
            );
          })}
        </div>

        <Card className="flex flex-col space-y-4 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3">
            <div>
              <div className="font-mono text-xs text-[var(--accent)]">{selected.filename}</div>
              <h2 className="text-lg font-bold text-[var(--text-primary)]">{selected.title}</h2>
            </div>
            <div className="flex items-center gap-2">
              <CopyButton
                text={selected.content}
                onCopied={() => onAnnounce(`Copied ${selected.filename}`)}
              />
              <DownloadButton
                filename={selected.filename}
                content={selected.content}
                mimeType={selected.format === 'json' ? 'application/json' : 'text/markdown'}
                onDownloaded={() => onAnnounce(`Downloaded ${selected.filename}`)}
              />
            </div>
          </div>

          <pre className="max-h-[480px] overflow-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 font-mono text-xs leading-relaxed text-[var(--text-primary)]">
            <code>{selected.content}</code>
          </pre>
        </Card>
      </div>

      <CostCalculator />
    </div>
  );
}
export default TemplatesPage;
