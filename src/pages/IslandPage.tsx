import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BrutalCard } from '../components/BrutalCard';
import { Grapevine } from '../components/Grapevine';
import { IslandCollage } from '../components/IslandCollage';
import { Sticker } from '../components/Sticker';
import { Project } from '../data/sample';
import { getProjects, getStudents } from '../lib/api';
import '../styles/island.css';

const HOW_IT_WORKS = [
  {
    step: 'STEP 01',
    title: 'Show your skills',
    description:
      'Brew your Identi-Tea card with your branch, year, and top skills so teammates can spot what you bring.',
    to: '/profile',
    cta: 'Open Profile',
    accent: 'lime' as const,
  },
  {
    step: 'STEP 02',
    title: 'Post your idea',
    description:
      'Put your project on The Quest Board with required skills and a deadline, and see who matches.',
    to: '/quests',
    cta: 'Open Quests',
    accent: 'pink' as const,
  },
  {
    step: 'STEP 03',
    title: 'Find your teammate',
    description:
      'Search Sherlock Skills, spin the Serendipity Spinner, or Knock Knock on a campus project to join.',
    to: '/students',
    cta: 'Browse Students',
    accent: 'blue' as const,
  },
];

// Home page featuring The Grapevine, Campus hero collage, and How it works
export function IslandPage() {
  const [studentCount, setStudentCount] = useState(8);
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    getStudents().then((students) => setStudentCount(students.length));
    getProjects().then(setProjects);
  }, []);

  return (
    <div className="stack home-page">
      <Grapevine projects={projects} />

      <IslandCollage />

      <BrutalCard accent="cream">
        <div className="meta-row">
          <Sticker text="IIIT Kota Campus" variant="lime" tilt />
          <Sticker text={`${studentCount} Active Students`} variant="pink" />
        </div>
        <h2>Explore the Campus</h2>
        <p>
          Click the IIIT KOTA building above to meet {studentCount} campus
          builders, or browse open projects waiting for the right teammate.
        </p>
        <div className="btn-row">
          <Link to="/students" className="btn btn-pink">
            Meet Students
          </Link>
          <Link to="/quests" className="btn">
            View Quests
          </Link>
        </div>
      </BrutalCard>

      <section className="stack">
        <h2>How it works</h2>
        <div className="grid-3">
          {HOW_IT_WORKS.map((item) => (
            <BrutalCard key={item.step} accent={item.accent}>
              <div className="meta-row">
                <Sticker text={item.step} variant="lime" />
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <Link to={item.to} className="btn btn-cream">
                {item.cta}
              </Link>
            </BrutalCard>
          ))}
        </div>
      </section>
    </div>
  );
}
