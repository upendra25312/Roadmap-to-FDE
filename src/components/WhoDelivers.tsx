import { Building2, Handshake, Users } from 'lucide-react';

const OPTIONS = [
  { icon: Building2, name: 'Product vendor’s FDEs', when: 'The product is new or changing fast, and you need its engineers close.', strong: 'Product depth.', watch: 'A preference for their own product; knowledge leaving with them.' },
  { icon: Handshake, name: 'Service partner', when: 'Most of the work is connecting your other systems, or you lack people.', strong: 'Integration and delivery capacity.', watch: 'Less depth in a new product; their own vendor alliances; an interest in billable time.' },
  { icon: Users, name: 'Your own team', when: 'The work is central to your business and will keep changing.', strong: 'Business knowledge; staying after go-live.', watch: 'Time to learn; being pulled away; a preference for building over buying.' },
];

export function WhoDelivers() {
  return (
    <section id="who-delivers" data-item-id="who-delivers" tabIndex={-1} aria-labelledby="who-h" className="scroll-mt-24 space-y-3 border-t border-[var(--border-subtle)] pt-7">
      <h2 id="who-h">Vendor, partner or your own team?</h2>
      <p className="muted prose-width">The options are often combined. This is the guide’s view, not an industry standard.</p>
      <ul className="grid gap-3 lg:grid-cols-3">
        {OPTIONS.map(({ icon: Glyph, name, when, strong, watch }) => (
          <li key={name} className="card space-y-2 text-sm">
            <span aria-hidden="true" className="tile-icon flex h-10 w-10 items-center justify-center">
              <Glyph className="h-5 w-5" />
            </span>
            <h3 className="!text-base">{name}</h3>
            <p><strong>Choose when:</strong> {when}</p>
            <p><strong>Strong at:</strong> {strong}</p>
            <p><strong>Watch for:</strong> {watch}</p>
          </li>
        ))}
      </ul>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="card text-sm">
          <h3 className="!text-base">Name one owner for each</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>Running it in production (on the customer side)</li>
            <li>Refusing a release (on the customer side)</li>
            <li>Integrating it with everything else</li>
            <li>Supporting it after the first year</li>
          </ul>
        </div>
        <div className="card text-sm">
          <h3 className="!text-base">Agree before starting</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>Who owns the code, configuration, prompts and test data</li>
            <li>What you can run and change without the outside team</li>
            <li>How you leave, and what you take with you</li>
            <li>How outside staff get approved access to your data</li>
          </ul>
        </div>
      </div>
      <p className="prose-width text-sm"><strong>Vendor FDEs joining mid-project?</strong> Agree the owners again before anyone’s work stops.</p>
    </section>
  );
}
