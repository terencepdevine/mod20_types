import { MentalSystem } from "./MentalSystem";
import { AbilityType } from "./AbilityType";
import { SkillType } from "./SkillType";
import { LanguageType } from "./LanguageType";

/**
 * Gameplay mechanics and rules configuration
 * Contains core game systems, abilities, skills, and optional subsystems
 */
export interface SystemGameplay {
  // Maximum character level for this system (e.g., 20 for D&D 5e).
  // Always present: the API defaults it to 20.
  maxLevel: number;

  // Proficiency bonus progression by level (array indexed by level-1)
  // E.g., [2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,6,6,6,6,6] for D&D 5e levels 1-20
  // Roles can override this with their own progression if needed
  proficiencyBonus?: number[];

  // Core abilities used in this system (e.g., Strength, Dexterity, Constitution)
  abilities?: AbilityType[];

  // Available skills for characters (e.g., Acrobatics, Athletics, Stealth)
  skills?: SkillType[];

  // Available languages in this system (e.g., Common, Elvish, Dwarvish)
  languages?: LanguageType[];

  // Optional mental/resilience subsystem
  mentalSystem?: MentalSystem;

  // TODO: Add additional gameplay systems
  // - Combat rules
  // - Magic system
  // - Equipment/inventory rules
  // - Dice mechanics
}
