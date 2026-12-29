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
