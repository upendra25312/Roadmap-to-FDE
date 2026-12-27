import { Link } from 'react-router-dom';
import { ExternalLink } from '../ui/Primitives';

export function Footer() {
  return (
    <footer className="mt-12 border-t border-[var(--border-subtle)]">
      <div aria-hidden="true" className="h-1 bg-[image:var(--grad)]" />
      <div className="muted mx-auto flex max-w-5xl flex-col gap-3 px-4 py-6 text-sm sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <p>
          <span className="block font-medium text-[var(--text-primary)]">Written by Upendra Kumar</span>
          Azure Cloud &amp; AI Transformation Architect · Microsoft Certified Trainer
        </p>
        <p className="flex flex-wrap gap-x-5 gap-y-2">
          <Link to="/about/" className="link">About and sources</Link>
          <ExternalLink href="https://portfolio.upendrakumar.com/">Portfolio</ExternalLink>
          <ExternalLink href="https://portfolio.upendrakumar.com/blog.html">Insights: Upendra Portfolio Pulse</ExternalLink>
          <ExternalLink href="https://mypivot.work/industry-mentors/Upendra-Kumar">Mentorship on MyPivot</ExternalLink>
        </p>
      </div>
    </footer>
  );
}
