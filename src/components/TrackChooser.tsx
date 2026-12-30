import { Link } from 'react-router-dom';

export function TrackChooser() {
  return (
    <section aria-labelledby="track-h" className="space-y-3">
      <h2 id="track-h">Which track should I start with?</h2>
      <ul className="grid gap-3 sm:grid-cols-3">
        <li className="card space-y-1 !p-4 text-sm">
          <h3 className="!text-base">Delivering an AI system</h3>
          <p className="muted">You have a customer problem to take to production.</p>
          <p className="flex flex-wrap gap-x-4"><Link to="/roadmap/" className="link inline-block py-1">Five-stage roadmap</Link><Link to="/example/" className="link inline-block py-1">Worked example</Link></p>
        </li>
        <li className="card space-y-1 !p-4 text-sm">
          <h3 className="!text-base">Moving into an FDE role</h3>
          <p className="muted">You want to know your gaps and build evidence.</p>
          <p className="flex flex-wrap gap-x-4"><Link to="/path/roles/" className="link inline-block py-1">1. Start from your role</Link><Link to="/path/assess/" className="link inline-block py-1">2. Assess</Link><Link to="/path/projects/" className="link inline-block py-1">3. Build a project</Link></p>
        </li>
        <li className="card space-y-1 !p-4 text-sm">
          <h3 className="!text-base">Building an FDE practice</h3>
          <p className="muted">You are establishing, commercialising or governing FDE capability.</p>
          <p className="flex flex-wrap gap-x-4"><Link to="/practice/" className="link inline-block py-1">Practice playbook</Link><Link to="/practice/#readiness" className="link inline-block py-1">Readiness assessment</Link></p>
        </li>
      </ul>
    </section>
  );
}
