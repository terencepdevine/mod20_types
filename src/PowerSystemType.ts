import { RechargeRef } from "./SystemListItemType";

/**
 * A power system: what one game system calls its "spellcasting" (5e
 * Spellcasting, a sci-fi system's Hacking or Psionics). Code says power and
 * tier; every word players see comes from the power system's labels.
 */

/** A power's name in both forms: "Spell" / "Spells" */
export interface PowerSystemNounLabel {
  singular: string;
  plural: string;
}

/**
 * What the power system calls its parts. Every label has 1 to 30
 * characters; tierZero is optional.
 */
export interface PowerSystemLabels {
  power: PowerSystemNounLabel; // "Spell" / "Spells"
  tier: string; // "Level": "3rd-level spell"
  // The name of tier 0 ("Cantrip"). Empty: the system has no tier 0.
  tierZero?: string;
  prepared: string; // "Prepared"
  focus: string; // "Spellcasting Focus"
  book: string; // "Spellbook"
}

/** An optional rule a power system can turn off or rename */
export interface PowerSystemLabelledRule {
  enabled: boolean;
  label: string; // 1 to 30 characters: "Ritual", "Concentration"
}

/** Optional rules. Book and focus take their names from the labels. */
export interface PowerSystemRules {
  ritual: PowerSystemLabelledRule;
  concentration: PowerSystemLabelledRule;
  book: { enabled: boolean };
  focus: { enabled: boolean };
}

/**
 * How a power's save DC and attack bonus are worked out: a base (save DC
 * only), plus the caster's ability modifier and proficiency bonus when set.
 * 5e: DC 8 + modifier + proficiency bonus; attack modifier + proficiency bonus.
 */
export interface PowerSystemFormulas {
  saveDC: { enabled: boolean; base: number; addAbility: boolean; addProficiencyBonus: boolean };
  attack: { enabled: boolean; addAbility: boolean; addProficiencyBonus: boolean };
}

/** A category powers belong to (5e: the schools of magic) */
export interface PowerCategory {
  id: string; // Stable across edits: powers point at it
  name: string; // 1 to 40 characters, unique in the power system
  description?: string; // Rich text HTML
}

/**
 * A component a power can need (5e: Verbal V, Somatic S, Material M). A
 * component can have details ("a pinch of sulfur"), a cost, and be consumed.
 */
export interface PowerComponent {
  id: string; // Stable across edits: powers point at it
  name: string; // 1 to 40 characters, unique in the power system
  abbreviation: string; // 1 to 5 characters, unique in the power system
  hasDetails: boolean;
  hasCost: boolean;
  canBeConsumed: boolean;
}

/**
 * How a resource table counts toward a multiclass character's combined
 * level: class level times fraction, rounded (5e: full casters 1, half
 * casters 0.5 rounding up, third casters 0.333 rounding down)
 */
export interface ResourceTableMulticlass {
  fraction: 1 | 0.5 | 0.333;
  rounding: "down" | "up";
}

/** One level of a singleTier table: every use is at one tier (Pact Magic) */
export interface SingleTierRow {
  uses: number; // 0 to 999
  tier: number; // 1 to the power system's maxTier
}

interface ResourceTableFields<TRecharge> {
  id: string; // Stable across edits: roles point at it
  name: string; // 1 to 40 characters, unique in the power system
  // What restores its uses: an item of the system's recharges list (an id in
  // requests, { id, name, slug } in responses)
  recharge: TRecharge;
  // null: doesn't count toward multiclassing (5e Pact Magic)
  multiclass: ResourceTableMulticlass | null;
}

/**
 * What a caster of a role can spend, by character level: rows has one entry
 * per level up to the game system's maxLevel (index = level - 1). Numbers
 * are whole, 0 to 999.
 * - slots: uses of each tier from 1 to maxTier (Full Caster level 3: [4, 2, 0, ...])
 * - singleTier: uses, all at one tier (Pact Magic)
 * - pool: points to spend, and the cost of a power of each tier from 1 to
 *   maxTier (spell points: 2, 3, 5, 6, 7, 9, 10, 11, 13)
 * - capacity: how much can be active at once; an active power occupies its
 *   tier (or a stated cost)
 * Pool and capacity tables name their unit ("Spell Points", "RAM").
 */
export type ResourceTable<TRecharge = RechargeRef> =
  | (ResourceTableFields<TRecharge> & { kind: "slots"; rows: number[][] })
  | (ResourceTableFields<TRecharge> & { kind: "singleTier"; rows: SingleTierRow[] })
  | (ResourceTableFields<TRecharge> & { kind: "pool"; unit: string; rows: number[]; tierCosts: number[] })
  | (ResourceTableFields<TRecharge> & { kind: "capacity"; unit: string; rows: number[] });

export type ResourceTableKind = ResourceTable["kind"];

/** Fields shared by every PowerSystem representation */
export interface PowerSystemFields {
  name: string; // 2 to 40 characters, unique in the game system: "Spellcasting"
  description?: string; // Rich text HTML: the rules
  labels: PowerSystemLabels;
  maxTier: number; // 0 to 20 (5e: 9)
  rules: PowerSystemRules;
  formulas: PowerSystemFormulas;
  order: number; // Display order among the game system's power systems
}

/** A power system as returned by the API */
export interface PowerSystemType extends PowerSystemFields {
  id: string;
  slug: string;
  system: string;
  categories: PowerCategory[];
  components: PowerComponent[];
  resourceTables: ResourceTable[];
  // The table a multiclass character's combined level reads from (5e: Full
  // Caster); null for none
  multiclassTable: string | null;
  createdAt: string;
  updatedAt: string;
}

/** An item with an id kept, or without one for a new item */
type WithOptionalId<T> = T extends { id: string } ? Omit<T, "id"> & { id?: string } : never;

export type PowerCategoryInput = WithOptionalId<PowerCategory>;
export type PowerComponentInput = WithOptionalId<PowerComponent>;
export type ResourceTableInput = WithOptionalId<ResourceTable<string>>;

/**
 * A power system create or update request. A create needs a name; other
 * parts left out get the 5e defaults on a create and are kept on an update.
 * Lists replace the stored ones: items with an id keep it (it must be one of
 * the power system's), items without one are new. multiclassTable is a
 * stored table's id, or null.
 */
export interface PowerSystemInput extends Partial<PowerSystemFields> {
  categories?: PowerCategoryInput[];
  components?: PowerComponentInput[];
  resourceTables?: ResourceTableInput[];
  multiclassTable?: string | null;
}
