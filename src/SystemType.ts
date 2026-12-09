import { SystemIntroduction } from "./SystemIntroduction";
import { SystemCharacterType } from "./SystemCharacterType";
import { SystemGameplay } from "./SystemGameplay";
import { SystemGuide } from "./SystemGuide";

/**
 * Complete RPG system definition
 * Organized into sections mirroring traditional RPG book structure
 */
export interface SystemType {
  // Core identifiers
  id: string;
  name: string;
  slug: string;
  isNew: boolean;

  // Timestamps (required for tracking)
  createdAt: string;
  updatedAt: string;

  // Background image
  backgroundImageId?: string;

  // 1. Introduction - System overview and welcome content
  introduction: SystemIntroduction;

  // 2. Character - Character creation, races, roles, progression
  character: SystemCharacterType;

  // 3. Gameplay - Core mechanics, abilities, skills, subsystems
  gameplay: SystemGameplay;

  // 4. Guide - GM-facing content and resources
  guide: SystemGuide;
}
