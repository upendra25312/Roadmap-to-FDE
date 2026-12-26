import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useItemFocus } from '../hooks/useItemFocus';
import { TEMPLATES } from '../data/templates';
import type { StackLens } from '../types/roadmap';
import { Badge, Card, CopyButton, DownloadButton } from '../components/ui/Primitives';
import { CostCalculator } from '../components/interactive/CostCalculator';

export function TemplatesPage({
  stackLens,
  onAnnounce,
}: {
  stackLens: StackLens;
  onAnnounce: (msg: string) => void;
}) {
  const itemId = useItemFocus();
  const [, setSearchParams] = useSearchParams();
  const [pickedId, setPickedId] = useState<string>(TEMPLATES[0].id);
  const selectedId = TEMPLATES.find((t) => `tpl-${t.id}` === itemId)?.id ?? pickedId;
  const selectTemplate = (id: string) => {
    setPickedId(id);
    if (itemId) setSearchParams({}, { replace: true });
  };
  const selected = TEMPLATES.find((t) => t.id === selectedId) ?? TEMPLATES[0];

  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <Badge tone="accent">PRACTITIONER VAULT</Badge>
        <h1 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          Copy-Ready Templates &amp; Unit Economics Calculator
        </h1>
        <p className="max-w-[68ch] text-sm text-[var(--text-secondary)] sm:text-base">
          Eight copy-ready Markdown and JSON starter templates—plus a live Cost-per-Task calculator with payback and break-even.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="min-w-0 space-y-2 lg:col-span-4">
          {TEMPLATES.map((tpl) => {
            const active = tpl.id === selected.id;
            return (
              <button
                key={tpl.id}
                type="button"
                aria-pressed={active}
                data-item-id={`tpl-${tpl.id}`}
                onClick={() => selectTemplate(tpl.id)}
                className={`w-full rounded-xl border p-3.5 text-left transition-colors ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="min-w-0 break-all font-mono text-xs text-[var(--accent)]">{tpl.filename}</span>
                  <Badge tone="neutral">{tpl.stageIds.join(' · ')}</Badge>
                </div>
                <div className="mt-1 text-sm font-semibold text-[var(--text-primary)]">{tpl.title}</div>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">{tpl.summary}</p>
              </button>
            );
          })}
        </div>

        <Card className="flex min-w-0 flex-col space-y-4 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3">
            <div className="min-w-0">
              <div className="break-all font-mono text-xs text-[var(--accent)]">{selected.filename}</div>
              <h2 className="break-words text-lg font-bold text-[var(--text-primary)]">{selected.title}</h2>
            </div>
            <div className="flex items-center gap-2">
              <CopyButton
                text={selected.content}
                onCopied={() => onAnnounce(`Copied ${selected.filename}`)}
              />
              <DownloadButton
                filename={selected.filename}
                pdfTitle={selected.title}
                label="Download PDF"
                content={selected.content}
                mimeType={selected.format === 'json' ? 'application/json' : 'text/markdown'}
                onDownloaded={() => onAnnounce(`Downloaded ${selected.title} as PDF`)}
              />
            </div>
          </div>

          <pre className="max-h-[480px] overflow-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 font-mono text-xs leading-relaxed text-[var(--text-primary)]">
            <code>{selected.content}</code>
          </pre>
        </Card>
      </div>

      <CostCalculator showFinopsLink={stackLens === 'azure'} />
    </div>
  );
}
export default TemplatesPage;
