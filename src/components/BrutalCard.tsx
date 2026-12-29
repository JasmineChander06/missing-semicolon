import { ReactNode } from 'react';

interface BrutalCardProps {
  accent?: 'cream' | 'purple' | 'pink' | 'lime' | 'blue';
  children: ReactNode;
}

// Reusable brutalist container with thick border and hard shadow
export function BrutalCard({ accent = 'cream', children }: BrutalCardProps) {
  return <section className={`brutal-card bg-${accent}`}>{children}</section>;
}
