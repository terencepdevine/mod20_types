import { GalleryImage, MediaImage } from "./MediaType";
import { AbilityType } from "./AbilityType";
import { DownloadableFileType } from "./DownloadableFileType";
import { FeatureType } from "./FeatureType";
import { PowerCastingInput, PowerCastingType } from "./PowerCasting";
import { ProficiencyGrantInput, ProficiencyGrantType } from "./ProficiencyGrant";
import { StartingEquipmentInput, StartingEquipmentType } from "./StartingEquipment";
import { SubroleSummary } from "./SubroleType";
import { ListItemRef } from "./ListQuery";

/**
 * How a role's primary abilities combine: "any" reads "Strength or
 * Dexterity" (Fighter), "all" reads "Dexterity and Wisdom" (Monk).
 */
export type PrimaryAbilityMode = "all" | "any";

/** A role's primary abilities, as ability ids (requests) or abilities (responses). */
export interface RolePrimaryAbilities<TAbility> {
  /** 1 to 3 distinct abilities of the system, in display order. */
  abilities: TAbility[];
  /** "any": one of them; "all": every one. */
  mode: PrimaryAbilityMode;
}

/**
 * What taking a role as a multiclass needs and gives. prerequisites are the
 * abilities that need the system's multiclassing minimum score (1 to 3, any
 * or all); none means the role's primary abilities. proficiencies are the
 * (fewer) proficiencies gained when the role isn't the first.
 */
export interface RoleMulticlass<TAbility, TGrant> {
  prerequisites?: RolePrimaryAbilities<TAbility>;
  proficiencies: TGrant[];
}

/**
 * The multiclass rules in a request. null prerequisites clears them (back to
 * the primary abilities).
 */
export interface RoleMulticlassInput {
  prerequisites?: RolePrimaryAbilities<string> | null;
  proficiencies?: ProficiencyGrantInput[];
}

export type RoleMulticlassType = RoleMulticlass<AbilityType, ProficiencyGrantType>;

/**
 * How a class table column's values are written:
 * - number: a whole number of 0 or more (Rages: 2)
 * - dice: NdM (Sneak Attack: 1d6, Martial Arts: 1d8)
 * - bonus: +N or -N (Rage Damage: +2)
 * - distance: N ft (Unarmored Movement: 10 ft)
 * - text: up to 20 characters
 */
export type RoleColumnFormat = "number" | "dice" | "bonus" | "distance" | "text";

/**
 * A class-specific column of a role's class table (Rages, Sneak Attack,
 * Focus Points). values has one entry per level of the system's max level
 * (index = level - 1); "" means no value at that level (shown as a dash).
 * The id is stable across edits, so other things can point at a column.
 */
export interface RoleColumn {
  id: string;
  name: string; // 1-40 characters, unique within the role
  format: RoleColumnFormat;
  values: string[];
}

/**
 * A column in a request. Columns with an id keep it (it must be one of the
 * role's columns); columns without one are new. A new column can carry a
 * key ("new-1": 1 to 40 characters, unique in the request) so that casting
 * amounts in the same request can count it ({ type: "column", column:
 * "new-1" }); the API gives it its id first. Keys are never stored.
 */
export interface RoleColumnInput extends Omit<RoleColumn, "id"> {
  id?: string;
  key?: string;
}

/**
 * Scalar fields shared by every Role representation
 * (request payloads, API responses and the database document).
 * Reference fields live on RoleInput / RoleType.
 */
export interface RoleFields {
  name: string;
  introduction?: string;
  hitDie: number; // One of the system's gameplay.hitDice (8 for a d8)
  images?: GalleryImage[];
  backgroundImageId?: string | null;
  backgroundImage?: MediaImage; // Responses only
  characterSheets?: DownloadableFileType[];
}

/**
 * Role request payload (create / update).
 * References are sent as ids. The system always comes from the URL.
 */
export interface RoleInput extends Omit<RoleFields, "hitDie"> {
  hitDie?: number;
  primaryAbilities?: RolePrimaryAbilities<string>;
  // Saving throw proficiencies: abilities of the system, all granted
  savingThrows?: string[];
  // Skill, weapon, armor and tool proficiencies: fixed, or "choose N"
  proficiencies?: ProficiencyGrantInput[];
  // Class table columns, at most 10, in display order
  columns?: RoleColumnInput[];
  multiclass?: RoleMulticlassInput;
  // The level the subrole is chosen at, 1 to the system's max level
  // (3 by default, or the max level when that is lower)
  subroleLevel?: number;
  // Options to choose from (1 to 4); null removes them
  startingEquipment?: StartingEquipmentInput | null;
  // How the role casts, at most one entry per power system
  casting?: PowerCastingInput[];
}

/**
 * Role as returned by the API, with references populated.
 */
export interface RoleType extends RoleFields {
  id: string;
  slug: string;
  system: string;
  primaryAbilities: RolePrimaryAbilities<AbilityType>;
  savingThrows: AbilityType[];
  proficiencies: ProficiencyGrantType[];
  // Class table columns in display order
  columns: RoleColumn[];
  multiclass: RoleMulticlassType;
  // The level the subrole is chosen at (Martial Archetype at 3)
  subroleLevel: number;
  // The role's subroles, sorted by name
  subroles: SubroleSummary[];
  // Distinct levels, ascending, where any of the role's subroles gains a
  // feature shown in the class table ("Subrole feature" in the Features
  // column). Only on a single role request.
  subroleFeatureLevels?: number[];
  // What a character of the role starts with; none when not set
  startingEquipment?: StartingEquipmentType;
  // How the role casts (5e Spellcasting), at most one entry per power system
  casting: PowerCastingType[];
  // Level-gated features; only populated when a single role is requested
  features?: FeatureType[];
  createdAt?: string;
  updatedAt?: string;
}

/**
 * A role in a list: what a card, table row or picker shows. powerSystems
 * are the ids of the power systems it casts with. The single-role route
 * returns the whole RoleType.
 */
export interface RoleListSummary {
  id: string;
  name: string;
  slug: string;
  primaryAbilities: RolePrimaryAbilities<ListItemRef & { abbr?: string }>;
  hitDie: number;
  powerSystems: string[];
  imageId?: string; // The first gallery image
  image?: MediaImage; // Responses only
}

/** Sort fields of GET /roles (by name without ?sort=) */
export type RoleSortField = "name" | "hitDie";
