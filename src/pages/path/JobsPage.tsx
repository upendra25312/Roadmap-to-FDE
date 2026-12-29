import { ExternalLink } from '../../components/ui/Primitives';
import { JOBS, VERIFIED_ON } from '../../data/path/evidence';
import { Entry, Facts, PathLayout, TableBox } from './shared';

export default function JobsPage() {
  return (
    <PathLayout title="What selected postings ask for" lead={`Observations from a few job postings checked on ${VERIFIED_ON}, not company-wide definitions. Postings close and change.`}>
      <TableBox label="Posting comparison" head={['Employer', 'Experience', 'Emphasis', 'Status']} rows={JOBS.map((j) => [j.employer, j.experience, j.emphasis, j.status])} />
      <div className="space-y-2">
        {JOBS.filter((j) => j.mandatory.length).map((j) => (
          <Entry key={j.employer} id={`job-${j.employer.toLowerCase()}`} title={`${j.employer}: ${j.title}`} note={j.status}>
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
        <p className="text-sm">OpenAI: only the title and location of one <ExternalLink href="https://openai.com/careers/search/?q=forward+deployed">listed role</ExternalLink> could be read.</p>
      </div>
      <section aria-labelledby="shared-h" className="space-y-2">
        <h2 id="shared-h">Shared and specific</h2>
        <p className="prose-width text-sm"><strong>In both postings read in full:</strong> production work with language models, evaluation, working directly with customers and explaining technical ideas.</p>
        <p className="prose-width text-sm"><strong>Specific to one:</strong> Databricks names its own platform, Spark and data science libraries. Anthropic names Python or TypeScript and asks for office days.</p>
      </section>
    </PathLayout>
  );
}
