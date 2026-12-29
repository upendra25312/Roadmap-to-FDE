import { ExternalLink } from '../../components/ui/Primitives';
import { JOBS, VERIFIED_ON } from '../../data/path/evidence';
import { Entry, Facts, PathLayout, TableBox } from './shared';

export default function JobsPage() {
  return (
    <PathLayout title="What selected postings ask for" lead={`One posting per employer, checked on ${VERIFIED_ON}. Several are for one industry or city, so they are not company-wide definitions. Postings close and change.`}>
      <TableBox label="Posting comparison" head={['Employer', 'Experience', 'Emphasis', 'Status']} rows={JOBS.map((j) => [j.employer, j.experience, j.emphasis, j.status])} />
      <div className="space-y-2">
        {JOBS.filter((j) => j.mandatory.length).map((j) => (
          <Entry key={j.employer} id={`job-${j.employer.toLowerCase().replace(' ', '-')}`} title={`${j.employer}: ${j.title}`} note={j.status}>
            <Facts items={[
              ['Team', j.team],
              ['Location', j.location],
              ['Experience', j.experience],
              ['Mandatory', j.mandatory.join('; ')],
              ['Preferred', j.preferred],
              ['With customers', j.customer],
              ['Engineering', j.engineering],
            ]} />
            <p><ExternalLink href={j.url}>Read the posting at {j.employer}</ExternalLink></p>
          </Entry>
        ))}
      </div>
      <section aria-labelledby="shared-h" className="space-y-2">
        <h2 id="shared-h">Shared and specific</h2>
        <p className="prose-width text-sm"><strong>In all six postings:</strong> production work with generative AI, evaluating it, and working directly with customers.</p>
        <p className="prose-width text-sm"><strong>Differences:</strong> experience asked runs from 3+ years (AWS) to 6+ (Microsoft). Databricks stresses data science and its own platform. Microsoft and OpenAI want experience that fits one regulated industry or large enterprise systems. Travel runs as high as 50%.</p>
      </section>
    </PathLayout>
  );
}
