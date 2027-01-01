import { GalleryImage, MediaImage } from "./MediaType";
import { AbilityScoreIncreaseInput, AbilityScoreIncreaseType } from "./AbilityScoreIncrease";
import { AbilityType } from "./AbilityType";
import { FeatureType } from "./FeatureType";
import { ProficiencyGrantInput, ProficiencyGrantType, ProficiencyOptionType } from "./ProficiencyGrant";
import { PrimaryAbilityMode } from "./RoleType";
import { ListItemRef } from "./ListQuery";

/**
 * A minimum ability score a feat needs: "Strength or Dexterity 13+" (any),
 * "Intelligence and Wisdom 13+" (all)
 */
export interface FeatAbilityScorePrerequisite<TAbility> {
  abilities: TAbility[]; // 1 or more distinct abilities of the system
  mode: PrimaryAbilityMode;
  minimum: number; // 1 to 30
}

/**
 * What a character needs to take a feat. Every part is optional, and every
 * part set must hold.
 */
export interface FeatPrerequisites<TAbility, TFeat, TItem> {
  minLevel?: number; // 1 to the system's max level: "Level 4+"
  abilityScores?: FeatAbilityScorePrerequisite<TAbility>;
  feats?: TFeat[]; // Other feats of the system, every one needed
  feature?: string; // Plain text: "Spellcasting or Pact Magic feature"
  // Weapon, armor or tool proficiency list items, every one needed:
  // "Medium Armor training"
  proficiencies?: TItem[];
  text?: string; // Plain text, anything else
}

/** Another feat a feat points at (a prerequisite) */
export interface FeatSummary {
  id: string;
  name: string;
  slug: string;
}

/** Fields shared by every Feat representation */
export interface FeatFields {
  name: string; // 2 to 60 characters, unique per system
  // Rich text HTML: the introduction and any benefits not modelled as features
  introduction?: string;
  repeatable: boolean; // Can be taken more than once
  images: GalleryImage[];
}

/**
 * A feat as returned by the API, references populated. Benefits beyond the
 * text are the feat's features (uses, choices, grants); they are included on
 * a single feat request.
 */
export interface FeatType extends FeatFields {
  id: string;
  slug: string;
  system: string;
  category: ProficiencyOptionType; // feat-categories item
  abilityScoreIncrease?: AbilityScoreIncreaseType;
  proficiencies: ProficiencyGrantType[];
  prerequisites: FeatPrerequisites<AbilityType, FeatSummary, ProficiencyOptionType>;
  features?: FeatureType[];
  createdAt: string;
  updatedAt: string;
}

/**
 * A feat create or update request, with ids. A create needs a name and a
 * category. null clears abilityScoreIncrease; prerequisites are replaced
 * whole.
 */
export interface FeatInput {
  name?: string;
  category?: string;
  introduction?: string;
  repeatable?: boolean;
  abilityScoreIncrease?: AbilityScoreIncreaseInput | null;
  proficiencies?: ProficiencyGrantInput[];
  prerequisites?: FeatPrerequisites<string, string, string>;
  images?: GalleryImage[];
}

/**
 * A feat in a list: what a card, table row or picker shows. Prerequisite
 * abilities, feats and proficiencies are named (abilities with their
 * abbreviation). The single-feat route returns the whole FeatType.
 */
export interface FeatListSummary {
  id: string;
  name: string;
  slug: string;
  category: ListItemRef & { slug: string }; // feat-categories item
  prerequisites: FeatPrerequisites<ListItemRef & { abbr?: string }, FeatSummary, ListItemRef>;
  repeatable: boolean;
  imageId?: string; // The first gallery image
  image?: MediaImage; // Responses only
}

/** Sort fields of GET /feats (by name without ?sort=) */
export type FeatSortField = "name";

/** Filters of GET /feats beside ListQuery: category takes a slug or an id */
export interface FeatListFilters {
  category?: string;
}
