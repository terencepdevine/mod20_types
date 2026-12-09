import { AbilityType } from './AbilityType';

/**
 * Skill request payload. relatedAbility is an Ability id.
 */
export interface SkillInput {
  id?: string;
  name: string;
  description?: string;
  relatedAbility?: string | null;
}

/**
 * Skill as returned by the API, with relatedAbility populated.
 */
export interface SkillType {
  id: string;
  name: string;
  description?: string;
  relatedAbility?: Pick<AbilityType, 'id' | 'name'> | null;
  system?: string;
}
