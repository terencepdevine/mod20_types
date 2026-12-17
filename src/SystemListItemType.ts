/**
 * Kinds of system-defined lists. Each system defines its own items for every kind
 * (seeded with 5e defaults), and other entities pick from them.
 *
 * Values are URL-safe: they double as the route segment
 * (/systems/:systemSlug/lists/:kind).
 */
export type SystemListKind =
  | "creature-types"
  | "sizes"
  | "movement-types"
  | "sense-types"
  | "damage-types"
  | "conditions"
  | "weapon-proficiencies"
  | "armor-proficiencies"
  | "tool-groups"
  | "tool-proficiencies";

/**
 * A system list item as returned by the API.
 */
export interface SystemListItemType {
  id: string;
  name: string;
  slug: string;
  order: number;
  description?: string; // Rich text HTML (e.g. the rules of a sense)
  kind: SystemListKind;
  system: string;
  // The list's default item, for kinds that have one (movement-types: the
  // type shown simply as "Speed", Walk in 5e). At most one per list.
  isDefault?: boolean;
  // tool-proficiencies only: the tool's group, a tool-groups item id
  // (Lute: Musical Instruments)
  group?: string;
  createdAt?: string;
  updatedAt?: string;
}

/**
 * One item in a list save request. Items with an id are updated, items without
 * one are created, and existing items left out of the request are deleted.
 * Order comes from the item's position in the request.
 */
export interface SystemListItemInput {
  id?: string;
  name: string;
  description?: string; // Rich text HTML (e.g. the rules of a sense)
  isDefault?: boolean; // Only for kinds with a default (movement-types)
  group?: string; // tool-proficiencies only: a tool-groups item id
}

/**
 * Request body for saving a whole list (PUT /systems/:systemSlug/lists/:kind).
 */
export interface SystemListInput {
  items: SystemListItemInput[];
}
