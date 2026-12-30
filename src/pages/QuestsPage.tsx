import { FormEvent, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BrutalCard } from '../components/BrutalCard';
import { Grapevine } from '../components/Grapevine';
import { Sticker } from '../components/Sticker';
import { Project, SKILLS, Skill, Student } from '../data/sample';
import {
  JoinRequestRecord,
  VoteRecord,
  addProject,
  castVote,
  getJoinRequests,
  getMyProfile,
  getProjects,
  getStudents,
  getVotes,
  sendJoinRequest,
} from '../lib/api';
import { formatDeadlineCountdown } from '../lib/countdown';
import { calculateMatchPercent, getGapSkills } from '../lib/match';

// The Quest Board: projects, Knock Knock, Gaposaurus, Applause-o-Tron, Tick-Tock Shock
export function QuestsPage() {
  const [myProfile, setMyProfile] = useState<Student | null>(null);
  const [students, setStudents] = useState<Student[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [votes, setVotes] = useState<VoteRecord[]>([]);
  const [joinRequests, setJoinRequests] = useState<JoinRequestRecord[]>([]);
  const [joinMessages, setJoinMessages] = useState<Record<string, string>>({});
  const [nowMs, setNowMs] = useState(() => Date.now());

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [requiredSkills, setRequiredSkills] = useState<Skill[]>([]);
  const [deadline, setDeadline] = useState('');
  const [postedNotice, setPostedNotice] = useState(false);

  useEffect(() => {
    getMyProfile().then(setMyProfile);
    getStudents().then(setStudents);
    getProjects().then(setProjects);
    getVotes().then(setVotes);
    getJoinRequests().then(setJoinRequests);
  }, []);

  // Update Tick-Tock Shock deadline countdowns every 30 seconds
  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 30000);
    return () => window.clearInterval(id);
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
        prev.some(
          (v) =>
            v.projectId === created.projectId && v.profileId === created.profileId,
        )
          ? prev
          : [...prev, created],
      );
    }
  }

  async function handleJoinSubmit(event: FormEvent, projectId: string) {
    event.preventDefault();
    const msg = (joinMessages[projectId] ?? '').trim();
    if (!msg) return;

    const created = await sendJoinRequest(projectId, msg);
    if (created) {
      setJoinRequests((prev) =>
        prev.some(
          (r) =>
            r.projectId === created.projectId && r.profileId === created.profileId,
        )
          ? prev
          : [...prev, created],
      );
      setJoinMessages((prev) => ({ ...prev, [projectId]: '' }));
    }
  }

  const studentsById = new Map(students.map((s) => [s.id, s]));

  return (
    <div className="stack">
      <Grapevine projects={projects} />

      <BrutalCard accent="purple">
        <div className="meta-row">
          <h2>The Quest Board</h2>
          <Sticker text={`${projects.length} Open Projects`} variant="lime" tilt />
        </div>
        <p>
          Post a campus project, check your Match-o-Meter and Gaposaurus skill
          gaps, applaud favorites, and Knock Knock to join.
        </p>

        {myProfile ? (
          <p>
            <strong>Posting as:</strong> {myProfile.name} ({myProfile.branch} ·{' '}
            {myProfile.year})
          </p>
        ) : (
          <div className="btn-row">
            <Sticker
              text="Create Identi-Tea on /profile to post, applaud & knock!"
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

      {/* Project cards */}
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

          const uniqueVoterIds = new Set(
            votes.filter((v) => v.projectId === project.id).map((v) => v.profileId),
          );
          const voteCount = uniqueVoterIds.size;
          const hasVoted = myProfile ? uniqueVoterIds.has(myProfile.id) : false;

          const seenKnockers = new Set<string>();
          const projectKnocks = joinRequests.filter((r) => {
            if (r.projectId !== project.id || seenKnockers.has(r.profileId)) {
              return false;
            }
            seenKnockers.add(r.profileId);
            return true;
          });
          const hasRequested = myProfile
            ? seenKnockers.has(myProfile.id)
            : false;

          const ownerSkills = studentsById.get(project.ownerId)?.skills ?? [];
          const knockerSkillLists = projectKnocks.map(
            (req) => studentsById.get(req.profileId)?.skills ?? [],
          );
          const gapSkills = getGapSkills(
            project.requiredSkills,
            ownerSkills,
            knockerSkillLists,
          );

          const countdown = formatDeadlineCountdown(project.deadline, nowMs);

          return (
            <BrutalCard key={project.id} accent={project.accent}>
              <div className="meta-row">
                <Sticker
                  text={`Tick-Tock Shock: ${countdown.label}`}
                  variant={countdown.isUrgent ? 'pink' : 'blue'}
                />
                {isMine ? (
                  <Sticker text="MY PROJECT" variant="lime" tilt />
                ) : (
                  <Sticker text={`By ${project.ownerName}`} variant="pink" />
                )}
              </div>

              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <p className="deadline-note">
                <strong>Deadline:</strong> {project.deadline}
              </p>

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

              <div className="quest-subbox">
                <div className="quest-subbox-title">
                  Gaposaurus (Uncovered Skills)
                </div>
                {project.requiredSkills.length === 0 ? (
                  <p className="quest-subbox-note">No required skills listed.</p>
                ) : gapSkills.length === 0 ? (
                  <Sticker text="All skills covered!" variant="lime" />
                ) : (
                  <div className="skill-chip-list">
                    {gapSkills.map((skill) => (
                      <span key={skill} className="skill-chip gap-chip">
                        Needs {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="quest-subbox">
                <div className="meta-row" style={{ marginBottom: 0 }}>
                  <span className="quest-subbox-title">Applause-o-Tron</span>
                  {myProfile ? (
                    <button
                      type="button"
                      className={hasVoted ? 'btn btn-cream' : 'btn'}
                      disabled={hasVoted}
                      onClick={() => handleVote(project.id)}
                    >
                      {hasVoted
                        ? `Applauded (${voteCount})`
                        : `Applaud (${voteCount})`}
                    </button>
                  ) : (
                    <Sticker text={`${voteCount} Applause`} variant="lime" />
                  )}
                </div>
              </div>

              <div className="quest-subbox">
                <div className="meta-row">
                  <span className="quest-subbox-title">
                    Knock Knock ({projectKnocks.length})
                  </span>
                  {isMine && (
                    <span className="quest-subbox-note">Your project</span>
                  )}
                  {!isMine && hasRequested && (
                    <Sticker text="Knocked!" variant="lime" />
                  )}
                </div>

                {myProfile && !isMine && !hasRequested && (
                  <form
                    onSubmit={(e) => handleJoinSubmit(e, project.id)}
                    className="btn-row"
                    style={{ marginBottom: '10px' }}
                  >
                    <input
                      className="input-field"
                      style={{ flex: 1, minWidth: '140px' }}
                      placeholder="Quick pitch to join..."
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
                      Knock Knock
                    </button>
                  </form>
                )}

                {projectKnocks.length === 0 ? (
                  <p className="quest-subbox-note">
                    No join requests yet. Be the first to knock!
                  </p>
                ) : (
                  <ul className="knock-list">
                    {projectKnocks.map((req) => {
                      const knocker = studentsById.get(req.profileId);
                      return (
                        <li key={req.id} className="knock-item">
                          <strong>{knocker?.name ?? 'Explorer'}:</strong>{' '}
                          {req.message}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </BrutalCard>
          );
        })}
      </div>
    </div>
  );
}
