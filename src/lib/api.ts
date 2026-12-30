import { Amplify } from 'aws-amplify';
import { generateClient } from 'aws-amplify/data';
import type { Schema } from '../../amplify/data/resource';
import { ISLAND_ZONES, IslandZone, QUESTS, Quest } from '../data/islandData';
import {
  CardAccent,
  Project,
  SAMPLE_PROJECTS,
  SAMPLE_STUDENTS,
  SKILLS,
  Skill,
  Student,
} from '../data/sample';

// localStorage keys for fallback and remembering my profile ID
const STUDENTS_KEY = 'tms_students_v1';
const MY_PROFILE_ID_KEY = 'tms_my_profile_id_v1';
const PROJECTS_KEY = 'tms_projects_v1';
const VOTES_KEY = 'tms_votes_v1';
const JOIN_REQUESTS_KEY = 'tms_join_requests_v1';
const QUESTS_KEY = 'tms_completed_quests';

const ACCENTS: CardAccent[] = ['lime', 'pink', 'blue', 'cream'];
const VALID_SKILLS = new Set<string>(SKILLS);

// Load amplify_outputs.json optionally via import.meta.glob so builds work without it
const outputsModules = import.meta.glob('/amplify_outputs.json', {
  eager: true,
}) as Record<string, { default?: unknown } | unknown>;

const rawOutputModule = outputsModules['/amplify_outputs.json'];
const amplifyOutputs =
  rawOutputModule &&
  typeof rawOutputModule === 'object' &&
  'default' in rawOutputModule
    ? rawOutputModule.default
    : rawOutputModule;

let dataClient: ReturnType<typeof generateClient<Schema>> | null = null;
if (amplifyOutputs) {
  Amplify.configure(amplifyOutputs as Parameters<typeof Amplify.configure>[0]);
  dataClient = generateClient<Schema>();
}

export interface ProfileInput {
  name: string;
  branch: string;
  year: string;
  skills: Skill[];
  contact: string;
}

export interface ProjectInput {
  title: string;
  description: string;
  requiredSkills: Skill[];
  deadline: string;
}

export interface VoteRecord {
  id: string;
  projectId: string;
  profileId: string;
}

export interface JoinRequestRecord {
  id: string;
  projectId: string;
  profileId: string;
  message: string;
}

function asText(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value : fallback;
}

function toSkillList(items: unknown): Skill[] {
  if (!Array.isArray(items)) return [];
  return items.filter(
    (item): item is Skill => typeof item === 'string' && VALID_SKILLS.has(item),
  );
}

function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw) as T;
  } catch {
    // Ignore malformed localStorage data
  }
  localStorage.setItem(key, JSON.stringify(fallback));
  return fallback;
}

function writeLocal<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

// Remember which profile belongs to this browser
export function getMyProfileId(): string | null {
  try {
    return localStorage.getItem(MY_PROFILE_ID_KEY);
  } catch {
    return null;
  }
}

export function isAmplifyConfigured(): boolean {
  return dataClient !== null;
}

// Fetch all student profiles (Amplify Data when configured, else localStorage)
export async function getStudents(): Promise<Student[]> {
  if (dataClient) {
    try {
      const { data } = await dataClient.models.Profile.list({
        authMode: 'apiKey',
      });
      return data.map((item, idx) => ({
        id: item.id,
        name: asText(item.name),
        branch: asText(item.branch),
        year: asText(item.year),
        skills: toSkillList(item.skills),
        contact: asText(item.contact),
        accent: ACCENTS[idx % ACCENTS.length],
      }));
    } catch {
      // Fall back to localStorage if remote request fails
    }
  }
  return readLocal<Student[]>(STUDENTS_KEY, SAMPLE_STUDENTS);
}

export async function getMyProfile(): Promise<Student | null> {
  const myId = getMyProfileId();
  if (!myId) return null;
  const students = await getStudents();
  return students.find((student) => student.id === myId) ?? null;
}

