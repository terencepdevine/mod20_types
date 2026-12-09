import { SkillType } from "./SkillType";
import { AbilityType } from "./AbilityType";
import { DownloadableFileType } from "./DownloadableFileType";
import { FeatureType } from "./FeatureType";

export type RoleHitDice = 4 | 6 | 8 | 10 | 12;

/**
 * Scalar fields shared by every Role representation
 * (request payloads, API responses and the database document).
 * Reference fields live on RoleInput / RoleType.
 */
export interface RoleFields {
  name: string;
  introduction?: string;
  hp_dice: RoleHitDice;
  images?: Array<{ imageId: string; orderby: number }>;
  backgroundImageId?: string | null;
  characterSheets?: DownloadableFileType[];
}

/**
 * Role request payload (create / update).
 * References are sent as ids. The system always comes from the URL.
 */
export interface RoleInput extends Omit<RoleFields, "hp_dice"> {
  hp_dice?: RoleHitDice;
  primaryAbility?: string | null;
  savingThrows?: string[];
  skills?: string[];
}

/**
 * Role as returned by the API, with references populated.
 */
export interface RoleType extends RoleFields {
  id: string;
  slug: string;
  system: string;
  primaryAbility?: AbilityType | null;
  savingThrows: AbilityType[];
  skills: SkillType[];
  // Level-gated features; only populated when a single role is requested
  features?: FeatureType[];
  createdAt?: string;
  updatedAt?: string;
}
