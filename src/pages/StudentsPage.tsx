import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BrutalCard } from '../components/BrutalCard';
import { Sticker } from '../components/Sticker';
import { SKILLS, Skill, Student } from '../data/sample';
import { getMyProfileId, getStudents } from '../lib/api';

type SkillFilter = 'All' | Skill;

// Students sticker-card directory with Sherlock Skills and Serendipity Spinner
export function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [searchName, setSearchName] = useState('');
  const [selectedSkill, setSelectedSkill] = useState<SkillFilter>('All');
  const [spunStudent, setSpunStudent] = useState<Student | null>(null);

  useEffect(() => {
    getStudents().then(setStudents);
  }, []);

  function spinRandomStudent() {
    if (students.length === 0) return;
    const pool =
      students.length > 1 && spunStudent
        ? students.filter((s) => s.id !== spunStudent.id)
        : students;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setSpunStudent(pick);
  }

  const myProfileId = getMyProfileId();
  const normalizedQuery = searchName.trim().toLowerCase();

  const visibleStudents = students.filter((student) => {
    const matchesName =
      normalizedQuery === '' ||
      student.name.toLowerCase().includes(normalizedQuery);
    const matchesSkill =
      selectedSkill === 'All' || student.skills.includes(selectedSkill);
    return matchesName && matchesSkill;
  });

  return (
    <div className="stack">
      {/* Serendipity Spinner */}
      <BrutalCard accent="purple">
        <div className="meta-row">
          <h2>Serendipity Spinner</h2>
          <Sticker text="Random Teammate" variant="lime" tilt />
        </div>
        <p>Feeling indecisive? Spin to reveal a random student on the island.</p>
        <div className="btn-row">
          <button
            type="button"
            className="btn btn-pink"
            onClick={spinRandomStudent}
            disabled={students.length === 0}
          >
            {spunStudent ? 'Spin Again!' : 'Reveal Random Student'}
          </button>
        </div>

        {spunStudent && (
          <div className="spinner-reveal">
            <div className="meta-row">
              <Sticker
                text={`${spunStudent.branch} · ${spunStudent.year}`}
                variant="blue"
              />
              <Sticker text="Lucky Pick!" variant="lime" tilt />
            </div>
            <h3>{spunStudent.name}</h3>
            <div className="skill-chip-list">
              {spunStudent.skills.map((skill) => (
                <span key={skill} className="skill-chip">
                  {skill}
                </span>
              ))}
            </div>
            <p style={{ marginBottom: 0 }}>
              <strong>Contact:</strong> {spunStudent.contact}
            </p>
          </div>
        )}
      </BrutalCard>

      {/* Sherlock Skills */}
      <BrutalCard accent="lime">
        <div className="meta-row">
          <h2>Sherlock Skills</h2>
          <Sticker
            text={`${visibleStudents.length} Match${visibleStudents.length === 1 ? '' : 'es'}`}
            variant="pink"
            tilt
          />
        </div>
        <p>Search teammates by name or filter by skill sticker.</p>

        <div className="form-group">
          <label className="form-label" htmlFor="sherlock-search">
            Search by Name
          </label>
          <input
            id="sherlock-search"
            className="input-field"
            type="search"
            placeholder="Type a student's name..."
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
          />
        </div>

        <div className="skill-picker" role="group" aria-label="Filter by skill">
          <button
            type="button"
            onClick={() => setSelectedSkill('All')}
            className={selectedSkill === 'All' ? 'skill-pill selected' : 'skill-pill'}
          >
            All Skills
          </button>
          {SKILLS.map((skill) => (
            <button
              key={skill}
              type="button"
              onClick={() => setSelectedSkill(skill)}
              className={
                selectedSkill === skill ? 'skill-pill selected' : 'skill-pill'
              }
            >
              {skill}
            </button>
          ))}
        </div>
      </BrutalCard>

      {visibleStudents.length === 0 ? (
        <BrutalCard accent="cream">
          <h3>No matching teammates found</h3>
          <p>Try clearing your Sherlock Skills filter or add your own card.</p>
          <div className="btn-row">
            <button
              type="button"
              className="btn"
              onClick={() => {
                setSearchName('');
                setSelectedSkill('All');
              }}
            >
              Reset Filters
            </button>
            <Link to="/profile" className="btn btn-pink">
              Create Identi-Tea
            </Link>
          </div>
        </BrutalCard>
      ) : (
        <div className="grid-2">
          {visibleStudents.map((student, index) => {
            const isMine = student.id === myProfileId;
            const tiltClass = index % 2 === 0 ? 'tilt-left' : 'tilt-right';
            return (
              <article
                key={student.id}
                className={`student-sticker-card bg-${student.accent} ${tiltClass}`}
              >
                <div className="meta-row">
                  <Sticker text={`${student.branch} · ${student.year}`} variant="blue" />
                  {isMine && <Sticker text="MINE!" variant="lime" tilt />}
                </div>
                <h3>{student.name}</h3>
                <div className="skill-chip-list">
                  {student.skills.map((skill) => (
                    <span key={skill} className="skill-chip">
                      {skill}
                    </span>
                  ))}
                </div>
                <p>
                  <strong>Contact:</strong> {student.contact}
                </p>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
