import { Link } from 'react-router-dom';
import { BrutalCard } from '../components/BrutalCard';
import { Sticker } from '../components/Sticker';

// Fallback page for unknown URLs
export function NotFoundPage() {
  return (
    <BrutalCard accent="pink">
      <div className="meta-row">
        <Sticker text="Error 404" variant="lime" tilt />
        <Sticker text="SyntaxError: Unexpected Island" variant="blue" />
      </div>
      <h2>404 — Semicolon Not Found;</h2>
      <p>
        This dock drifted off the map. Head back to the main island to keep
        exploring.
      </p>
      <Link to="/" className="btn">
        Back to Island
      </Link>
    </BrutalCard>
  );
}