// Create my profile (Amplify supports create & read only, so we store latest ID)
export async function saveMyProfile(input: ProfileInput): Promise<Student> {
  if (dataClient) {
    try {
      const { data } = await dataClient.models.Profile.create(
        {
          name: input.name,
          branch: input.branch,
          year: input.year,
          skills: input.skills,
          contact: input.contact,
        },
        { authMode: 'apiKey' },
      );
      if (data) {
        localStorage.setItem(MY_PROFILE_ID_KEY, data.id);
        return {
          id: data.id,
          name: asText(data.name, input.name),
          branch: asText(data.branch, input.branch),
          year: asText(data.year, input.year),
          skills: toSkillList(data.skills),
          contact: asText(data.contact, input.contact),
          accent: 'lime',
        };
      }
    } catch {
      // Fall back to localStorage
    }
  }

  const students = readLocal<Student[]>(STUDENTS_KEY, SAMPLE_STUDENTS);
  const existingId = getMyProfileId();
  const existingIndex = existingId
    ? students.findIndex((s) => s.id === existingId)
    : -1;

  if (existingIndex >= 0) {
    const updated: Student = { ...students[existingIndex], ...input };
    const next = [...students];
    next[existingIndex] = updated;
    writeLocal(STUDENTS_KEY, next);
    return updated;
  }

  const newId = `me-${Date.now()}`;
  const created: Student = {
    id: newId,
    ...input,
    accent: ACCENTS[students.length % ACCENTS.length],
  };
  writeLocal(STUDENTS_KEY, [created, ...students]);
  localStorage.setItem(MY_PROFILE_ID_KEY, newId);
  return created;
}

// Fetch all Quest Board projects
export async function getProjects(): Promise<Project[]> {
  if (dataClient) {
    try {
      const { data } = await dataClient.models.Project.list({
        authMode: 'apiKey',
      });
      const sorted = [...data].sort((a, b) =>
        asText(b.createdAt).localeCompare(asText(a.createdAt)),
      );
      return sorted.map((item, idx) => ({
        id: item.id,
        title: asText(item.title),
        description: asText(item.description),
        requiredSkills: toSkillList(item.requiredSkills),
        deadline: asText(item.deadline),
        ownerId: asText(item.ownerId),
        ownerName: asText(item.ownerName, 'Island Builder'),
        accent: ACCENTS[idx % ACCENTS.length],
      }));
    } catch {
      // Fall back to localStorage
    }
  }
  return readLocal<Project[]>(PROJECTS_KEY, SAMPLE_PROJECTS);
}

// Post a new project with my profile as owner
export async function addProject(input: ProjectInput): Promise<Project> {
  const owner = await getMyProfile();
  if (!owner) {
    throw new Error('Create your Identi-Tea profile on /profile first.');
  }

  if (dataClient) {
    try {
      const { data } = await dataClient.models.Project.create(
        {
          title: input.title,
          description: input.description,
          requiredSkills: input.requiredSkills,
          deadline: input.deadline,
          ownerId: owner.id,
          ownerName: owner.name,
        },
        { authMode: 'apiKey' },
      );
      if (data) {
        return {
          id: data.id,
          title: asText(data.title, input.title),
          description: asText(data.description, input.description),
          requiredSkills: toSkillList(data.requiredSkills),
          deadline: asText(data.deadline, input.deadline),
          ownerId: asText(data.ownerId, owner.id),
          ownerName: asText(data.ownerName, owner.name),
          accent: 'pink',
        };
      }
    } catch {
      // Fall back to localStorage
    }
  }

  const projects = readLocal<Project[]>(PROJECTS_KEY, SAMPLE_PROJECTS);
  const created: Project = {
    id: `proj-${Date.now()}`,
    ...input,
    ownerId: owner.id,
    ownerName: owner.name,
    accent: ACCENTS[projects.length % ACCENTS.length],
  };
  writeLocal(PROJECTS_KEY, [created, ...projects]);
  return created;
}

