/**
 * What a proficiency grant is over. Skills and languages are the system's
 * skills and languages; weapons, armor and tools come from the system's
 * weapon-proficiencies, armor-proficiencies and tool-proficiencies lists.
 */
export type ProficiencyCategory = "skill" | "weapon" | "armor" | "tool" | "language";

/**
 * A skill or list item a grant offers, as returned by the API.
 */
export interface ProficiencyOptionType {
  id: string;
  name: string;
  description?: string;
}

/**
 * Categories a grant can give expertise in (double proficiency bonus)
 */
export type ExpertiseCategory = Extract<ProficiencyCategory, "skill" | "tool">;

/**
 * Proficiency in every one of options (at least one).
 * e.g. Dwarf: Light Armor and Medium Armor
 */
export interface FixedProficiencyGrant<Option> {
  category: ProficiencyCategory;
  type: "fixed";
  options: Option[];
  // Expertise in the options instead (skill and tool grants only)
  expertise?: boolean;
}

/**
 * Proficiency in `count` of options, chosen by the player. No options means
 * any of the category: "one skill of your choice" (Human: Skillful).
 * With options, count is less than their number:
 * "Insight, Perception or Survival" (Elf: Keen Senses).
 * A tool choice can offer a tool group instead of options:
 * "Choose 3 Musical Instruments", and a language choice a language
 * category: "Choose 2 Standard languages".
 */
export interface ChoiceProficiencyGrant<Option> {
  category: ProficiencyCategory;
  type: "choice";
  count: number;
  options: Option[];
  // Choose from a group instead of options (choices with no options): a
  // tool-groups item for tools, a language-categories item for languages
  group?: Option;
  // Expertise in the chosen ones (skill and tool grants only). With no
  // options or group: choose from those the character is already proficient
  // in (2024 Rogue, Bard)
  expertise?: boolean;
}

/**
 * A grant of proficiencies, shared by everything that grants them
 * (race traits, roles, subroles, features, feats and the system's starting
 * languages). Options are ids in requests and
 * populated in responses.
 */
export type ProficiencyGrant<Option> =
  | FixedProficiencyGrant<Option>
  | ChoiceProficiencyGrant<Option>;

export type ProficiencyGrantInput = ProficiencyGrant<string>;
export type ProficiencyGrantType = ProficiencyGrant<ProficiencyOptionType>;
