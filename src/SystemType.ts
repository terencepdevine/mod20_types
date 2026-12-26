import { SystemIntroduction } from "./SystemIntroduction";
import { SystemCurrencyInput, SystemGameplay, SystemMulticlassing, SystemUnitsInput } from "./SystemGameplay";
import { LanguageInput } from "./LanguageType";
import { ProficiencyGrantInput } from "./ProficiencyGrant";
import { SystemGuide } from "./SystemGuide";

/**
 * What a system calls one kind of entity, for display only. A missing plural
 * is derived from the singular.
 */
export interface SystemEntityLabel {
  singular?: string; // e.g. "Species"; max 30 characters
  plural?: string; // e.g. "Species"; max 30 characters
}

/**
 * Display names a system chooses for its entities (e.g. races called
 * "Species" or "Chassis", roles called "Class", equipment called "Gear").
 * Code, routes and data keep the built-in names. Missing labels fall back to
 * the defaults ("Race" / "Races", "Role" / "Roles", "Subrole" / "Subroles",
 * "Equipment" / "Equipment", "Feat" / "Feats", "Background" / "Backgrounds";
 * a sci-fi system might call backgrounds "Origin").
 */
export interface SystemLabels {
  race?: SystemEntityLabel;
  role?: SystemEntityLabel;
  subrole?: SystemEntityLabel;
  equipment?: SystemEntityLabel;
  feat?: SystemEntityLabel;
  background?: SystemEntityLabel;
}

/**
 * Complete RPG system definition
 * Organized into sections mirroring traditional RPG book structure
 */
export interface SystemType {
  // Core identifiers
  id: string;
  name: string;
  slug: string;

  // Timestamps (required for tracking)
  createdAt: string;
  updatedAt: string;

  // Background image
  backgroundImageId?: string;

  // Display names for entities (only the ones the system sets)
  labels?: SystemLabels;

  // 1. Introduction - System overview and welcome content
  introduction: SystemIntroduction;

  // 2. Gameplay - Core mechanics, abilities, skills, subsystems
  gameplay: SystemGameplay;

  // 3. Guide - GM-facing content and resources
  guide: SystemGuide;
}

/** The introduction section in a system create or update */
export interface SystemIntroductionInput {
  excerpt?: string; // Plain text
  introduction?: string | null; // Rich text HTML; null or empty clears it
  featuredImageId?: string | null; // Images from the system's media library
  thumbnailImageId?: string | null;
}

/**
 * The gameplay settings in a system create or update. Each one left out
 * keeps its stored value. Abilities and skills are saved through their own
 * endpoints.
 */
export interface SystemGameplayInput {
  maxLevel?: number; // 1 to 100
  proficiencyBonus?: number[]; // One per level, 0 to 20
  hitPointAbility?: string | null; // An ability id of this system (updates only)
  multiclassing?: Partial<SystemMulticlassing>;
  currencies?: SystemCurrencyInput[]; // Replace the stored ones
  units?: SystemUnitsInput;
  startingLanguages?: ProficiencyGrantInput[]; // Language grants only (updates only)
  // The whole language list, in order; languages sent with an id keep it (updates only)
  // A new language can carry a key ("new-1") that startingLanguages in the
  // same update grant it by; the API gives it its id first
  languages?: Array<Omit<LanguageInput, "order"> & { id?: string; key?: string }>;
}

/**
 * A system create or update request. Only these fields are read: the slug
 * comes from the name, and the character data, ids and timestamps can't be
 * set by a request.
 */
export interface SystemInput {
  name?: string; // Required on create
  backgroundImageId?: string | null;
  labels?: SystemLabels | null; // Replaces the stored labels; none set removes them
  introduction?: SystemIntroductionInput;
  gameplay?: SystemGameplayInput;
}

/**
 * A system in the list of systems: what a card or picker shows. The
 * single-system route returns the whole SystemType.
 */
export interface SystemListSummary {
  id: string;
  name: string;
  slug: string;
  excerpt?: string; // Plain text
  thumbnailImageId?: string;
}

/** Sort fields of GET /systems (by name without ?sort=) */
export type SystemSortField = "name" | "createdAt" | "updatedAt";
