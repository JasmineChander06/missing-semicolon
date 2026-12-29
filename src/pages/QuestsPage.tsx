import { FormEvent, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BrutalCard } from '../components/BrutalCard';
import { Sticker } from '../components/Sticker';
import { Quest } from '../data/islandData';
import { Project, SKILLS, Skill, Student } from '../data/sample';
import {
  JoinRequestRecord,
  VoteRecord,
  addProject,
  castVote,
  getCompletedQuestIds,
  getJoinRequests,
  getMyProfile,
  getProjects,
  getQuests,
  getVotes,
  sendJoinRequest,
  toggleCompletedQuest,
} from '../lib/api';
import { calculateMatchPercent } from '../lib/match';

type DifficultyFilter = 'All' | Quest['difficulty'];
const DIFFICULTIES: DifficultyFilter[] = ['All', 'Starter', 'Mid', 'Boss'];

// The Quest Board for posting projects, Match-o-Meter, votes, and join requests
export function QuestsPage() {
  const [myProfile, setMyProfile] = useState<Student | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [votes, setVotes] = useState<VoteRecord[]>([]);
  const [joinRequests, setJoinRequests] = useState<JoinRequestRecord[]>([]);
  const [joinMessages, setJoinMessages] = useState<Record<string, string>>({});

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [requiredSkills, setRequiredSkills] = useState<Skill[]>([]);
  const [deadline, setDeadline] = useState('');
  const [postedNotice, setPostedNotice] = useState(false);

  const quests = getQuests();
  const [completedIds, setCompletedIds] = useState<string[]>(getCompletedQuestIds);
  const [difficulty, setDifficulty] = useState<DifficultyFilter>('All');

  useEffect(() => {
    getMyProfile().then(setMyProfile);
    getProjects().then(setProjects);
    getVotes().then(setVotes);
    getJoinRequests().then(setJoinRequests);
  }, []);

  function toggleRequiredSkill(skill: Skill) {
    setPostedNotice(false);
    setRequiredSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill],
    );
  }

  async function handlePostProject(event: FormEvent) {
    event.preventDefault();
    if (!myProfile) return;

    const created = await addProject({
      title: title.trim(),
      description: description.trim(),
      requiredSkills,
      deadline,
    });

    setProjects((prev) => [created, ...prev]);
    setTitle('');
    setDescription('');
    setRequiredSkills([]);
    setDeadline('');
    setPostedNotice(true);
  }

  async function handleVote(projectId: string) {
    const created = await castVote(projectId);
    if (created) {
      setVotes((prev) =>
        prev.some((v) => v.id === created.id) ? prev : [...prev, created],
      );
    }
  }

  async function handleJoinSubmit(event: FormEvent, projectId: string) {
    event.preventDefault();
    const msg = (joinMessages[projectId] ?? '').trim();
    if (!msg) return;

    const created = await sendJoinRequest(projectId, msg);
    if (created) {
      setJoinRequests((prev) => [...prev, created]);
      setJoinMessages((prev) => ({ ...prev, [projectId]: '' }));
    }
  }

  function handleToggleQuest(id: string) {
    setCompletedIds(toggleCompletedQuest(id));
  }

  const visibleQuests =
    difficulty === 'All'
      ? quests
      : quests.filter((quest) => quest.difficulty === difficulty);

  const earnedXp = quests
    .filter((q) => completedIds.includes(q.id))
    .reduce((sum, q) => sum + q.xp, 0);

  return (
    <div className="stack">
      <BrutalCard accent="purple">
        <div className="meta-row">
          <h2>The Quest Board</h2>
          <Sticker text={`${projects.length} Open Projects`} variant="lime" tilt />
        </div>
        <p>
          Post a campus project and check your Match-o-Meter score against the
          skills in your Identi-Tea profile.
        </p>

        {myProfile ? (
          <p>
            <strong>Posting as:</strong> {myProfile.name} ({myProfile.branch} ·{' '}
            {myProfile.year})
          </p>
        ) : (
          <div className="btn-row">
            <Sticker
              text="Create Identi-Tea on /profile to post, vote & join!"
              variant="pink"
            />
            <Link to="/profile" className="btn">
              Go to /profile
            </Link>
          </div>
        )}
      </BrutalCard>

      {myProfile && (
        <BrutalCard accent="cream">
          <h3>Post a Project</h3>
          <form onSubmit={handlePostProject}>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label" htmlFor="project-title">
                  Project Title
                </label>
                <input
                  id="project-title"
                  className="input-field"
                  placeholder="e.g. Hostel Laundry Tracker"
                  value={title}
                  onChange={(e) => {
                    setPostedNotice(false);
                    setTitle(e.target.value);
                  }}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="project-deadline">
                  Deadline
                </label>
                <input
                  id="project-deadline"
                  className="input-field"
                  type="date"
                  value={deadline}
                  onChange={(e) => {
                    setPostedNotice(false);
                    setDeadline(e.target.value);
                  }}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="project-desc">
                Description
              </label>
              <textarea
                id="project-desc"
                className="input-field"
                rows={3}
                placeholder="What are you building and who do you need?"
                value={description}
                onChange={(e) => {
                  setPostedNotice(false);
                  setDescription(e.target.value);
                }}
                required
              />
            </div>

            <div className="form-group">
              <span className="form-label">
                Required Skills ({requiredSkills.length} selected)
              </span>
              <div
                className="skill-picker"
                role="group"
                aria-label="Required project skills"
              >
                {SKILLS.map((skill) => {
                  const isSelected = requiredSkills.includes(skill);
                  return (
                    <button
                      key={skill}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => toggleRequiredSkill(skill)}
                      className={isSelected ? 'skill-pill selected' : 'skill-pill'}
                    >
                      {skill}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="btn-row">
              <button type="submit" className="btn btn-pink">
                Post Project
              </button>
              {postedNotice && <Sticker text="Project Posted!" variant="lime" />}
            </div>
          </form>
        </BrutalCard>
      )}

      {/* Project cards with Match-o-Meter, Vote, and JoinRequest */}
      <div className="grid-2">
        {projects.map((project) => {
          const mySkills = myProfile?.skills ?? [];
          const matchPercent = calculateMatchPercent(
            mySkills,
            project.requiredSkills,
          );
          const barClass =
            matchPercent === 0
              ? 'match-bar-fill is-empty'
              : matchPercent === 100
                ? 'match-bar-fill is-full'
                : 'match-bar-fill';
          const isMine = myProfile?.id === project.ownerId;
          const projectVotes = votes.filter((v) => v.projectId === project.id);
          const hasVoted = myProfile
            ? projectVotes.some((v) => v.profileId === myProfile.id)
            : false;
          const hasRequested = myProfile
            ? joinRequests.some(
                (r) => r.projectId === project.id && r.profileId === myProfile.id,
              )
            : false;

          return (
            <BrutalCard key={project.id} accent={project.accent}>
              <div className="meta-row">
                <Sticker text={`Due ${project.deadline}`} variant="blue" />
                {isMine ? (
                  <Sticker text="MY PROJECT" variant="lime" tilt />
                ) : (
                  <Sticker text={`By ${project.ownerName}`} variant="pink" />
                )}
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="skill-chip-list">
                {project.requiredSkills.length === 0 ? (
                  <span className="skill-chip">No specific skills required</span>
                ) : (
                  project.requiredSkills.map((skill) => {
                    const hasSkill = mySkills.includes(skill);
                    return (
                      <span
                        key={skill}
                        className={hasSkill ? 'skill-chip matched' : 'skill-chip'}
                      >
                        {skill}
                      </span>
                    );
                  })
                )}
              </div>

              <div className="match-meter">
                <div className="match-meter-header">
                  <span>Match-o-Meter</span>
                  <span>{matchPercent}%</span>
                </div>
                <div
                  className="match-bar-track"
                  role="progressbar"
                  aria-label={`Match-o-Meter for ${project.title}`}
                  aria-valuenow={matchPercent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className={barClass}
                    style={{ width: `${matchPercent}%` }}
                  />
                </div>
              </div>

              {myProfile && (
                <div className="stack" style={{ gap: '10px', marginTop: '14px' }}>
                  <div className="btn-row">
                    <button
                      type="button"
                      className={hasVoted ? 'btn btn-cream' : 'btn'}
                      disabled={hasVoted}
                      onClick={() => handleVote(project.id)}
                    >
                      {hasVoted
                        ? `Voted (${projectVotes.length})`
                        : `Upvote (${projectVotes.length})`}
                    </button>
                    {hasRequested && <Sticker text="Join Sent!" variant="lime" />}
                  </div>

                  {!hasRequested && !isMine && (
                    <form
                      onSubmit={(e) => handleJoinSubmit(e, project.id)}
                      className="btn-row"
                    >
                      <input
                        className="input-field"
                        style={{ flex: 1, minWidth: '140px' }}
                        placeholder="Quick intro to join..."
                        value={joinMessages[project.id] ?? ''}
                        onChange={(e) =>
                          setJoinMessages((prev) => ({
                            ...prev,
                            [project.id]: e.target.value,
                          }))
                        }
                        required
                      />
                      <button type="submit" className="btn btn-pink">
                        Join
                      </button>
                    </form>
                  )}
                </div>
              )}
            </BrutalCard>
          );
        })}
      </div>

      {/* Island Bug Quests */}
      <BrutalCard accent="pink">
        <div className="meta-row">
          <h2>Island Bug Quests</h2>
          <Sticker text={`${earnedXp} XP Earned`} variant="lime" tilt />
        </div>
        <p>
          Bonus coding challenges across Syntax Cove, Loop Lagoon, and Type
          Volcano.
        </p>
        <div className="btn-row">
          {DIFFICULTIES.map((level) => (
            <button
              key={level}
              type="button"
              onClick={() => setDifficulty(level)}
              className={difficulty === level ? 'btn btn-blue' : 'btn btn-cream'}
            >
              {level}
            </button>
          ))}
        </div>
      </BrutalCard>

      <div className="grid-2">
        {visibleQuests.map((quest) => {
          const isDone = completedIds.includes(quest.id);
          return (
            <BrutalCard key={quest.id} accent={isDone ? 'lime' : 'cream'}>
              <div className="meta-row">
                <Sticker text={quest.difficulty} variant="blue" />
                <Sticker text={`${quest.xp} XP`} variant="pink" />
              </div>
              <h3>{quest.title}</h3>
              <p>
                <strong>Zone:</strong> {quest.zone}
              </p>
              <p>{quest.summary}</p>
              <button
                type="button"
                onClick={() => handleToggleQuest(quest.id)}
                className={isDone ? 'btn btn-cream' : 'btn'}
              >
                {isDone ? 'Completed (Undo)' : 'Mark Complete'}
              </button>
            </BrutalCard>
          );
        })}
      </div>
    </div>
  );
}