// Read votes across projects
export async function getVotes(): Promise<VoteRecord[]> {
  if (dataClient) {
    try {
      const { data } = await dataClient.models.Vote.list({ authMode: 'apiKey' });
      return data.map((v) => ({
        id: v.id,
        projectId: asText(v.projectId),
        profileId: asText(v.profileId),
      }));
    } catch {
      // Fall back to localStorage
    }
  }
  return readLocal<VoteRecord[]>(VOTES_KEY, []);
}

// Create a vote record for my profile (one vote per profile per project)
export async function castVote(projectId: string): Promise<VoteRecord | null> {
  const myId = getMyProfileId();
  if (!myId) return null;

  const existingVotes = await getVotes();
  const alreadyVoted = existingVotes.find(
    (v) => v.projectId === projectId && v.profileId === myId,
  );
  if (alreadyVoted) return alreadyVoted;

  if (dataClient) {
    try {
      const { data } = await dataClient.models.Vote.create(
        { projectId, profileId: myId },
        { authMode: 'apiKey' },
      );
      if (data) {
        return {
          id: data.id,
          projectId: asText(data.projectId, projectId),
          profileId: asText(data.profileId, myId),
        };
      }
    } catch {
      // Fall back to localStorage
    }
  }

  const votes = readLocal<VoteRecord[]>(VOTES_KEY, []);
  const created: VoteRecord = {
    id: `vote-${Date.now()}`,
    projectId,
    profileId: myId,
  };
  writeLocal(VOTES_KEY, [...votes, created]);
  return created;
}

// Read join requests across projects
export async function getJoinRequests(): Promise<JoinRequestRecord[]> {
  if (dataClient) {
    try {
      const { data } = await dataClient.models.JoinRequest.list({
        authMode: 'apiKey',
      });
      return data.map((req) => ({
        id: req.id,
        projectId: asText(req.projectId),
        profileId: asText(req.profileId),
        message: asText(req.message),
      }));
    } catch {
      // Fall back to localStorage
    }
  }
  return readLocal<JoinRequestRecord[]>(JOIN_REQUESTS_KEY, []);
}

// Create a join request for a project (no requests to own project, no repeats)
export async function sendJoinRequest(
  projectId: string,
  message: string,
): Promise<JoinRequestRecord | null> {
  const myId = getMyProfileId();
  if (!myId) return null;

  const projects = await getProjects();
  const target = projects.find((p) => p.id === projectId);
  if (target && target.ownerId === myId) {
    return null;
  }

  const existingRequests = await getJoinRequests();
  const alreadyRequested = existingRequests.find(
    (r) => r.projectId === projectId && r.profileId === myId,
  );
  if (alreadyRequested) return alreadyRequested;

  if (dataClient) {
    try {
      const { data } = await dataClient.models.JoinRequest.create(
        { projectId, profileId: myId, message },
        { authMode: 'apiKey' },
      );
      if (data) {
        return {
          id: data.id,
          projectId: asText(data.projectId, projectId),
          profileId: asText(data.profileId, myId),
          message: asText(data.message, message),
        };
      }
    } catch {
      // Fall back to localStorage
    }
  }

  const requests = readLocal<JoinRequestRecord[]>(JOIN_REQUESTS_KEY, []);
  const created: JoinRequestRecord = {
    id: `req-${Date.now()}`,
    projectId,
    profileId: myId,
    message,
  };
  writeLocal(JOIN_REQUESTS_KEY, [...requests, created]);
  return created;
}

// Static island zones & bug quests helpers
export function getIslandZones(): IslandZone[] {
  return ISLAND_ZONES;
}

export function getQuests(): Quest[] {
  return QUESTS;
}

export function getCompletedQuestIds(): string[] {
  return readLocal<string[]>(QUESTS_KEY, ['q1']);
}

export function toggleCompletedQuest(id: string): string[] {
  const current = getCompletedQuestIds();
  const next = current.includes(id)
    ? current.filter((item) => item !== id)
    : [...current, id];
  writeLocal(QUESTS_KEY, next);
  return next;
}
