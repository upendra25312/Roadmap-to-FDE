import { DISCLAIMER } from '../../data/azure';

interface FooterProps {
  onOpenSources: () => void;
}

export function Footer({ onOpenSources }: FooterProps) {
  return (
    <footer className="mt-16 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/70">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-xs text-[var(--text-secondary)] sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-medium text-[var(--text-primary)]">
            Curated by Upendra Kumar · Azure Cloud &amp; AI Transformation Architect, MCT
          </p>
          <p className="mt-1">
            Independent, open-source field guide to closing the last mile of enterprise AI deployment.
          </p>
          <p className="mt-1 max-w-[68ch]">{DISCLAIMER}</p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href="https://github.com/upendra25312/Roadmap-to-FDE"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[var(--accent)]"
          >
            GitHub Repo
          </a>
          <a
            href="https://portfolio.upendrakumar.com/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[var(--accent)]"
          >
            Portfolio
          </a>
          <a
            href="https://mypivot.work/industry-mentors/Upendra-Kumar"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[var(--accent)]"
          >
            Mentorship on MyPivot
          </a>
          <button
            type="button"
            onClick={onOpenSources}
            className="underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent)]"
          >
            Sources &amp; Attribution
          </button>
          <span className="rounded bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-xs">
            Privacy: 100% client-side, zero tracking
          </span>
        </div>
      </div>
    </footer>
  );
}
