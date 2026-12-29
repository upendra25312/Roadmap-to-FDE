import { Building2, Handshake, Users } from 'lucide-react';
import { Disclosure } from './ui/Primitives';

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
      <Disclosure title="Read more: who owns what, and what to agree first">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <h3 className="!text-base">Name one owner for each</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Running it in production (on the customer side)</li>
              <li>Answer quality as data and use change (on the customer side)</li>
              <li>Refusing a release (on the customer side)</li>
              <li>Integrating it with everything else</li>
              <li>Supporting it after the first year</li>
            </ul>
          </div>
          <div>
            <h3 className="!text-base">Agree before starting</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Who owns the code, configuration, prompts and test data</li>
              <li>Whether a vendor may use your failure data to improve its product</li>
              <li>Code goes into your repository, with your checks, from the first day</li>
              <li>Who will actually write the code, and protected time for your engineers to work with them</li>
              <li>Handover test: your team ships a change and handles a practice incident on its own</li>
              <li>Who fixes faults after launch, for how long and on whose budget</li>
              <li>How you leave, and what you take with you</li>
              <li>How outside staff get approved access to your data</li>
            </ul>
          </div>
        </div>
      </Disclosure>
      <p className="prose-width text-sm"><strong>Vendor FDEs joining mid-project?</strong> Agree the owners again before anyone’s work stops.</p>
    </section>
  );
}
