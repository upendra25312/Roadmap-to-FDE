import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowLeft, ListChecks, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { useApp } from '../../context/app';
import { TOTAL_CHECKPOINTS, stagePath } from '../../data/stages';

const PORTFOLIO = 'https://portfolio.upendrakumar.com/';
const NAV_LINKS = [
  { to: '/roadmap/', label: 'Roadmap' },
  { to: '/practice/', label: 'Practice' },
  { to: '/path/', label: 'Your path' },
  { to: '/example/', label: 'Worked example' },
  { to: '/resources/', label: 'Resources' },
  { to: '/about/', label: 'About' },
];

const navClass = ({ isActive }: { isActive: boolean }) =>
  `flex min-h-11 items-center whitespace-nowrap rounded-md px-2 text-sm font-medium xl:px-2.5 xl:text-[0.9375rem] ${
    isActive ? 'bg-[var(--accent-soft)] text-[var(--accent)]' : 'muted hover:text-[var(--text-primary)]'
  }`;

export function Header({ onOpenSearch, onOpenChecklist }: { onOpenSearch: () => void; onOpenChecklist: () => void }) {
  const { state, toggleTheme } = useApp();
  const [open, setOpen] = useState(false);
  const { key } = useLocation();
  const [shownKey, setShownKey] = useState(key);
  // Any navigation closes the menu.
  if (key !== shownKey) {
    setShownKey(key);
    setOpen(false);
  }
  const done = state.completedProofIds.length + state.completedLabIds.length;
  const themeLabel = `Switch to ${state.theme === 'dark' ? 'light' : 'dark'} mode`;
  const ThemeIcon = state.theme === 'dark' ? Sun : Moon;

  return (
    <header
      className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          setOpen(false);
          document.getElementById('menu-button')?.focus();
        }
      }}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 py-2 sm:px-6">
        <div className="flex items-center">
          <Link to="/" className="flex min-h-11 items-center whitespace-nowrap font-bold tracking-tight">
            <span className="hidden min-[400px]:inline">Roadmap to FDE</span>
            <span className="min-[400px]:hidden">FDE</span>
          </Link>
        </div>

        <nav aria-label="Main navigation" className="hidden items-center min-[860px]:flex">
          {NAV_LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} className={navClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <button type="button" onClick={onOpenSearch} aria-label="Search (Ctrl+K)" className="btn btn-sm icon-btn hover:bg-[var(--accent-soft)]">
            <Search aria-hidden="true" className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onOpenChecklist}
            aria-label={`My progress: ${done}/${TOTAL_CHECKPOINTS} done`}
            className="btn btn-secondary btn-sm min-w-11 whitespace-nowrap tabular-nums sm:min-w-9"
          >
            <ListChecks aria-hidden="true" className="h-4 w-4" />
            <span className="hidden lg:inline">My progress</span>
            {done > 0 && <span>{done}/{TOTAL_CHECKPOINTS}</span>}
          </button>
          <button type="button" onClick={toggleTheme} aria-label={themeLabel} className="btn btn-sm icon-btn hover:bg-[var(--accent-soft)]">
            <ThemeIcon aria-hidden="true" className="h-4 w-4" />
          </button>
          <a href={PORTFOLIO} className="muted ml-2 hidden min-h-11 items-center whitespace-nowrap text-sm hover:text-[var(--text-primary)] lg:flex">
            Portfolio
          </a>
          <button
            id="menu-button"
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="btn btn-secondary icon-btn btn-sm min-[860px]:!hidden"
          >
            {open ? <X aria-hidden="true" className="h-4 w-4" /> : <Menu aria-hidden="true" className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Menu" className="flex flex-col gap-1 border-t border-[var(--border-subtle)] px-4 py-3 min-[860px]:hidden">
          <Link to={stagePath('hear')} className="btn btn-primary">
            Start the roadmap
          </Link>
          {NAV_LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} className={navClass}>
              {l.label}
            </NavLink>
          ))}
          <a href={PORTFOLIO} className={navClass({ isActive: false })}>
            <ArrowLeft aria-hidden="true" className="mr-1 h-4 w-4" /> Portfolio
          </a>
        </nav>
      )}
    </header>
  );
}
