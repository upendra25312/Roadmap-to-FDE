import { useState, type ReactNode } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import type { PdfOptions } from '../../lib/pdf';

export function Badge({
  children,
  tone = 'neutral',
}: {
  children: ReactNode;
  tone?: 'neutral' | 'accent' | 'info' | 'warn' | 'risk';
}) {
  const styles: Record<string, string> = {
    neutral: 'text-[var(--text-secondary)] bg-[var(--bg-elevated)]',
    accent: 'text-[var(--accent)] bg-[var(--accent-soft)]',
    info: 'text-[var(--status-info)] bg-[var(--status-info)]/10',
    warn: 'text-[var(--status-warn)] bg-[var(--status-warn)]/10',
    risk: 'text-[var(--status-risk)] bg-[var(--status-risk)]/10',
  };
  return <span className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs font-medium ${styles[tone]}`}>{children}</span>;
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`card ${className}`}>{children}</div>;
}

export function Disclosure({ title, open, children }: { title: string; open?: boolean; children: ReactNode }) {
  return (
    <details className="card !p-0" open={open}>
      <summary className="px-4 py-3 text-sm font-semibold">{title}</summary>
      <div className="border-t border-[var(--border-subtle)] px-4 py-3 text-sm">{children}</div>
    </details>
  );
}

export function PageHeader({ title, lead, eyebrow }: { title: string; lead: ReactNode; eyebrow?: ReactNode }) {
  return (
    <header className="hero page-hero space-y-3">
      {eyebrow && <p className="text-sm font-medium text-[var(--accent)]">{eyebrow}</p>}
      <h1>{title}</h1>
      <p className="muted prose-width text-lg">{lead}</p>
    </header>
  );
}

export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="link break-words">
      {children}
    </a>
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
      try {
        textarea.select();
        ok = document.execCommand('copy');
      } catch {
        ok = false;
      } finally {
        textarea.remove();
      }
    }
    setStatus(ok ? 'Copied' : 'Copy failed');
    if (ok) onCopied?.();
    window.setTimeout(() => setStatus(null), 1800);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="btn btn-secondary btn-sm"
    >
      {status === 'Copied' ? <Check aria-hidden="true" className="h-4 w-4" /> : <Copy aria-hidden="true" className="h-4 w-4" />}
      <span aria-live="polite">{status ?? label}</span>
    </button>
  );
}

export function DownloadButton({
  filename,
  content,
  mimeType = 'text/plain;charset=utf-8',
  label = 'Download',
  pdfTitle,
  pdfOptions,
  onDownloaded,
  variant = 'primary',
}: {
  filename: string;
  content: string;
  mimeType?: string;
  label?: string;
  /** Set to download a formatted PDF with this title instead of the raw text. */
  pdfTitle?: string;
  pdfOptions?: PdfOptions;
  onDownloaded?: () => void;
  variant?: 'primary' | 'secondary';
}) {
  const [failed, setFailed] = useState(false);
  const handleDownload = async () => {
    if (pdfTitle) {
      try {
        // Loaded on first click so the PDF library does not slow the page down.
        const { downloadPdf } = await import('../../lib/pdf');
        downloadPdf(filename, pdfTitle, content, pdfOptions);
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
      className={`btn btn-${variant} btn-sm`}
    >
      <Download className="h-3.5 w-3.5" />
      {failed ? 'Download failed' : label}
    </button>
  );
}

export function SourceLinks({ links }: { links: { label: string; url: string }[] }) {
  if (links.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm [&_a]:inline-block [&_a]:py-1">
      {links.map((link) => (
        <li key={link.url}>
          <ExternalLink href={link.url}>{link.label}</ExternalLink>
        </li>
      ))}
    </ul>
  );
}
