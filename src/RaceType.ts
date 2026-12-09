import { TraitType } from './TraitType';
import { DownloadableFileType } from './DownloadableFileType';
import { SystemListItemType } from './SystemListItemType';
import { ProficiencyGrantInput, ProficiencyGrantType } from './ProficiencyGrant';

/**
 * Scalar fields shared by every Race representation
 * (request payloads, API responses and the database document).
 * Reference fields live on RaceInput / RaceType.
 *
 * Flavour such as age, alignment or languages isn't mechanics; it goes in
 * lore sections. Ability score bonuses are not part of a race; they will
 * belong to a future Background entity.
 */
export interface RaceFields {
  name: string;
  introduction?: string;
  speedWalking?: number;
  speedFlying?: number;
  speedSwimming?: number;
  speedClimbing?: number;
  speedBurrowing?: number;
  features_description?: string;
  images?: Array<{
    imageId: string;
    orderby: number;
  }>;
  backgroundImageId?: string | null;
  characterSheets?: DownloadableFileType[];
}

/**
 * A titled rich-text lore section (Appearance, Culture, Age, Naming, ...),
 * shown after the race's traits. Sections are listed in order (0, 1, 2, ...).
 */
export interface RaceLoreSectionType {
  id: string; // Stable across edits
  title: string; // 1-80 characters
  body: string; // Rich text HTML
  order: number;
}

/**
 * A lore section in a request. Sections with an id keep it; sections without
 * one are new. The API sorts by order and renumbers from 0.
 */
export interface RaceLoreSectionInput {
  id?: string;
  title: string;
  body?: string;
  order: number;
}

/**
 * A race's size: one or more choices from the system's sizes list
 * ("Medium or Small, chosen when you pick this species"), plus optional text.
 * No options means the race doesn't state a size (a variant then uses its parent's).
 */
export interface RaceSizeInput {
  options: string[]; // Size item ids
  description?: string;
}

export interface RaceSizeType {
  options: SystemListItemType[]; // Smallest to largest, in the list's order
  description?: string;
}

/**
 * How often a trait can be used before it recharges. amount is a fixed number
 * of uses, or 'proficiencyBonus' for "a number of times equal to your
 * Proficiency Bonus".
 */
export type TraitUsesAmount = number | "proficiencyBonus";
export type TraitRecharge = "shortRest" | "longRest";

export interface TraitUses {
  amount: TraitUsesAmount;
  recharge: TraitRecharge;
}

/**
 * The mechanics of one trait on one race. The same trait can be gained at a
 * different level, or with different uses, on another race.
 */
export interface RaceTraitLink {
  level?: number; // Character level the trait is gained at (none = from level 1)
  uses?: TraitUses; // None = no limit on uses
}

export interface RaceTraitInput extends RaceTraitLink {
  trait: string; // Trait id
  proficiencies?: ProficiencyGrantInput[]; // What the trait grants on this race
}

export interface RaceTraitType extends RaceTraitLink {
  trait: TraitType;
  proficiencies: ProficiencyGrantType[];
}

/**
 * A sense a race has. The sense itself (name and rules) is shared, from the
 * system's sense-types list; the range and note belong to the race
 * (Elf: Darkvision 60 ft; Drow: Darkvision 120 ft).
 */
export interface RaceSenseLink {
  range: number; // Feet
  note?: string; // Plain text, e.g. "only in dim light"
}

export interface RaceSenseInput extends RaceSenseLink {
  sense: string; // Sense item id
}

export interface RaceSenseType extends RaceSenseLink {
  sense: SystemListItemType;
}

/**
 * Damage a race resists, is immune to, or is vulnerable to. The damage type
 * comes from the system's damage-types list; the note belongs to the race
 * (Tiefling: resistance to Fire). A damage type appears in at most one of a
 * race's resistances, immunities and vulnerabilities.
 */
export interface RaceDamageDefenseInput {
  damageType: string; // Damage type item id
  note?: string; // Plain text, e.g. "from nonmagical attacks"
}

export interface RaceDamageDefenseType {
  damageType: SystemListItemType;
  note?: string;
}

/**
 * A condition a race has advantage against (on saving throws to avoid or end
 * it) or is immune to. The condition, with its rules, comes from the system's
 * conditions list. A condition appears in at most one of a race's
 * conditionAdvantages and conditionImmunities.
 */
export interface RaceConditionDefenseInput {
  condition: string; // Condition item id
  note?: string; // Plain text
}

export interface RaceConditionDefenseType {
  condition: SystemListItemType;
  note?: string;
}

/**
 * Race request payload (create / update).
 * References are sent as ids. The system always comes from the URL.
 */
export interface RaceInput extends RaceFields {
  // Item id from the system's creature-types list. Defaults to the parent
  // race's creature type for a subrace, otherwise the system's Humanoid item.
  creatureType?: string;
  // Item ids from the system's sizes list
  size?: RaceSizeInput;
  // Trait links in display order (array position is the order)
  traits?: RaceTraitInput[];
  // Senses in display order, each from the system's sense-types list, once
  senses?: RaceSenseInput[];
  // Damage defenses, each from the system's damage-types list
  resistances?: RaceDamageDefenseInput[];
  immunities?: RaceDamageDefenseInput[];
  vulnerabilities?: RaceDamageDefenseInput[];
  // Condition defenses, each from the system's conditions list
  conditionAdvantages?: RaceConditionDefenseInput[];
  conditionImmunities?: RaceConditionDefenseInput[];
  // Lore sections, at most 20
  lore?: RaceLoreSectionInput[];
  // Makes this race a subrace of another race in the same system. Subraces are
  // one level deep: the parent can't be a subrace, and a race with subraces
  // can't become one.
  parentRace?: string | null;
  // Ids of the parent's traits this subrace doesn't show (subraces only)
  hiddenParentTraits?: string[];
}

/**
 * Minimal reference to a race: a subrace's parent, or a race's subraces.
 */
export interface RaceSummaryType {
  id: string;
  name: string;
  slug: string;
}

/**
 * Race as returned by the API, with references populated.
 *
 * A subrace's own fields are returned as stored. Where it leaves a field
 * empty, it shows the parent's value; its traits are the parent's traits
 * (minus hiddenParentTraits) followed by its own. Defenses are inherited as
 * groups: a subrace with no damage defenses (resistances, immunities and
 * vulnerabilities) shows its parent's, and likewise for condition defenses.
 * A subrace with no lore sections shows its parent's.
 */
export interface RaceType extends RaceFields {
  id: string;
  slug: string;
  system: string;
  creatureType: SystemListItemType;
  size: RaceSizeType;
  traits: RaceTraitType[];
  senses: RaceSenseType[];
  resistances: RaceDamageDefenseType[];
  immunities: RaceDamageDefenseType[];
  vulnerabilities: RaceDamageDefenseType[];
  conditionAdvantages: RaceConditionDefenseType[];
  conditionImmunities: RaceConditionDefenseType[];
  lore: RaceLoreSectionType[]; // In order
  parentRace: RaceSummaryType | null;
  hiddenParentTraits: string[]; // Trait ids
  subraces: RaceSummaryType[]; // Sorted by name; empty for a subrace
  createdAt?: string;
  updatedAt?: string;
}
