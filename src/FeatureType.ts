/**
 * Generic feature that can be attached to various entities (roles, races, backgrounds, etc.)
 *
 * Features represent abilities, traits, or special rules that entities grant.
 * Examples:
 * - Role features: "Spellcasting" (Cleric level 1), "Action Surge" (Fighter level 2)
 * - Race features: "Darkvision" (Elf), "Dwarven Resilience" (Dwarf)
 *
 * The level field is optional:
 * - Required for role and subrole features (level-gated progression)
 * - Null/undefined for race features (innate, no level requirement)
 */
/**
 * Mongoose model names that can own features.
 * Subroles don't exist yet; their features are allowed for when they do.
 * Will expand to "Background", "Feat", etc.
 */
export type FeatureEntityType = "Role" | "Subrole" | "Race";

export interface FeatureType {
  id: string;
  name: string;
  description?: string;

  // Level when this feature is gained (for role and subrole features)
  // Null/undefined for features that aren't level-gated (race traits, background features)
  level?: number;

  // Entity that owns this feature
  entity: string;              // ID of the owning role/race/background
  entityType: FeatureEntityType; // Mongoose model name of the owner

  // System this belongs to
  system: string;

  // Optional ordering for display (within a level or entity)
  order?: number;

  createdAt?: string;
  updatedAt?: string;
}

/**
 * One feature's place in a reorder request
 * (PATCH /systems/:systemSlug/roles/:sectionSlug/features/order).
 */
export interface FeatureOrderInput {
  id: string;
  level: number;
  order: number;
}
