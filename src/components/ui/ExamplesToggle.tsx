import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/app';
import { ecosystemFor } from '../../data/ecosystems';
import { LENSES } from '../../data/lenses';

/** Switches the examples on this page, and keeps the choice in the address so it can be shared. */
export function ExamplesToggle() {
  const { state, setStackLens } = useApp();
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const eco = ecosystemFor(state.stackLens);
  const param = LENSES.find((l) => l.lens === state.stackLens)!.param;
  // Azure examples also appear on a few other pages; the other ecosystems only on these.
  const covered = state.stackLens === 'azure' || /^\/(roadmap\/.+|resources\/(tools|governance))/.test(pathname);

  const write = (value: string, clicked = false) => {
    const params = new URLSearchParams(search);
    params.set('examples', value);
    if (clicked) params.delete('item'); // or the old search highlight would grab focus again
    navigate({ search: `?${params}`, hash }, { replace: true, state: { keepScroll: true } });
  };

  useEffect(() => {
    if (eco && !new URLSearchParams(search).has('examples')) write(param);
  // Arrival only: re-running on a lens change would race the click handler and restore ?item=.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, hash]);

  return (
    <div className="space-y-2">
      <div role="group" aria-label="Examples" className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-medium">Examples:</span>
        {LENSES.map((o) => (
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
      {eco && (covered
        ? state.stackLens === 'azure' && <p className="muted text-xs">{eco.note}</p>
        : <p className="muted text-xs">This page has no {eco.label} examples, so it shows the general ones. Stage, tools and governance pages have them.</p>)}
    </div>
  );
}
