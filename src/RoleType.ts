import { AbilityType } from "./AbilityType";
import { DownloadableFileType } from "./DownloadableFileType";
import { FeatureType } from "./FeatureType";
import { ProficiencyGrantInput, ProficiencyGrantType } from "./ProficiencyGrant";

/** The die rolled for a role's hit points per level (d4 to d12). */
export type RoleHitDie = 4 | 6 | 8 | 10 | 12;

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
 * Scalar fields shared by every Role representation
 * (request payloads, API responses and the database document).
 * Reference fields live on RoleInput / RoleType.
 */
export interface RoleFields {
  name: string;
  introduction?: string;
  hitDie: RoleHitDie;
  images?: Array<{ imageId: string; orderby: number }>;
  backgroundImageId?: string | null;
  characterSheets?: DownloadableFileType[];
}

/**
 * Role request payload (create / update).
 * References are sent as ids. The system always comes from the URL.
 */
export interface RoleInput extends Omit<RoleFields, "hitDie"> {
  hitDie?: RoleHitDie;
  primaryAbilities?: RolePrimaryAbilities<string>;
  // Saving throw proficiencies: abilities of the system, all granted
  savingThrows?: string[];
  // Skill, weapon, armor and tool proficiencies: fixed, or "choose N"
  proficiencies?: ProficiencyGrantInput[];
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
  // Level-gated features; only populated when a single role is requested
  features?: FeatureType[];
  createdAt?: string;
  updatedAt?: string;
}
