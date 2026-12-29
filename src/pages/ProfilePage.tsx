import { FormEvent, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BrutalCard } from '../components/BrutalCard';
import { Sticker } from '../components/Sticker';
import { BRANCHES, SKILLS, Skill, Student, YEARS } from '../data/sample';
import {
  getCompletedQuestIds,
  getMyProfile,
  getQuests,
  saveMyProfile,
} from '../lib/api';

// Identi-Tea profile creator/editor backed by Amplify Data or localStorage
export function ProfilePage() {
  const [savedProfile, setSavedProfile] = useState<Student | null>(null);
  const [name, setName] = useState('');
  const [branch, setBranch] = useState<string>(BRANCHES[0]);
  const [year, setYear] = useState<string>(YEARS[0]);
  const [skills, setSkills] = useState<Skill[]>(['React']);
  const [contact, setContact] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    getMyProfile().then((profile) => {
      if (profile) {
        setSavedProfile(profile);
        setName(profile.name);
        setBranch(profile.branch);
        setYear(profile.year);
        setSkills(profile.skills.length > 0 ? profile.skills : ['React']);
        setContact(profile.contact);
      }
    });
  }, []);

  const quests = getQuests();
  const completedIds = getCompletedQuestIds();
  const totalXp = quests
    .filter((q) => completedIds.includes(q.id))
    .reduce((sum, q) => sum + q.xp, 0);
  const maxXp = quests.reduce((sum, q) => sum + q.xp, 0);

  function toggleSkill(skill: Skill) {
    setSavedNotice(false);
    setErrorMsg('');
    setSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill],
    );
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (skills.length === 0) {
      setErrorMsg('Pick at least one skill from the list.');
      return;
    }

    const updated = await saveMyProfile({
      name: name.trim(),
      branch,
      year,
      skills,
      contact: contact.trim(),
    });
    setSavedProfile(updated);
    setErrorMsg('');
    setSavedNotice(true);
  }

  return (
    <div className="stack">
      <BrutalCard accent="blue">
        <div className="meta-row">
          <h2>Identi-Tea</h2>
          <div className="btn-row">
            <Sticker
              text={savedProfile ? 'My Profile Saved' : 'New Explorer'}
              variant="lime"
              tilt
            />
            <Sticker text={`${totalXp} / ${maxXp} XP`} variant="pink" />
          </div>
        </div>

        {savedProfile ? (
          <div>
            <p>
              <strong>{savedProfile.name}</strong> · {savedProfile.branch} ·{' '}
              {savedProfile.year}
            </p>
            <div className="skill-chip-list">
              {savedProfile.skills.map((skill) => (
                <span key={skill} className="skill-chip">
                  {skill}
                </span>
              ))}
            </div>
            <p>
              <strong>Contact:</strong> {savedProfile.contact}
            </p>
            <Link to="/students" className="btn">
              Find Me on /students
            </Link>
          </div>
        ) : (
          <p>
            Brew your Identi-Tea card below so your team can spot your skills
            on the island.
          </p>
        )}
      </BrutalCard>

      <BrutalCard accent="cream">
        <h3>{savedProfile ? 'Update My Identi-Tea' : 'Create My Identi-Tea'}</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="identitea-name">
              Name
            </label>
            <input
              id="identitea-name"
              className="input-field"
              placeholder="e.g. Priya Verma"
              value={name}
              onChange={(e) => {
                setSavedNotice(false);
                setName(e.target.value);
              }}
              required
            />
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label className="form-label" htmlFor="identitea-branch">
                Branch
              </label>
              <select
                id="identitea-branch"
                className="input-field"
                value={branch}
                onChange={(e) => {
                  setSavedNotice(false);
                  setBranch(e.target.value);
                }}
              >
                {BRANCHES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="identitea-year">
                Year
              </label>
              <select
                id="identitea-year"
                className="input-field"
                value={year}
                onChange={(e) => {
                  setSavedNotice(false);
                  setYear(e.target.value);
                }}
              >
                {YEARS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <span className="form-label">
              Skills ({skills.length}/15 selected)
            </span>
            <div className="skill-picker" role="group" aria-label="Select skills">
              {SKILLS.map((skill) => {
                const isSelected = skills.includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => toggleSkill(skill)}
                    className={isSelected ? 'skill-pill selected' : 'skill-pill'}
                  >
                    {skill}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="identitea-contact">
              Contact
            </label>
            <input
              id="identitea-contact"
              className="input-field"
              placeholder="e.g. priya@iiitkota.ac.in or @discord"
              value={contact}
              onChange={(e) => {
                setSavedNotice(false);
                setContact(e.target.value);
              }}
              required
            />
          </div>

          {errorMsg && (
            <p>
              <strong>{errorMsg}</strong>
            </p>
          )}

          <div className="btn-row">
            <button type="submit" className="btn btn-pink">
              Save Identi-Tea
            </button>
            {savedNotice && <Sticker text="Saved!" variant="lime" />}
          </div>
        </form>
      </BrutalCard>
    </div>
  );
}
