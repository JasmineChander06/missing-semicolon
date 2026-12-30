import { NavLink, Link } from 'react-router-dom';
import { Logo } from './Logo';

const NAV_ITEMS = [
  { to: '/', label: 'Campus' },
  { to: '/students', label: 'Students' },
  { to: '/quests', label: 'Quests' },
  { to: '/profile', label: 'Profile' },
];

// Top navigation bar with SVG logo, brand title, tagline, and page links
export function Navbar() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand-link">
          <Logo size={46} />
          <div>
            <span className="brand-title">The Missing Semicolon;</span>
            <p className="tagline">Find the one your team is missing.</p>
          </div>
        </Link>

        <nav aria-label="Main navigation">
          <ul className="nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    isActive ? 'nav-link active' : 'nav-link'
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
