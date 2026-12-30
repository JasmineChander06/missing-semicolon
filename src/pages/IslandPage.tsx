import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BrutalCard } from '../components/BrutalCard';
import { Grapevine } from '../components/Grapevine';
import { IslandCollage } from '../components/IslandCollage';
import { Sticker } from '../components/Sticker';
import { Project } from '../data/sample';
import {
  getCompletedQuestIds,
  getIslandZones,
  getProjects,
  getQuests,
  getStudents,
} from '../lib/api';
import '../styles/island.css';

// Home page featuring the whimsical brutalist Island collage and The Grapevine ticker
export function IslandPage() {
  const [studentCount, setStudentCount] = useState(8);
  const [projects, setProjects] = useState<Project[]>([]);
  const completedCount = getCompletedQuestIds().length;
  const questCount = getQuests().length;
  const zones = getIslandZones();

  useEffect(() => {
    getStudents().then((students) => setStudentCount(students.length));
    getProjects().then(setProjects);
  }, []);

  return (
    <div className="stack">
      <Grapevine projects={projects} />

      <IslandCollage />

      <BrutalCard accent="cream">
        <div className="meta-row">
          <Sticker text="Campus Quest Board" variant="lime" tilt />
          <Sticker
            text={`${completedCount}/${questCount} Quests Done`}
            variant="pink"
          />
        </div>
        <h2>Explore the Island</h2>
        <p>
          Click the IIIT KOTA building above to meet {studentCount} campus
          builders, or jump straight into coding quests across the island.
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
        <h2>Island Zones</h2>
        <div className="grid-3">
          {zones.map((zone) => (
            <BrutalCard key={zone.id} accent={zone.accent}>
              <div className="meta-row">
                <Sticker text={zone.badge} variant="lime" />
              </div>
              <h3>{zone.name}</h3>
              <p>{zone.description}</p>
              <Link to="/quests" className="btn btn-cream">
                Explore Quests
              </Link>
            </BrutalCard>
          ))}
        </div>
      </section>
    </div>
  );
}
