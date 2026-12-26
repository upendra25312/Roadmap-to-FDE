import { ExternalLink, PageHeader, SourceLinks } from '../components/ui/Primitives';
import { DISCLAIMER } from '../data/azure';
import { SOURCES_REGISTRY } from '../data/sources';

export default function AboutPage() {
  return (
    <div className="space-y-12">
      <PageHeader title="About this guide" lead="An independent, open-source guide to enterprise AI delivery, for engineers and architects learning the work and leaders who want to see how decisions are reasoned." />

      <section aria-labelledby="author-h" className="space-y-2">
        <h2 id="author-h">Author</h2>
        <p className="prose-width">Upendra Kumar, Azure Cloud &amp; AI Transformation Architect and Microsoft Certified Trainer.</p>
        <p className="flex flex-wrap gap-x-4 text-sm">
          <ExternalLink href="https://portfolio.upendrakumar.com/">Portfolio</ExternalLink>
          <ExternalLink href="https://mypivot.work/industry-mentors/Upendra-Kumar">Mentorship on MyPivot</ExternalLink>
          <ExternalLink href="https://github.com/upendra25312/Roadmap-to-FDE">Source code</ExternalLink>
        </p>
      </section>

      <section aria-labelledby="policy-h" className="space-y-2">
        <h2 id="policy-h">Update policy</h2>
        <ul className="prose-width list-disc space-y-1 pl-5">
          <li>Product claims carry a source link where one exists.</li>
          <li>Anything not confirmed is marked “Verify Docs” or listed as unverified in the repository’s checklist.</li>
          <li>Case studies separate reported facts from interpretation.</li>
          <li>Example data and numbers are labelled synthetic or illustrative.</li>
          <li>Found an error? Open an issue on GitHub.</li>
        </ul>
      </section>

      <section aria-labelledby="caveats-h" className="space-y-2">
        <h2 id="caveats-h">What this guide does not promise</h2>
        <p className="prose-width">{DISCLAIMER}</p>
        <p className="prose-width">Completing the checklist records your own progress. It is not a certification and does not show that any system is ready for production.</p>
        <p className="prose-width">Your progress stays in your browser. The site has no accounts, backend or tracking.</p>
      </section>

      <section aria-labelledby="sources-h" className="space-y-3">
        <h2 id="sources-h">Sources and attribution</h2>
        {SOURCES_REGISTRY.map((s) => (
          <div key={s.id} data-source-id={s.id} className="card space-y-1">
            <p className="muted text-xs">{s.category}</p>
            <h3>{s.title}</h3>
            <p className="muted text-sm">{s.details}</p>
            <SourceLinks links={s.links} />
          </div>
        ))}
      </section>
    </div>
  );
}
