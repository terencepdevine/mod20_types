import { GalleryImage, MediaImage } from './MediaType';
import { TraitType } from './TraitType';
import { DownloadableFileType } from './DownloadableFileType';
import { SystemListItemType } from './SystemListItemType';
import { ListItemRef } from './ListQuery';
import { ProficiencyGrantInput, ProficiencyGrantType } from './ProficiencyGrant';
import { FeatGrantInput, FeatGrantType } from './FeatGrant';
import { PowerGrantInput, PowerGrantType } from './PowerGrant';
import { AbilityType } from './AbilityType';
import { FeatureChoiceInput, FeatureChoiceType, FeatureUsesInput, FeatureUsesType } from './FeatureType';

/**
 * Scalar fields shared by every Race representation
 * (request payloads, API responses and the database document).
 * Reference fields live on RaceInput / RaceType.
 *
 * Flavour such as age, alignment or languages isn't mechanics; it goes in
 * lore sections. Ability score increases are not part of a race; they belong
 * to a background (BackgroundType).
 */
export interface RaceFields {
  name: string;
  introduction?: string;
  features_description?: string;
  images?: GalleryImage[];
  backgroundImageId?: string | null;
  backgroundImage?: MediaImage; // Responses only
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
 * One way a race moves, using a type from the system's movement-types list.
 * The speed is either a number of feet, or equal to another of the race's
 * movements ("Climb Speed equal to your Speed"). Each type appears once per
 * race, and equalTo names a type in the same list that has a numeric speed.
 */
export interface RaceMovementInput {
  id?: string; // Sent to keep an existing entry
  movementType: string; // Movement type item id
  speed?: number; // Whole feet, 0 or more; set this or equalTo
  equalTo?: string; // Movement type item id of another entry
  note?: string; // Plain text, e.g. "only while not wearing heavy armor"
  order: number;
}

export interface RaceMovementType {
  id: string;
  movementType: SystemListItemType;
  speed?: number;
  equalTo?: string; // Movement type item id of another entry
  note?: string;
  order: number;
}

/**
 * What one lineage option grants at a character level: text ("You can cast
 * Faerie Fire."), and the powers it grants when they are real powers
 */
export interface RaceLineageLevel<TGrant = PowerGrantType> {
  level: number; // 1 to the system's max level
  text: string;
  powerGrants: TGrant[];
}

export type RaceLineageLevelInput = Omit<RaceLineageLevel<PowerGrantInput>, "powerGrants"> & {
  powerGrants?: PowerGrantInput[];
};

/**
 * One option of a lineage choice, e.g. Drow, High Elf or Wood Elf. Levels
 * are in ascending order, each level once; their text covers anything the
 * fields below don't. The option's mechanics, each empty when it has none:
 * - resistances: damage it resists (Black Dragonborn: Acid)
 * - senses: a sense here replaces the race's own sense of the same type
 *   (Drow: Darkvision 120 ft instead of 60)
 * - movement: a movement here replaces the race's own of the same type
 *   (Wood Elf: Walk 35 instead of 30)
 * - proficiencies: what it grants
 */
export interface RaceLineageOption<TDefense, TSense, TMovement, TGrant, TLevel> {
  name: string;
  description?: string; // Plain text
  levels: TLevel[];
  resistances: TDefense[];
  senses: TSense[];
  movement: TMovement[];
  proficiencies: TGrant[];
}

export interface RaceLineageOptionType
  extends RaceLineageOption<RaceDamageDefenseType, RaceSenseType, RaceMovementType, ProficiencyGrantType, RaceLineageLevel> {
  id: string; // Stable across edits, so a character can record its pick
}

/** An option in a request: the mechanics are optional (none when left out) */
export interface RaceLineageOptionInput
  extends Partial<
    Omit<
      RaceLineageOption<RaceDamageDefenseInput, RaceSenseInput, RaceMovementInput, ProficiencyGrantInput, RaceLineageLevelInput>,
      "name" | "levels"
    >
  > {
  id?: string; // Sent to keep an existing option
  name: string;
  levels: RaceLineageLevelInput[];
}

/**
 * A small in-page choice (2024 style), shown as a table with a row per option
 * and a column per level, e.g. Elven Lineage. Bigger variants are subraces,
 * with their own pages. castingAbilities are the abilities the player picks
 * the lineage's spellcasting ability from (Intelligence, Wisdom or
 * Charisma); its power grants with ability "choice" pick from them (any
 * ability when there are none).
 */
export interface RaceLineageType {
  id: string;
  name: string;
  description?: string; // Rich text HTML, shown above the table
  castingAbilities: AbilityType[]; // In the system's order; empty: none
  options: RaceLineageOptionType[]; // At least two
}

export interface RaceLineageInput extends Omit<RaceLineageType, "id" | "options" | "castingAbilities"> {
  id?: string; // Sent to keep an existing lineage
  castingAbilities?: string[]; // Distinct ability ids of the system
  options: RaceLineageOptionInput[];
}

/**
 * A race's size: one or more choices from the system's sizes list
 * ("Medium or Small, chosen when you pick this species"), plus optional text.
 * No options means the race doesn't state a size (a variant then uses its
 * parent's); the description can still say something ("Your size depends on
 * your form"). Sending size: null clears both.
 */
export interface RaceSizeInput {
  options?: string[]; // Size item ids; none when left out
  description?: string;
}

export interface RaceSizeType {
  options: SystemListItemType[]; // Smallest to largest, in the list's order
  description?: string;
}


/**
 * The mechanics of one trait on one race. The same trait can be gained at a
 * different level, or with different uses, on another race.
 */
export interface RaceTraitLink {
  level?: number; // Character level the trait is gained at (none = from level 1)
}

/**
 * A trait on a race in a request. uses are a feature's uses (FeatureUses):
 * an amount, a recharge and a partial regain; a race has no class table,
 * so no amount counts a column. choices have the shape of a feature's
 * (Breath Weapon's damage type, Skillful's skill), their options granting
 * like the trait itself.
 */
export interface RaceTraitInput extends RaceTraitLink {
  trait: string; // Trait id
  uses?: FeatureUsesInput; // None = no limit on uses
  proficiencies?: ProficiencyGrantInput[]; // What the trait grants on this race
  featGrants?: FeatGrantInput[]; // Feats it grants on this race (Human: Versatile)
  powerGrants?: PowerGrantInput[]; // Powers it grants on this race
  choices?: FeatureChoiceInput[];
}

export interface RaceTraitType extends RaceTraitLink {
  trait: TraitType;
  uses?: FeatureUsesType;
  proficiencies: ProficiencyGrantType[];
  featGrants: FeatGrantType[];
  powerGrants: PowerGrantType[];
  choices: FeatureChoiceType[];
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
  // race's creature type for a subrace, otherwise the default item of the
  // system's creature-types list (Humanoid in 5e). Required when the list
  // has no default.
  creatureType?: string;
  // Choices from the system's sizes list, with optional text; null clears it
  size?: RaceSizeInput | null;
  // Trait links in display order (array position is the order)
  traits?: RaceTraitInput[];
  // Senses in display order, each from the system's sense-types list, once
  senses?: RaceSenseInput[];
  // Movements; the API sorts by order and renumbers from 0
  movement?: RaceMovementInput[];
  // Damage defenses, each from the system's damage-types list
  resistances?: RaceDamageDefenseInput[];
  immunities?: RaceDamageDefenseInput[];
  vulnerabilities?: RaceDamageDefenseInput[];
  // Condition defenses, each from the system's conditions list
  conditionAdvantages?: RaceConditionDefenseInput[];
  conditionImmunities?: RaceConditionDefenseInput[];
  // Lore sections, at most 20
  lore?: RaceLoreSectionInput[];
  // In-page lineage choices, at most 5, in display order
  lineages?: RaceLineageInput[];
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

/** A subrace's parent race, with the images the client shows when the subrace has none */
export interface ParentRaceType extends RaceSummaryType {
  images: GalleryImage[];
  backgroundImageId?: string | null;
  backgroundImage?: MediaImage;
}

/**
 * Race as returned by the API, with references populated.
 *
 * A subrace's own fields are returned as stored. Where it leaves a field
 * empty, it shows the parent's value; its traits are the parent's traits
 * (minus hiddenParentTraits) followed by its own. Defenses are inherited as
 * groups: a subrace with no damage defenses (resistances, immunities and
 * vulnerabilities) shows its parent's, and likewise for condition defenses.
 * A subrace with no lore sections shows its parent's, and likewise lineages
 * and movement.
 */
export interface RaceType extends RaceFields {
  id: string;
  slug: string;
  system: string;
  creatureType: SystemListItemType;
  size: RaceSizeType;
  traits: RaceTraitType[];
  senses: RaceSenseType[];
  movement: RaceMovementType[]; // In order
  resistances: RaceDamageDefenseType[];
  immunities: RaceDamageDefenseType[];
  vulnerabilities: RaceDamageDefenseType[];
  conditionAdvantages: RaceConditionDefenseType[];
  conditionImmunities: RaceConditionDefenseType[];
  lore: RaceLoreSectionType[]; // In order
  lineages: RaceLineageType[]; // In display order
  parentRace: ParentRaceType | null;
  hiddenParentTraits: string[]; // Trait ids
  subraces: RaceSummaryType[]; // Sorted by name; empty for a subrace
  createdAt?: string;
  updatedAt?: string;
}

/**
 * A race in a list: what a card, table row or picker shows. A subrace that
 * leaves its creature type or sizes empty shows its parent's, as the
 * single-race route does. The single-race route returns the whole RaceType.
 */
export interface RaceListSummary {
  id: string;
  name: string;
  slug: string;
  creatureType: ListItemRef;
  sizes: ListItemRef[]; // Smallest to largest
  parentRace: RaceSummaryType | null;
  imageId?: string; // The first gallery image
  image?: MediaImage; // Responses only
}

/** Sort fields of GET /races (by name without ?sort=) */
export type RaceSortField = "name";
