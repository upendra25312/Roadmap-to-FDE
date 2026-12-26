import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import type { StackLens, ThemeMode } from '../../types/roadmap';
import { NAMING_NOTE } from '../../data/azure';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  stackLens: StackLens;
  onChangeStackLens: (lens: StackLens) => void;
  completedCount: number;
  totalCount: number;
  onOpenSearch: () => void;
  onOpenProgress: () => void;
}

const NAV_LINKS = [
  { to: '/', label: 'Roadmap' },
  { to: '/failures', label: 'Why Projects Fail' },
  { to: '/governance', label: 'Governance' },
  { to: '/tools', label: 'Tools' },
  { to: '/templates', label: 'Templates' },
  { to: '/market', label: 'Market' },
];

export function Header({
  theme,
  onToggleTheme,
  stackLens,
  onChangeStackLens,
  completedCount,
  totalCount,
  onOpenSearch,
  onOpenProgress,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      // Two thresholds, further apart than the 8px the header shrinks, so resizing cannot flip it back.
      setScrolled((was) => window.scrollY > (was ? 8 : 24));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      data-scrolled={scrolled ? 'true' : 'false'}
      className={`sticky top-0 z-40 border-b border-[var(--border-subtle)] transition-all duration-200 ${
        scrolled
          ? 'bg-[var(--bg-canvas)]/95 shadow-sm backdrop-blur-lg'
          : 'bg-[var(--bg-canvas)]/85 backdrop-blur-md'
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 transition-all duration-200 sm:px-6 ${
          scrolled ? 'py-2' : 'py-3'
        }`}
      >
        <div className="flex items-center gap-6">
          <NavLink to="/" className="flex items-center gap-2.5 text-left">
            <span className="rounded-md border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-2 py-1 font-mono text-xs font-bold tracking-wider text-[var(--accent)]">
              FDE//MAP
            </span>
            <span className="hidden whitespace-nowrap text-xs text-[var(--text-secondary)] lg:inline xl:hidden">
              Last-Mile AI Playbook
            </span>
          </NavLink>

          <nav aria-label="Main navigation" className="hidden items-center gap-1 xl:flex">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `whitespace-nowrap rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[var(--bg-elevated)] text-[var(--accent)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          {/* Stack Lens Toggle */}
          <div
            role="group"
            aria-label="Stack Lens"
            className="hidden items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5 lg:flex"
          >
            <button
              type="button"
              aria-pressed={stackLens === 'vendor-neutral'}
              onClick={() => onChangeStackLens('vendor-neutral')}
              className={`whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                stackLens === 'vendor-neutral'
                  ? 'bg-[var(--accent)] text-[var(--text-on-accent)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              Vendor-Neutral
            </button>
            <button
              type="button"
              aria-pressed={stackLens === 'azure'}
              title={NAMING_NOTE}
              onClick={() => onChangeStackLens('azure')}
              className={`whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                stackLens === 'azure'
                  ? 'bg-[var(--accent)] text-[var(--text-on-accent)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              Azure Enterprise
            </button>
          </div>

          {/* Search Trigger */}
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Open command palette search"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Search</span>
            <kbd className="hidden rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-1 font-mono text-xs md:inline">
              Ctrl+K
            </kbd>
          </button>

          {/* Progress Pill */}
          <button
            type="button"
            onClick={onOpenProgress}
            aria-label={`Progress: ${completedCount} of ${totalCount} checkpoints completed`}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)]"
          >
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
            <span className="tabular-nums">
              {completedCount} / {totalCount}
            </span>
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] xl:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-4 xl:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-medium ${
                    isActive
                      ? 'bg-[var(--bg-elevated)] text-[var(--accent)]'
                      : 'text-[var(--text-secondary)]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-3 flex items-center gap-2 border-t border-[var(--border-subtle)] pt-3 lg:hidden">
            <span className="text-xs text-[var(--text-secondary)]">Lens:</span>
            <button
              type="button"
              aria-pressed={stackLens === 'vendor-neutral'}
              onClick={() => onChangeStackLens('vendor-neutral')}
              className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                stackLens === 'vendor-neutral'
                  ? 'bg-[var(--accent)] text-[var(--text-on-accent)]'
                  : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
              }`}
            >
              Vendor-Neutral
            </button>
            <button
              type="button"
              aria-pressed={stackLens === 'azure'}
              onClick={() => onChangeStackLens('azure')}
              className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                stackLens === 'azure'
                  ? 'bg-[var(--accent)] text-[var(--text-on-accent)]'
                  : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
              }`}
            >
              Azure Enterprise
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
