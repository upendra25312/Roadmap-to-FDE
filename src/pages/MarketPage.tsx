import {
  INDIA_PUBLISHED_COMPARISON,
  MARKET_LAST_CHECKED,
  MAY_2026_CAPITAL_EVENTS,
} from '../data/market';
import { Badge, Card, SourceLinks } from '../components/ui/Primitives';

export function MarketPage() {
  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <Badge tone="accent">MARKET LANDSCAPE</Badge>
        <h1 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          Enterprise AI Deployment Capital &amp; India Pay
        </h1>
        <p className="max-w-[68ch] text-sm text-[var(--text-secondary)] sm:text-base">
          Why Forward Deployed Engineering became the decisive enterprise AI hiring model in 2026—and what one article reports about India pay.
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

      <Card className="space-y-3">
        <h2 className="text-lg font-bold text-[var(--text-primary)]">India pay: published figures, not checked by us</h2>
        <p className="max-w-[68ch] text-sm text-[var(--text-secondary)]">{INDIA_PUBLISHED_COMPARISON.summary}</p>
        <p className="text-sm text-[var(--text-secondary)]">LPA means lakhs per annum. Check current offers before relying on these figures.</p>
        <SourceLinks links={[INDIA_PUBLISHED_COMPARISON.link]} />
      </Card>
    </div>
  );
}
export default MarketPage;
