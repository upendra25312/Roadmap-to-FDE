import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/app';
import type { StackLens } from '../../types/roadmap';
import { NAMING_NOTE } from '../../data/azure';

const OPTIONS: { lens: StackLens; label: string; param: string }[] = [
  { lens: 'vendor-neutral', label: 'General', param: 'general' },
  { lens: 'azure', label: 'Azure', param: 'azure' },
];

/** Switches the examples on this page, and keeps the choice in the address so it can be shared. */
export function ExamplesToggle() {
  const { state, setStackLens } = useApp();
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const azure = state.stackLens === 'azure';

  const write = (value: string, clicked = false) => {
    const params = new URLSearchParams(search);
    params.set('examples', value);
    if (clicked) params.delete('item'); // or the old search highlight would grab focus again
    navigate({ search: `?${params}`, hash }, { replace: true, state: { keepScroll: true } });
  };

  useEffect(() => {
    if (azure && !new URLSearchParams(search).has('examples')) write('azure');
  // Arrival only: re-running on a lens change would race the click handler and restore ?item=.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, hash]);

  return (
    <div className="space-y-2">
      <div role="group" aria-label="Examples" className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-medium">Examples:</span>
        {OPTIONS.map((o) => (
          <button
            key={o.lens}
            type="button"
            aria-pressed={state.stackLens === o.lens}
            onClick={() => {
              setStackLens(o.lens);
              write(o.param, true);
            }}
            className={`btn btn-sm ${state.stackLens === o.lens ? 'btn-primary' : 'btn-secondary'}`}
          >
            {o.label}
          </button>
        ))}
      </div>
      {azure && <p className="muted text-xs">{NAMING_NOTE}</p>}
    </div>
  );
}
