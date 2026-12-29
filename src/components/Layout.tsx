import { ReactNode } from 'react';
import { Navbar } from './Navbar';

interface LayoutProps {
  children: ReactNode;
}

// Shared page shell with header, main area, and footer
export function Layout({ children }: LayoutProps) {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">
        <div className="container">{children}</div>
      </main>
      <footer className="site-footer">
        <div className="container">
          The Missing Semicolon — Brutalist Coding Island
        </div>
      </footer>
    </div>
  );
}
