import { SystemIntroduction } from "./SystemIntroduction";
import { SystemCharacterType } from "./SystemCharacterType";
import { SystemGameplay } from "./SystemGameplay";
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

  // 2. Character - Character creation, races, roles, progression
  character: SystemCharacterType;

  // 3. Gameplay - Core mechanics, abilities, skills, subsystems
  gameplay: SystemGameplay;

  // 4. Guide - GM-facing content and resources
  guide: SystemGuide;
}
