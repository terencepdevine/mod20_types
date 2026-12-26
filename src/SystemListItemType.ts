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
  | "weapon-categories"
  | "weapon-properties"
  | "mastery-properties"
  | "weapon-proficiencies"
  | "armor-categories"
  | "armor-proficiencies"
  | "tool-groups"
  | "tool-proficiencies"
  | "gear-categories"
  | "feat-categories"
  | "language-categories"
  | "time-units"
  | "area-shapes"
  | "recharges";

/**
 * Fields that link a list item to an item of another list, each used by one
 * kind: tool-proficiencies -> tool-groups (group), weapon-proficiencies ->
 * weapon-categories (weaponCategory), armor-proficiencies -> armor-categories
 * (armorCategory). "Martial Weapons" links to Martial: every Martial weapon.
 */
export type SystemListLinkField = "group" | "weaponCategory" | "armorCategory";

/**
 * What a time-units item measures: an action type (Action, Bonus Action), a
 * reaction (an action type that needs a trigger), or a length of time
 * (Minute, Hour). Casting times use any; durations use lengths.
 */
export type TimeUnitKind = "action" | "reaction" | "length";

/**
 * A measurement of an area shape, in the system's distance unit. A Sphere
 * uses a radius; a Cylinder a radius and a height; a Line a length and a
 * width; a Cube a size (each side); an Emanation a distance.
 */
export type AreaMeasurement = "radius" | "diameter" | "length" | "width" | "height" | "size" | "distance";

/**
 * A recharges item as uses, resource tables and casting changes show it:
 * what restores them (Short Rest, Long Rest, or a system's own "Dawn")
 */
export interface RechargeRef {
  id: string;
  name: string;
  slug: string;
}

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
  // type shown simply as "Speed", Walk in 5e; creature-types: the type a new
  // race gets, Humanoid in 5e). At most one per list.
  isDefault?: boolean;
  // sizes only, both optional: the width of the square a creature of the
  // size occupies, in the system's distance unit (Large: 10, Tiny: 2.5), and
  // its carrying capacity multiplier (Large: 2, Tiny: 0.5)
  space?: number;
  carryMultiplier?: number;
  // time-units only: an action type, a reaction or a length of time
  timeKind?: TimeUnitKind;
  // area-shapes only: the measurements a power's area of the shape gives, in
  // order (Cylinder: radius, height)
  measurements?: AreaMeasurement[];
  // tool-proficiencies only: the tool's group, a tool-groups item id
  // (Lute: Musical Instruments)
  group?: string;
  // weapon-proficiencies only: a weapon-categories item id (Martial Weapons:
  // Martial)
  weaponCategory?: string;
  // armor-proficiencies only: an armor-categories item id (Shields: Shield)
  armorCategory?: string;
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
  isDefault?: boolean; // Only for kinds with a default (movement-types, creature-types)
  space?: number; // sizes only: above 0, in the system's distance unit, decimals allowed
  carryMultiplier?: number; // sizes only: above 0
  timeKind?: TimeUnitKind; // time-units only, and required there
  // area-shapes only, and required there: 1 to 3 distinct measurements, in
  // order. Removing one a power's area uses is refused.
  measurements?: AreaMeasurement[];
  group?: string; // tool-proficiencies only: a tool-groups item id
  weaponCategory?: string; // weapon-proficiencies only: a weapon-categories item id
  armorCategory?: string; // armor-proficiencies only: an armor-categories item id
}

/**
 * Request body for saving a whole list (PUT /systems/:systemSlug/lists/:kind).
 */
export interface SystemListInput {
  items: SystemListItemInput[];
}

/**
 * GET /systems/:systemSlug/lists?kinds=sizes,conditions: the items of each
 * kind asked for, in order, keyed by kind. Without kinds every kind is
 * there. One request for a form that needs several lists.
 */
export type SystemListsByKind<TKind extends SystemListKind = SystemListKind> = Record<TKind, SystemListItemType[]>;

/** Sort fields of GET /systems/:systemSlug/lists/:kind (in order without ?sort=) */
export type SystemListSortField = "order" | "name";
