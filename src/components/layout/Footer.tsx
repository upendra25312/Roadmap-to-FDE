import { Link } from 'react-router-dom';
import { ExternalLink } from '../ui/Primitives';

export function Footer() {
  return (
    <footer className="mt-20 border-t border-[var(--border-subtle)]">
      <div className="muted mx-auto max-w-5xl space-y-3 px-4 py-8 text-sm sm:px-6">
        <p className="font-medium text-[var(--text-primary)]">Curated by Upendra Kumar, Azure Cloud &amp; AI Transformation Architect.</p>
        <p>An independent, open-source guide to enterprise AI delivery.</p>
        <p className="flex flex-wrap gap-x-5 gap-y-2">
          <Link to="/about/" className="link">About and sources</Link>
          <ExternalLink href="https://github.com/upendra25312/Roadmap-to-FDE">GitHub repository</ExternalLink>
          <ExternalLink href="https://portfolio.upendrakumar.com/">Portfolio</ExternalLink>
          <ExternalLink href="https://portfolio.upendrakumar.com/blog.html">Insights: Upendra Portfolio Pulse</ExternalLink>
          <ExternalLink href="https://mypivot.work/industry-mentors/Upendra-Kumar">Mentorship on MyPivot</ExternalLink>
        </p>
      </div>
    </footer>
  );
}
