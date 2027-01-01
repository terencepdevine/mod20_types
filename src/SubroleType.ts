import { GalleryImage, MediaImage } from "./MediaType";
import { DownloadableFileType } from "./DownloadableFileType";
import { FeatureType } from "./FeatureType";
import { PowerCastingInput, PowerCastingType } from "./PowerCasting";
import { ProficiencyGrantInput, ProficiencyGrantType } from "./ProficiencyGrant";
import type { RoleColumn } from "./RoleType";

/**
 * Scalar fields shared by every Subrole representation (a 5e subclass:
 * Champion, Life Domain, Thief). Reference fields live on SubroleInput /
 * SubroleType.
 */
export interface SubroleFields {
  name: string; // 2-40 characters, unique within its role
  introduction?: string; // Rich text HTML
  images?: GalleryImage[];
  backgroundImageId?: string | null;
  backgroundImage?: MediaImage; // Responses only
  characterSheets?: DownloadableFileType[];
}

/**
 * Subrole request payload (create / update). The system and role always come
 * from the URL; a subrole can't move to another role.
 */
export interface SubroleInput extends SubroleFields {
  // Proficiencies the subrole grants: fixed, or "choose N"
  proficiencies?: ProficiencyGrantInput[];
  // Power systems the subrole adds (Eldritch Knight on Fighter): at most one
  // entry each, and none its role already casts with
  casting?: PowerCastingInput[];
}

/**
 * A subrole's parent role, as returned with the subrole
 */
export interface SubroleRoleSummary {
  id: string;
  name: string;
  slug: string;
  subroleLevel: number;
  columns: RoleColumn[];
}

/**
 * Subrole as returned by the API, with references populated.
 */
export interface SubroleType extends SubroleFields {
  id: string;
  slug: string;
  system: string;
  // The parent role: its columns are what column amounts of the subrole's
  // features count, and subroleLevel is the level the subrole is chosen at
  // (its features start there)
  role: SubroleRoleSummary;
  proficiencies: ProficiencyGrantType[];
  // Power systems the subrole adds; startLevel is from the role's subroleLevel
  casting: PowerCastingType[];
  // Level-gated features, from the role's subroleLevel up, sorted by level
  // and order; only populated when a single subrole is requested
  features?: FeatureType[];
  createdAt?: string;
  updatedAt?: string;
}

/**
 * A subrole as listed on its role (RoleType.subroles)
 */
export interface SubroleSummary {
  id: string;
  name: string;
  slug: string;
  introduction?: string;
}

/**
 * A subrole in a list: what a card, table row or picker shows. powerSystems
 * are the ids of the power systems it adds. The single-subrole route
 * returns the whole SubroleType.
 */
export interface SubroleListSummary {
  id: string;
  name: string;
  slug: string;
  role: { id: string; name: string; slug: string };
  powerSystems: string[];
  imageId?: string; // The first gallery image
  image?: MediaImage; // Responses only
}

/** Sort fields of GET /roles/:roleSlug/subroles (by name without ?sort=) */
export type SubroleSortField = "name";
