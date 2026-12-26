import { useState, type ReactNode } from 'react';
import { Check, ChevronDown, Copy, Download } from 'lucide-react';

export function Badge({
  children,
  tone = 'neutral',
}: {
  children: ReactNode;
  tone?: 'neutral' | 'accent' | 'info' | 'warn' | 'risk';
}) {
  const styles: Record<string, string> = {
    neutral: 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]',
    accent: 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent)]/30',
    info: 'bg-[var(--status-info)]/12 text-[var(--status-info)] border-[var(--status-info)]/30',
    warn: 'bg-[var(--status-warn)]/12 text-[var(--status-warn)] border-[var(--status-warn)]/30',
    risk: 'bg-[var(--status-risk)]/12 text-[var(--status-risk)] border-[var(--status-risk)]/30',
  };

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-xs font-medium ${styles[tone]}`}
    >
      {children}
    </span>
  );
}

export function Card({
  children,
  className = '',
  bento = false,
}: {
  children: ReactNode;
  className?: string;
  bento?: boolean;
}) {
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!bento) return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      onPointerMove={bento ? handlePointerMove : undefined}
      className={`rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 ${
        bento ? 'bento-card transition-colors hover:border-[var(--border-strong)]' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function Accordion({
  title,
  subtitle,
  children,
  defaultOpen = false,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
      >
        <div>
          <div>{title}</div>
          {subtitle && (
            <div className="mt-0.5 text-xs font-normal text-[var(--text-secondary)]">
              {subtitle}
            </div>
          )}
        </div>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-transform ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      {open && (
        <div className="border-t border-[var(--border-subtle)] px-4 py-3 text-sm text-[var(--text-secondary)]">
          {children}
        </div>
      )}
    </div>
  );
}

export function CopyButton({
  text,
  label = 'Copy',
  onCopied,
}: {
  text: string;
  label?: string;
  onCopied?: () => void;
}) {
  const [status, setStatus] = useState<'Copied' | 'Copy failed' | null>(null);

  const handleCopy = async () => {
    let ok = true;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      ok = document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setStatus(ok ? 'Copied' : 'Copy failed');
    if (ok) onCopied?.();
    window.setTimeout(() => setStatus(null), 1800);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)]"
    >
      {status === 'Copied' ? <Check className="h-3.5 w-3.5 text-[var(--accent)]" /> : <Copy className="h-3.5 w-3.5" />}
      {status ?? label}
    </button>
  );
}

export function DownloadButton({
  filename,
  content,
  mimeType = 'text/plain;charset=utf-8',
  label = 'Download',
  pdfTitle,
  onDownloaded,
}: {
  filename: string;
  content: string;
  mimeType?: string;
  label?: string;
  /** Set to download a formatted PDF with this title instead of the raw text. */
  pdfTitle?: string;
  onDownloaded?: () => void;
}) {
  const [failed, setFailed] = useState(false);
  const handleDownload = async () => {
    if (pdfTitle) {
      try {
        // Loaded on first click so the PDF library does not slow the page down.
        const { downloadPdf } = await import('../../lib/pdf');
        downloadPdf(filename, pdfTitle, content);
        setFailed(false);
        onDownloaded?.();
      } catch {
        setFailed(true);
      }
      return;
    }
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onDownloaded?.();
  };

  return (
    <button
      type="button"
      onClick={handleDownload}
      className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 py-1.5 text-xs font-semibold text-[var(--text-on-accent)] hover:opacity-90"
    >
      <Download className="h-3.5 w-3.5" />
      {failed ? 'Download failed' : label}
    </button>
  );
}

export function SourceLinks({ links }: { links: { label: string; url: string }[] }) {
  if (links.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
      {links.map((link) => (
        <li key={link.url}>
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="break-words text-[var(--accent)] underline underline-offset-2"
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
