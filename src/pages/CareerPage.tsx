import { SkillPath } from '../components/SkillPath';
import { PageHeader, SourceLinks } from '../components/ui/Primitives';
import { INDIA_PUBLISHED_COMPARISON, MARKET_LAST_CHECKED, MAY_2026_CAPITAL_EVENTS } from '../data/market';

export default function CareerPage() {
  return (
    <div className="space-y-8">
      <PageHeader title="Career and market context" lead="The skills path into the role. Then optional reading: two May 2026 announcements about enterprise AI deployment, and one article’s India pay figures." />
      <SkillPath />
      <p className="muted text-sm">Sources last checked {MARKET_LAST_CHECKED}.</p>
      {MAY_2026_CAPITAL_EVENTS.map((ev) => (
        <article key={ev.title} className="card space-y-2">
          <h2>{ev.title}</h2>
          <p className="font-medium">{ev.amount}</p>
          <p className="muted text-sm">Backers: {ev.backers}</p>
          <p className="text-sm"><strong>Our reading:</strong> {ev.takeaway}</p>
          <SourceLinks links={ev.links} />
        </article>
      ))}
      <article className="card space-y-2">
        <h2>India pay: published figures, not checked by us</h2>
        <p className="prose-width text-sm">{INDIA_PUBLISHED_COMPARISON.summary}</p>
        <p className="muted text-sm">LPA means lakhs per annum. Check current offers before relying on these figures.</p>
        <SourceLinks links={[INDIA_PUBLISHED_COMPARISON.link]} />
      </article>
    </div>
  );
}
