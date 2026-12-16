import { AbilityType } from './AbilityType';

/**
 * One skill in a save request (PUT /systems/:systemSlug/skills). Skills with
 * an id are updated, skills without one are created, and existing skills left
 * out are deleted (unless a race trait or role uses them). Order comes from
 * the list position. relatedAbility is an id of one of the system's abilities.
 */
export interface SkillInput {
  id?: string;
  name: string;
  description?: string; // Rich text HTML
  relatedAbility?: string | null;
}

/**
 * Request body for saving a system's skills.
 */
export interface SkillListInput {
  items: SkillInput[];
}

/**
 * Skill as returned by the API, with relatedAbility populated.
 */
export interface SkillType {
  id: string;
  name: string;
  description?: string;
  relatedAbility?: Pick<AbilityType, 'id' | 'name' | 'abbr'> | null;
  system: string;
  order: number;
}
