import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { Navbar } from './Navbar';

interface LayoutProps {
  children: ReactNode;
}

// Shared page shell with header, main area, and full brutalist footer
export function Layout({ children }: LayoutProps) {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">
        <div className="container">{children}</div>
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <Logo size={42} />
            <div>
              <span className="footer-title">The Missing Semicolon;</span>
              <p className="footer-tagline">Find the one your team is missing.</p>
            </div>
          </div>

          <nav className="footer-links" aria-label="Footer navigation">
            <Link to="/">Campus</Link>
            <Link to="/students">Students</Link>
            <Link to="/quests">Quests</Link>
            <Link to="/profile">Profile</Link>
            <a
              href="https://github.com/JasmineChander06/missing-semicolon"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </nav>

          <p className="footer-credit">Built with React and AWS Amplify</p>
        </div>
      </footer>
    </div>
  );
}
