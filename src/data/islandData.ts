export interface IslandZone {
  id: string;
  name: string;
  badge: string;
  description: string;
  accent: 'pink' | 'lime' | 'blue' | 'purple';
}

export interface Quest {
  id: string;
  title: string;
  zone: string;
  difficulty: 'Starter' | 'Mid' | 'Boss';
  xp: number;
  summary: string;
}

// Regions around The Missing Semicolon island
export const ISLAND_ZONES: IslandZone[] = [
  {
    id: 'syntax-cove',
    name: 'Syntax Cove',
    badge: 'ZONE 01',
    description: 'Spot runaway brackets, missing semicolons, and sneaky typos on the beach.',
    accent: 'lime',
  },
  {
    id: 'loop-lagoon',
    name: 'Loop Lagoon',
    badge: 'ZONE 02',
    description: 'Practice array maps, recursion waves, and clean exit conditions.',
    accent: 'pink',
  },
  {
    id: 'type-volcano',
    name: 'Type Volcano',
    badge: 'ZONE 03',
    description: 'Tame strict TypeScript interfaces before they erupt in production.',
    accent: 'blue',
  },
];

// Island coding quests learners can toggle complete
export const QUESTS: Quest[] = [
  {
    id: 'q1',
    title: 'Find the Missing Semicolon',
    zone: 'Syntax Cove',
    difficulty: 'Starter',
    xp: 50,
    summary: 'Fix three broken parser snippets without changing the test output.',
  },
  {
    id: 'q2',
    title: 'Escape the Infinite While',
    zone: 'Loop Lagoon',
    difficulty: 'Starter',
    xp: 75,
    summary: 'Add a clean base case so the tidal counter stops at zero.',
  },
  {
    id: 'q3',
    title: 'Tame the Any Monster',
    zone: 'Type Volcano',
    difficulty: 'Mid',
    xp: 120,
    summary: 'Replace loose any types with strict unions and type guards.',
  },
  {
    id: 'q4',
    title: 'Ship the Zero-Bug Raft',
    zone: 'Type Volcano',
    difficulty: 'Boss',
    xp: 200,
    summary: 'Build a full router flow with error boundaries and 404 fallback.',
  },
];
