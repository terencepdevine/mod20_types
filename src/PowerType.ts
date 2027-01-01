import { GalleryImage, MediaImage } from "./MediaType";
import { AbilityType } from "./AbilityType";
import { PowerSystemSummary } from "./PowerCasting";
import { ProficiencyOptionType } from "./ProficiencyGrant";
import { Price } from "./SystemGameplay";
import { AreaMeasurement, SystemListItemType, TimeUnitKind } from "./SystemListItemType";
import { ApiAnyListResponse, ApiIncluded } from "./ApiResponse";
import { ListItemRef } from "./ListQuery";

/**
 * A power: whatever a power system calls its powers (5e spells; a sci-fi
 * system's programs or disciplines). It belongs to one power system for
 * good, and takes its words, tiers, categories and components from it.
 */

/**
 * How long a power takes to use: 1 Action, 1 Bonus Action, 10 Minutes. An
 * action or reaction unit can say when it is taken (trigger); a reaction
 * needs one: "which you take when you are hit by an attack roll"; Divine
 * Smite's Bonus Action "which you take immediately after hitting a target
 * with a Melee weapon or an Unarmed Strike".
 */
export interface PowerCastingTime<TUnit> {
  amount: number; // A whole number from 1 to 999
  unit: TUnit; // A time-units item
  trigger?: string; // 1 to 300 characters. Action and reaction units only; required for reactions.
}

export type PowerRangeType = "self" | "touch" | "distance" | "sight" | "unlimited" | "special";

/** Which of the game system's units a distance range is in */
export type PowerRangeUnit = "distance" | "longDistance";

/**
 * How far a power reaches: 150 feet, or Project Image's 500 miles in the
 * system's long distance unit
 */
export interface PowerRange {
  type: PowerRangeType;
  distance?: number; // "distance" only, and required there: 1 to 99999
  unit?: PowerRangeUnit; // "distance" only, and required there
}

/**
 * The size of a power's area: exactly the measurements its shape lists, each
 * a whole number from 1 to 99999 in the system's distance unit. A Sphere:
 * { radius: 20 }; a Cylinder: { radius: 10, height: 40 }.
 */
export type PowerAreaMeasurements = Partial<Record<AreaMeasurement, number>>;

/** The area a power fills: a 20-foot-radius Sphere */
export interface PowerArea<TShape> {
  shape: TShape; // An area-shapes item
  measurements: PowerAreaMeasurements;
}

/**
 * Dice ("8d6": 1 to 99 dice of 2 to 100 sides) or a flat number (1 to 999)
 */
export type PowerDice = string | number;

export type PowerEffectKind = "damage" | "healing";

/** Tier 0 scaling: the dice from a character level on (Fire Bolt: 2d10 at 5) */
export interface PowerEffectAtLevel {
  level: number; // 2 to the system's max level, ascending
  dice: PowerDice;
}

/**
 * Damage or healing a power deals: Fireball's 8d6 Fire, Cure Wounds' 2d8 plus
 * the caster's ability modifier. More than one damage type means the caster
 * picks one (Chromatic Orb). perHigherTier is added per tier above the
 * power's (tier 1 and up: Fireball 1d6); atLevels replaces the dice at
 * character levels (tier 0 only: Fire Bolt 2d10 at 5, 3d10 at 11, 4d10 at
 * 17). Anything else stays in the higherTiers and tierZeroUpgrade text.
 */
export interface PowerEffect<TDamageType> {
  kind: PowerEffectKind;
  dice: PowerDice;
  addAbility: boolean; // Adds the caster's ability modifier
  damageTypes: TDamageType[]; // damage-types items: one or more for damage, none for healing
  perHigherTier?: PowerDice; // Tier 1 and up only
  atLevels: PowerEffectAtLevel[]; // Tier 0 only
}

/** What a successful saving throw does: nothing, half damage, or as described */
export type PowerSaveEffect = "none" | "half" | "special";


/**
 * One of the power system's components a power needs, with what that
 * component allows: details ("a pinch of sulfur"), a cost, and being consumed
 */
export interface PowerComponentUse<TComponent> {
  component: TComponent;
  details?: string; // Up to 500 characters
  cost?: Price;
  consumed?: boolean;
}

export type PowerDurationType = "instantaneous" | "time" | "untilDispelled" | "special";

/**
 * How long a power lasts. "time" has an amount of a length unit (1 Minute).
 * concentration is only set when the power system has concentration.
 */
export interface PowerDuration<TUnit> {
  type: PowerDurationType;
  amount?: number; // "time" only: 1 to 999
  unit?: TUnit; // "time" only: a time-units item that is a length
  concentration: boolean;
}

export type PowerAttack = "melee" | "ranged";

/** The power's text and settings shared by every representation */
export interface PowerFields {
  name: string; // 2 to 60 characters, unique per game system
  // 0 to the power system's maxTier; 0 only when it has a tier 0
  tier: number;
  description?: string; // Rich text HTML
  higherTiers?: string; // Rich text: "Using a Higher-Level Spell Slot" (tier 1 and up)
  tierZeroUpgrade?: string; // Rich text: "Cantrip Upgrade" (tier 0 only)
  ritual: boolean; // Only when the power system has rituals
  range: PowerRange;
  // Pool and capacity power systems: what the power costs instead of its
  // tier's cost
  resourceCost?: number;
  attack: PowerAttack | null;
  images: GalleryImage[];
}

