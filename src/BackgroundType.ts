import { GalleryImage, MediaImage } from "./MediaType";
import { AbilityScoreIncreaseInput, AbilityScoreIncreaseType } from "./AbilityScoreIncrease";
import { DownloadableFileType } from "./DownloadableFileType";
import { FeatGrantInput, FeatGrantType } from "./FeatGrant";
import { FeatSummary } from "./FeatType";
import { ListItemRef } from "./ListQuery";
import { FeatureType } from "./FeatureType";
import { ProficiencyGrantInput, ProficiencyGrantType } from "./ProficiencyGrant";
import { StartingEquipmentInput, StartingEquipmentType } from "./StartingEquipment";

/**
 * Scalar fields shared by every Background representation
 * (request payloads, API responses and the database document).
 * Reference fields live on BackgroundInput / BackgroundType.
 */
export interface BackgroundFields {
  name: string; // 2 to 60 characters, unique per system
  introduction?: string; // Rich text HTML
  images?: GalleryImage[];
  backgroundImageId?: string | null;
  backgroundImage?: MediaImage; // Responses only
  characterSheets?: DownloadableFileType[];
}

/**
 * Background request payload (create / update). References are sent as ids;
 * the system always comes from the URL. A create needs a name.
 *
 * 2024 shape: an ability score increase over three listed abilities (points
 * 3, maxPerAbility 2, scoreMaximum 20), one fixed Origin feat, two fixed
 * skills and a tool (fixed, or a choice from a tool group), and starting
 * equipment of items and some GP, or 50 GP.
 */
export interface BackgroundInput extends Partial<BackgroundFields> {
  // null removes it
  abilityScoreIncrease?: AbilityScoreIncreaseInput | null;
  featGrants?: FeatGrantInput[];
  proficiencies?: ProficiencyGrantInput[];
  // Options to choose from (1 to 4); null removes them
  startingEquipment?: StartingEquipmentInput | null;
}

/**
 * Background as returned by the API, with references populated.
 */
export interface BackgroundType extends BackgroundFields {
  id: string;
  slug: string;
  system: string;
  // None when not set
  abilityScoreIncrease?: AbilityScoreIncreaseType;
  featGrants: FeatGrantType[];
  proficiencies: ProficiencyGrantType[];
  // What a character with the background starts with; none when not set
  startingEquipment?: StartingEquipmentType;
  // A special feature (2014 rules, homebrew), with no level. Only populated
  // when a single background is requested.
  features?: FeatureType[];
  createdAt?: string;
  updatedAt?: string;
}

/**
 * A background in a list: what a card, table row or picker shows. abilities
 * are the ones its ability score increase can raise (empty: any, or none
 * set); feats are the feats it grants outright (2024: one Origin feat). The
 * single-background route returns the whole BackgroundType.
 */
export interface BackgroundListSummary {
  id: string;
  name: string;
  slug: string;
  abilities: Array<ListItemRef & { abbr?: string }>;
  feats: FeatSummary[];
  imageId?: string; // The first gallery image
  image?: MediaImage; // Responses only
}

/** Sort fields of GET /backgrounds (by name without ?sort=) */
export type BackgroundSortField = "name";
