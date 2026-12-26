import { AbilityType } from "./AbilityType";
import { ProficiencyGrantInput, ProficiencyGrantType, ProficiencyOptionType } from "./ProficiencyGrant";
import { WeaponKind } from "./EquipmentType";
import { RechargeRef } from "./SystemListItemType";
import { ScalingAmount, ScalingAmountInput } from "./ScalingAmount";
import { FeatGrantInput, FeatGrantType } from "./FeatGrant";
import { PowerGrantInput, PowerGrantType } from "./PowerGrant";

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
 * Mongoose model names that can own features. Role and subrole features are
 * gained at a level; race, feat and background features have none.
 */
export type FeatureEntityType = "Role" | "Subrole" | "Race" | "Feat" | "Background";

/**
 * Uses regained by a different recharge than the one that restores them all
 * (Rage: 1 on a Short Rest)
 */
export interface FeaturePartialRegain<Ability, Recharge> {
  recharge: Recharge;
  amount: ScalingAmount<Ability>;
}

/**
 * How often a feature can be used. recharge, an item of the system's
 * recharges list, restores every use; partialRegain, with another recharge,
 * restores some. Recharges are ids in requests and { id, name, slug } in
 * responses.
 * Rage: { amount: Rages column, recharge: Long Rest, partialRegain: { recharge: Short Rest, amount: 1 } }.
 * Bardic Inspiration: { amount: Charisma modifier (minimum 1), recharge: Long Rest }.
 */
export interface FeatureUses<Ability, Recharge> {
  amount: ScalingAmount<Ability>;
  recharge: Recharge;
  partialRegain?: FeaturePartialRegain<Ability, Recharge>;
}

export type FeatureUsesInput = FeatureUses<string, string>;
export type FeatureUsesType = FeatureUses<AbilityType, RechargeRef>;

/**
 * One option of a feature choice (a Fighting Style, a Metamagic option, an
 * Eldritch Invocation). The id is stable across edits, so a character can
 * record its pick. Picking it grants proficiencies, feats and powers, with
 * the same rules as on the feature itself (Divine Order: Protector grants
 * Martial weapons and Heavy armor training).
 */
export interface FeatureChoiceOptionFields {
  name: string; // 1-80 characters, unique within the choice
  description?: string; // Rich text HTML
  // Lowest character level the option can be picked at, from the feature's
  // level to the system's max level (Invocations: level 5+)
  minLevel?: number;
  // Plain text, up to 200 characters: "Pact of the Blade"
  prerequisite?: string;
}

export interface FeatureChoiceOption extends FeatureChoiceOptionFields {
  id: string;
  proficiencies: ProficiencyGrantType[];
  featGrants: FeatGrantType[];
  powerGrants: PowerGrantType[];
}

/**
 * A choice a feature offers: pick count of its options. "Choose 2 Metamagic
 * options"; Eldritch Invocations counts a class table column. Ids are stable
 * across edits.
 */
export interface FeatureChoice<Ability> {
  id: string;
  name: string; // 1-80 characters, unique within the feature
  count: ScalingAmount<Ability>;
  options: FeatureChoiceOption[]; // 1 to 60
}

export type FeatureChoiceType = FeatureChoice<AbilityType>;

/**
 * A choice in a request. Choices and options with an id keep it; those
 * without one are new.
 */
/** An option in a request; fields other than these are refused */
export interface FeatureChoiceOptionInput extends FeatureChoiceOptionFields {
  id?: string;
  proficiencies?: ProficiencyGrantInput[];
  featGrants?: FeatGrantInput[];
  powerGrants?: PowerGrantInput[];
}

export interface FeatureChoiceInput {
  id?: string;
  name: string;
  count: ScalingAmountInput;
  options: FeatureChoiceOptionInput[];
}

/**
 * Weapon Mastery a feature grants: the mastery properties of count kinds of
 * weapons, chosen from the categories (and, optionally, only melee or only
 * ranged ones). 2024 Fighter: count from a Weapon Mastery column, Simple and
 * Martial. Barbarian: 2 rising to 4, Simple and Martial melee.
 */
export interface FeatureWeaponMastery<Ability, Category> {
  count: ScalingAmount<Ability>;
  categories: Category[]; // weapon-categories items, at least one
  kind?: WeaponKind;
}

export type FeatureWeaponMasteryInput = FeatureWeaponMastery<string, string>;
export type FeatureWeaponMasteryType = FeatureWeaponMastery<AbilityType, ProficiencyOptionType>;

export interface FeatureType {
  id: string;
  name: string;
  description?: string;

  // Level when this feature is gained (for role and subrole features)
  // Null/undefined for features that aren't level-gated (race traits, feat benefits)
  level?: number;

  // Entity that owns this feature
  entity: string;              // ID of the owning role/race/background
  entityType: FeatureEntityType; // Mongoose model name of the owner

  // System this belongs to
  system: string;

  // Optional ordering for display (within a level or entity)
  order?: number;

  uses?: FeatureUsesType;
  // Proficiencies or expertise the feature grants
  proficiencies: ProficiencyGrantType[];
  // Id of an earlier feature (same owner, lower level) this one improves:
  // Improved Brutal Strike improves Brutal Strike
  improves?: string;
  // Whether the name appears in the class table's Features column
  showInTable: boolean;
  // Choices the feature offers (Fighting Style, Metamagic), at most 5
  choices: FeatureChoiceType[];
  weaponMastery?: FeatureWeaponMasteryType;
  // Feats the feature grants (Fighting Style, Epic Boon), at most 5
  featGrants: FeatGrantType[];
  // Powers the feature grants (Domain Spells, Magic Initiate), at most 5
  powerGrants: PowerGrantType[];

  createdAt?: string;
  updatedAt?: string;
}

/**
 * Feature request payload (create / update). The owner and system come from
 * the URL. A create needs a name and, for levelled owners, a level. null
 * clears uses, improves and weaponMastery.
 */
export interface FeatureInput {
  name?: string;
  description?: string | null;
  level?: number;
  order?: number;
  uses?: FeatureUsesInput | null;
  proficiencies?: ProficiencyGrantInput[];
  improves?: string | null;
  showInTable?: boolean;
  choices?: FeatureChoiceInput[];
  weaponMastery?: FeatureWeaponMasteryInput | null;
  featGrants?: FeatGrantInput[];
  powerGrants?: PowerGrantInput[];
}

/**
 * One feature's place in a reorder request
 * (PATCH .../features/order). Role and subrole features move within and
 * between levels; a feat's features have no level, only an order.
 */
export interface FeatureOrderInput {
  id: string;
  level?: number; // Required for role and subrole features, absent for a feat's
  order: number;
}
