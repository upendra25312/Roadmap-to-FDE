import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { DocumentPreview } from '../components/DocumentPreview';
import { CopyButton, DownloadButton, PageHeader } from '../components/ui/Primitives';
import { useApp } from '../context/app';
import { STAGES } from '../data/stages';
import { TEMPLATES } from '../data/templates';
import { useItemFocus } from '../hooks/useItemFocus';
import { jsonToMarkdown } from '../lib/jsonToMarkdown';

export default function TemplatesPage() {
  const { announce } = useApp();
  const itemId = useItemFocus();
  const [params, setParams] = useSearchParams();
  const [pickedId, setPickedId] = useState<string>(TEMPLATES[0].id);
  const selected = TEMPLATES.find((t) => `tpl-${t.id}` === itemId) ?? TEMPLATES.find((t) => t.id === pickedId) ?? TEMPLATES[0];
  const select = (id: string) => {
    setPickedId(id);
    if (!itemId) return;
    params.delete('item');
    setParams(params, { replace: true });
  };

  return (
    <div className="space-y-8">
      <PageHeader title="Templates" lead="Starting points, not finished documents. Replace every example value and threshold with your own." />
      <p><Link to="/resources/calculator/" className="link">Cost-per-task calculator</Link></p>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="min-w-0 space-y-2 lg:col-span-4">
          {TEMPLATES.map((tpl) => (
            <button
              key={tpl.id}
              type="button"
              aria-pressed={tpl.id === selected.id}
              data-item-id={`tpl-${tpl.id}`}
              onClick={() => select(tpl.id)}
              className={`w-full cursor-pointer rounded-lg border px-3 py-2.5 text-left ${tpl.id === selected.id ? 'border-[var(--accent)] bg-[var(--accent-soft)]' : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent)]'}`}
            >
              <span className="block text-sm font-semibold">{tpl.title}</span>
              <span className="muted block text-xs">{tpl.stageIds.map((id) => STAGES.find((s) => s.id === id)!.name).join(', ')}</span>
            </button>
          ))}
        </div>
        <div className="card min-w-0 space-y-3 lg:col-span-8">
          <h2 className="break-words !text-lg">{selected.title}</h2>
          <p className="muted text-sm">{selected.summary}</p>
          <div className="flex flex-wrap gap-2">
            <CopyButton key={`copy-${selected.id}`} text={selected.content} onCopied={() => announce(`Copied ${selected.filename}`)} />
            <DownloadButton key={`pdf-${selected.id}`} filename={selected.filename} pdfTitle={selected.title} label="Download PDF" content={selected.content} onDownloaded={() => announce(`Downloaded ${selected.title} as PDF`)} />
          </div>
          <div id="template-preview" className="border-t border-[var(--border-subtle)] pt-3">
            <DocumentPreview content={selected.format === 'json' ? jsonToMarkdown(selected.title, selected.content) : selected.content} />
          </div>
        </div>
      </div>
    </div>
  );
}
