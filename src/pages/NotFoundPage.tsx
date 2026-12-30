import { Link } from 'react-router-dom';
import { BrutalCard } from '../components/BrutalCard';
import { Sticker } from '../components/Sticker';

// Fallback page for unknown URLs
export function NotFoundPage() {
  return (
    <BrutalCard accent="pink">
      <div className="meta-row">
        <Sticker text="Error 404" variant="lime" tilt />
        <Sticker text="SyntaxError: Unexpected Route" variant="blue" />
      </div>
      <h2>404 — Semicolon Not Found;</h2>
      <p>
        This page drifted off campus. Head back to the main campus page to keep
        exploring.
      </p>
      <Link to="/" className="btn">
        Back to Campus
      </Link>
    </BrutalCard>
  );
}
