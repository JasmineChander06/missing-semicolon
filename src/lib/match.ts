import { Skill } from '../data/sample';

// Return rounded percentage of required skills a student has (0 if none required)
export function calculateMatchPercent(
  studentSkills: Skill[],
  requiredSkills: Skill[],
): number {
  if (requiredSkills.length === 0) {
    return 0;
  }

  const owned = new Set(studentSkills);
  const matched = requiredSkills.filter((skill) => owned.has(skill)).length;
  return Math.round((matched / requiredSkills.length) * 100);
}

// Return required skills not yet covered by the owner or people who knocked
export function getGapSkills(
  requiredSkills: Skill[],
  ownerSkills: Skill[],
  knockerSkillLists: Skill[][],
): Skill[] {
  const covered = new Set<Skill>(ownerSkills);
  for (const list of knockerSkillLists) {
    for (const skill of list) {
      covered.add(skill);
    }
  }
  return requiredSkills.filter((skill) => !covered.has(skill));
}