/** A role or subrole a power is on the list of */
export interface PowerListRole {
  id: string;
  name: string;
  slug: string;
}

export interface PowerListSubrole extends PowerListRole {
  role: PowerListRole;
}

/** A category or component as a power shows it */
export interface PowerCategorySummary {
  id: string;
  name: string;
}

export interface PowerComponentSummary {
  id: string;
  name: string;
  abbreviation: string;
}

/** A power as returned by the API, references populated */
export interface PowerType extends PowerFields {
  id: string;
  slug: string;
  system: string;
  powerSystem: PowerSystemSummary;
  category?: PowerCategorySummary; // Absent when the power system has no categories
  roles: PowerListRole[];
  subroles: PowerListSubrole[];
  castingTime: PowerCastingTime<SystemListItemType>;
  area?: PowerArea<SystemListItemType>;
  components: PowerComponentUse<PowerComponentSummary>[];
  duration: PowerDuration<SystemListItemType>;
  effects: PowerEffect<ProficiencyOptionType>[];
  // damage-types items, for filtering: the effects' damage types when the
  // power has effects
  damageTypes: ProficiencyOptionType[];
  savingThrow: AbilityType | null;
  saveEffect: PowerSaveEffect | null; // Only with a savingThrow
  conditions: ProficiencyOptionType[]; // conditions items
  createdAt: string;
  updatedAt: string;
}

/** A time unit or area shape as a list of powers includes it ("Action", "Sphere") */
export interface PowerListTerm extends ListItemRef {
  timeKind?: TimeUnitKind; // Time units only
  measurements?: AreaMeasurement[]; // Area shapes only
}

/**
 * A power in a list: what a table row, card or picker shows. The words its
 * rows share are sent once, in the response's included (PowerListIncluded):
 * powerSystem is an id of included.powerSystems (name, slug, labels, rules
 * and categories), category an id of that power system's categories, and
 * the casting time and duration units and area shape ids of included.terms.
 * The single-power route returns the whole PowerType.
 */
export interface PowerListSummary {
  id: string;
  name: string;
  slug: string;
  tier: number;
  powerSystem: string;
  category?: string;
  castingTime: PowerCastingTime<string>;
  range: PowerRange;
  area?: PowerArea<string>; // Part of the range: "150 ft (20-foot-radius Sphere)"
  duration: PowerDuration<string>; // With concentration
  ritual: boolean;
  components: string[]; // Abbreviations, in the power's order: ["V", "S", "M"]
  roles: string[]; // Names of the roles it is on the list of, by name
  subroles: string[]; // Names of the subroles it is on the list of, by name
  imageId?: string; // The first gallery image
  image?: MediaImage; // Responses only
}

/** A power system as a list of powers includes it: its words and categories */
export interface PowerListPowerSystem extends PowerSystemSummary {
  categories: PowerCategorySummary[];
}

/** The words a list of powers shares, each once */
export interface PowerListIncluded {
  powerSystems: PowerListPowerSystem[]; // In display order
  terms: PowerListTerm[]; // Time units and area shapes the rows use
}

/** GET /powers: summaries, with their power systems included once */
export type PowerListResponse = ApiAnyListResponse<PowerListSummary> & ApiIncluded<PowerListIncluded>;

/** Sort fields of GET /powers (by tier then name without ?sort=) */
export type PowerSortField = "name" | "tier";

/**
 * Filters of GET /powers beside ListQuery: powerSystem, role and subrole
 * take a slug or an id; category an id
 */
export interface PowerListFilters {
  powerSystem?: string;
  tier?: number;
  category?: string;
  role?: string;
  subrole?: string;
  ritual?: boolean;
  concentration?: boolean;
  damageType?: string; // A damage-types item id
}

/**
 * A power create or update request, with ids. A create needs powerSystem,
 * name, tier, castingTime, range and duration (and a category when the power
 * system has categories); powerSystem can't change afterwards. null removes
 * area, resourceCost, saveEffect and the rich texts. damageTypes is only
 * sent for a power without effects; with effects it comes from them.
 */
export interface PowerInput
  extends Partial<Omit<PowerFields, "description" | "higherTiers" | "tierZeroUpgrade" | "resourceCost">> {
  description?: string | null;
  higherTiers?: string | null;
  tierZeroUpgrade?: string | null;
  resourceCost?: number | null;
  powerSystem?: string;
  category?: string;
  roles?: string[];
  subroles?: string[];
  castingTime?: PowerCastingTime<string>;
  area?: PowerArea<string> | null;
  components?: PowerComponentUse<string>[];
  duration?: PowerDuration<string>;
  effects?: PowerEffect<string>[]; // Replaces the stored ones; at most 6
  damageTypes?: string[];
  savingThrow?: string | null;
  saveEffect?: PowerSaveEffect | null;
  conditions?: string[];
}
