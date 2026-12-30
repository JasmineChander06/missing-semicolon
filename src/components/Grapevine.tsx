import { Link } from 'react-router-dom';
import { Project } from '../data/sample';

interface GrapevineProps {
  projects: Project[];
}

// Scrolling brutalist ticker showcasing the newest Quest Board projects
export function Grapevine({ projects }: GrapevineProps) {
  const newest = projects.slice(0, 6);
  if (newest.length === 0) return null;

  const items = newest.map(
    (p) => `${p.title} (by ${p.ownerName} · Due ${p.deadline})`,
  );

  return (
    <aside className="grapevine-bar" aria-label="The Grapevine newest projects">
      <Link to="/quests" className="grapevine-tag">
        The Grapevine
      </Link>
      <div className="grapevine-viewport">
        <div className="grapevine-track">
          <div className="grapevine-group">
            {items.map((text, idx) => (
              <span key={`a-${idx}`} className="grapevine-item">
                {text}
              </span>
            ))}
          </div>
          <div className="grapevine-group" aria-hidden="true">
            {items.map((text, idx) => (
              <span key={`b-${idx}`} className="grapevine-item">
                {text}
              </span>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
