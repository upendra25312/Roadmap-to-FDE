import {
  INDIA_COMPENSATION_BANDS,
  INDIA_PUBLISHED_COMPARISON,
  MARKET_LAST_CHECKED,
  MAY_2026_CAPITAL_EVENTS,
} from '../data/market';
import { Badge, Card, SourceLinks } from '../components/ui/Primitives';

export function MarketPage() {
  const maxLpa = Math.max(...INDIA_COMPENSATION_BANDS.map((b) => b.maxLpa));

  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <Badge tone="accent">MARKET LANDSCAPE</Badge>
        <h1 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          Enterprise AI Deployment Capital &amp; Compensation Bands
        </h1>
        <p className="max-w-[68ch] text-sm text-[var(--text-secondary)] sm:text-base">
          Why Forward Deployed Engineering became the decisive enterprise AI hiring model in 2026—and unverified India compensation estimates.
        </p>
        <p className="text-sm text-[var(--text-secondary)]">Sources last checked {MARKET_LAST_CHECKED}.</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        {MAY_2026_CAPITAL_EVENTS.map((ev) => (
          <Card key={ev.title} className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge tone="info">MAY 2026 CONTEXT</Badge>
              <span className="font-mono text-sm font-bold text-[var(--accent)]">{ev.amount}</span>
            </div>
            <h2 className="text-lg font-bold text-[var(--text-primary)]">{ev.title}</h2>
            <p className="text-sm text-[var(--text-secondary)]">
              <strong className="text-[var(--text-primary)]">Backers:</strong> {ev.backers}
            </p>
            <p className="text-sm text-[var(--text-secondary)]">{ev.takeaway}</p>
            <SourceLinks links={ev.links} />
          </Card>
        ))}
      </div>

      <Card className="space-y-4">
        <div className="rounded-xl border border-[var(--status-warn)]/40 bg-[var(--status-warn)]/10 p-4">
          <div className="font-mono text-xs font-bold uppercase text-[var(--status-warn)]">
            Unverified Estimates — Not Guaranteed Offers
          </div>
          <p className="mt-1 text-sm text-[var(--text-primary)]">
            We could not trace the India CTC bands below (LPA = Lakhs Per Annum) to a readable source. Treat them as the curator's rough estimates and check current offers before relying on them.
          </p>
          <p className="mt-2 text-sm text-[var(--text-primary)]">{INDIA_PUBLISHED_COMPARISON.summary}</p>
          <div className="mt-2">
            <SourceLinks links={[INDIA_PUBLISHED_COMPARISON.link]} />
          </div>
        </div>

        <div className="space-y-3">
          {INDIA_COMPENSATION_BANDS.map((band) => {
            const leftPct = (band.minLpa / maxLpa) * 100;
            const widthPct = ((band.maxLpa - band.minLpa) / maxLpa) * 100;
            return (
              <div
                key={`${band.segment}-${band.tier}`}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50 p-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div>
                    <span className="font-semibold text-[var(--text-primary)]">{band.segment}</span>
                    <span className="ml-2 text-[var(--text-secondary)]">· {band.tier}</span>
                  </div>
                  <span className="font-mono font-bold text-[var(--accent)]">
                    ₹{band.minLpa}–{band.maxLpa} LPA
                  </span>
                </div>

                <div className="mt-2 h-2.5 w-full rounded-full bg-[var(--bg-canvas)] p-0.5">
                  <div
                    className="h-full rounded-full bg-[var(--accent)]"
                    style={{
                      marginLeft: `${leftPct}%`,
                      width: `${Math.max(widthPct, 4)}%`,
                    }}
                  />
                </div>
                <p className="mt-1.5 text-sm text-[var(--text-secondary)]">{band.notes}</p>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
export default MarketPage;
