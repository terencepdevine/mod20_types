import { AbilityType } from "./AbilityType";
import { SkillType } from "./SkillType";
import { LanguageType } from "./LanguageType";

/**
 * Whether characters can take levels in more than one role, and the ability
 * score a role's multiclass prerequisites need (13 in 5e)
 */
export interface SystemMulticlassing {
  enabled: boolean;
  minimumScore: number; // A whole number from 1 to 30
}

/**
 * Gameplay mechanics and rules configuration
 * Contains core game systems, abilities, skills, and optional subsystems
 */
export interface SystemGameplay {
  // Maximum character level for this system, 1 to 100 (e.g. 5 for a horror
  // game, 20 for D&D 5e). Always present: a new system starts at 20.
  // Everything gained at a level must stay within it.
  maxLevel: number;

  // Proficiency bonus by level, indexed by level - 1: one whole number from
  // 0 to 20 per level, so its length is maxLevel. Always present: the API
  // defaults it to the 5e progression (+2 at levels 1-4 up to +6 at 17-20,
  // then +6 for every level past 20). When maxLevel changes it is padded with
  // its last value or trimmed.
  proficiencyBonus: number[];

  // The ability whose modifier adds to hit points (Constitution in 5e).
  // Always present; null when the system has none. Saved as an ability id.
  hitPointAbility: AbilityType | null;

  // Multiclassing rules. Always present: on, with a minimum score of 13, by
  // default.
  multiclassing: SystemMulticlassing;

  // Core abilities used in this system (e.g., Strength, Dexterity, Constitution)
  abilities?: AbilityType[];

  // Available skills for characters (e.g., Acrobatics, Athletics, Stealth)
  skills?: SkillType[];

  // Available languages in this system (e.g., Common, Elvish, Dwarvish)
  languages?: LanguageType[];

  // TODO: Add additional gameplay systems
  // - Combat rules
  // - Magic system
  // - Equipment/inventory rules
  // - Dice mechanics
}
