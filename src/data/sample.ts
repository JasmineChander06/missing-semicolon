export const SKILLS = [
  'React',
  'TypeScript',
  'Node.js',
  'Python',
  'C++',
  'Java',
  'CSS',
  'Figma',
  'SQL',
  'Docker',
  'Git',
  'Linux',
  'ML / AI',
  'Rust',
  'AWS',
] as const;

export type Skill = (typeof SKILLS)[number];

export const BRANCHES = ['CSE', 'ECE', 'AI & DS', 'IT', 'Other'] as const;
export const YEARS = ['1st Year', '2nd Year', '3rd Year', '4th Year'] as const;

export type CardAccent = 'cream' | 'pink' | 'lime' | 'blue';

export interface Student {
  id: string;
  name: string;
  branch: string;
  year: string;
  skills: Skill[];
  contact: string;
  accent: CardAccent;
}

// Eight made-up campus students for initial island roster
export const SAMPLE_STUDENTS: Student[] = [
  {
    id: 'stu-1',
    name: 'Aarav Mehta',
    branch: 'CSE',
    year: '2nd Year',
    skills: ['React', 'TypeScript', 'CSS', 'Git'],
    contact: 'aarav.m@iiitkota.ac.in',
    accent: 'pink',
  },
  {
    id: 'stu-2',
    name: 'Diya Sharma',
    branch: 'AI & DS',
    year: '3rd Year',
    skills: ['Python', 'ML / AI', 'SQL', 'Docker'],
    contact: '@diyadata on Discord',
    accent: 'lime',
  },
  {
    id: 'stu-3',
    name: 'Kabir Verma',
    branch: 'ECE',
    year: '2nd Year',
    skills: ['C++', 'Rust', 'Linux', 'Git'],
    contact: 'kabir.v@iiitkota.ac.in',
    accent: 'blue',
  },
  {
    id: 'stu-4',
    name: 'Sana Kapoor',
    branch: 'CSE',
    year: '4th Year',
    skills: ['Node.js', 'TypeScript', 'AWS', 'Docker'],
    contact: 'github.com/sanakapoor',
    accent: 'cream',
  },
  {
    id: 'stu-5',
    name: 'Rohan Nair',
    branch: 'IT',
    year: '1st Year',
    skills: ['React', 'Figma', 'CSS'],
    contact: '@rohan_ui',
    accent: 'lime',
  },
  {
    id: 'stu-6',
    name: 'Meera Iyer',
    branch: 'CSE',
    year: '3rd Year',
    skills: ['Java', 'SQL', 'Node.js', 'Git'],
    contact: 'meera.iyer@iiitkota.ac.in',
    accent: 'pink',
  },
  {
    id: 'stu-7',
    name: 'Vikram Joshi',
    branch: 'ECE',
    year: '4th Year',
    skills: ['C++', 'Python', 'Linux', 'AWS'],
    contact: '@vikramj_dev',
    accent: 'cream',
  },
  {
    id: 'stu-8',
    name: 'Tanya Rao',
    branch: 'AI & DS',
    year: '1st Year',
    skills: ['Python', 'ML / AI', 'Figma', 'React'],
    contact: 'tanya.rao@iiitkota.ac.in',
    accent: 'blue',
  },
];

export interface Project {
  id: string;
  title: string;
  description: string;
  requiredSkills: Skill[];
  deadline: string;
  ownerId: string;
  ownerName: string;
  accent: CardAccent;
}

// Three made-up campus projects for The Quest Board
export const SAMPLE_PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'Mess Menu Predictor',
    description:
      'Predict hostel mess specials using past schedules and let students vote on favorites.',
    requiredSkills: ['React', 'TypeScript', 'Python', 'ML / AI'],
    deadline: '2027-01-15',
    ownerId: 'stu-2',
    ownerName: 'Diya Sharma',
    accent: 'pink',
  },
  {
    id: 'proj-2',
    title: 'Lab Seat Radar',
    description:
      'Live campus lab occupancy board with instant alerts when an open Linux terminal frees up.',
    requiredSkills: ['Node.js', 'TypeScript', 'Linux', 'Docker'],
    deadline: '2027-01-24',
    ownerId: 'stu-4',
    ownerName: 'Sana Kapoor',
    accent: 'lime',
  },
  {
    id: 'proj-3',
    title: 'Club Poster Remix',
    description:
      'Brutalist poster generator for IIIT Kota hackathons with CSS grid templates and Figma export.',
    requiredSkills: ['React', 'CSS', 'Figma'],
    deadline: '2027-02-05',
    ownerId: 'stu-1',
    ownerName: 'Aarav Mehta',
    accent: 'blue',
  },
];
