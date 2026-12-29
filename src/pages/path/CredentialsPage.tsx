import { ExternalLink } from '../../components/ui/Primitives';
import { useItemFocus } from '../../hooks/useItemFocus';
import { PATHWAYS } from '../../data/path/model';
import { CREDENTIALS, VERIFIED_ON } from '../../data/path/evidence';
import { Entry, Facts, PathLayout, TableBox } from './shared';

const title = (id: string) => CREDENTIALS.find((c) => c.id === id)!.title;

export default function CredentialsPage() {
  useItemFocus();
  return (
    <PathLayout title="Certifications" lead="Optional support for a pathway. A certificate is not proof that you are ready for a job.">
      <TableBox label="Certifications by pathway" head={['Pathway', 'May support it']} rows={PATHWAYS.map((p) => [p.name, p.credentials.map(title).join('; ')])} />
      <div className="space-y-2">
        {CREDENTIALS.map((c) => (
          <Entry key={c.id} id={`cred-${c.id}`} title={c.title} note={c.verified ? c.issuer : `${c.issuer} · details not verified`}>
            <Facts items={[['Issuer', c.issuer], ['Type', c.type], ['Audience', c.audience], ...c.facts]} />
            {!c.verified && <p>The issuer’s page could not be read on {VERIFIED_ON}, so no eligibility, price or exam details are shown here.</p>}
            <p><ExternalLink href={c.url}>{c.verified ? `Issuer page, checked ${VERIFIED_ON}` : 'Check the issuer page'}</ExternalLink></p>
          </Entry>
        ))}
      </div>
      <p className="muted prose-width text-sm">The pathway mapping is this guide’s suggestion, not an issuer’s or employer’s. Prices, exams and availability change. Confirm with the issuer before paying.</p>
    </PathLayout>
  );
}
