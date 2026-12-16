/**
 * A system's ability (e.g. Strength). Saved as a whole list through
 * PUT /systems/:systemSlug/abilities; order comes from the list position.
 */
export interface AbilityType {
  id: string;
  name: string;
  abbr?: string; // e.g. "STR"; derived from the name when missing
  description?: string; // Rich text HTML
  system: string;
  order: number;
}

/**
 * One ability in a save request. Abilities with an id are updated, abilities
 * without one are created, and existing abilities left out are deleted
 * (unless a role or skill uses them).
 */
export interface AbilityInput {
  id?: string;
  name: string;
  abbr?: string;
  description?: string;
}

/**
 * Request body for saving a system's abilities.
 */
export interface AbilityListInput {
  items: AbilityInput[];
}
