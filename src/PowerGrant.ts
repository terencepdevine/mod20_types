import { AbilityType } from "./AbilityType";
import { FeatureUses } from "./FeatureType";
import { PowerSystemSummary } from "./PowerCasting";
import { PowerCategorySummary, PowerListRole, PowerListSubrole } from "./PowerType";
import { ScalingAmount } from "./ScalingAmount";
import { RechargeRef } from "./SystemListItemType";

/**
 * How granted powers are cast when not through the character's own casting
 * (Drow: once per Long Rest without a slot): uses, whether they need the
 * power system's resource, and the casting ability (or "choice": the
 * player picks, as with Magic Initiate)
 */
export interface PowerGrantCasting<TAbility, TRecharge> {
  uses?: FeatureUses<TAbility, TRecharge>;
  withoutResource: boolean;
  ability?: TAbility | "choice";
}

/** A granted power, from a character level when set (Life Domain: 3, 5, 7, 9) */
export interface GrantedPower<TPower> {
  power: TPower;
  minLevel?: number; // 1 to the system's max level
}

/**
 * Specific powers: Life Domain spells (always prepared, from levels 3, 5, 7
 * and 9), Drow lineage spells
 */
export interface FixedPowerGrant<TSystem, TPower, TAbility, TRecharge> {
  type: "fixed";
  powerSystem: TSystem;
  powers: GrantedPower<TPower>[]; // 1 to 20, distinct, of that power system
  alwaysPrepared: boolean;
  casting?: PowerGrantCasting<TAbility, TRecharge>;
}

/**
 * Which powers a choice picks from; every part set narrows it. Magic
 * Initiate: tier 0 from the Cleric, Druid or Wizard list (roles).
 */
export interface PowerGrantFilter<TRole, TSubrole, TCategory> {
  roles?: TRole[]; // On any of these roles' lists
  subroles?: TSubrole[];
  categories?: TCategory[]; // Of the power system's categories
  tiers?: number[]; // 0 to its maxTier
  ritual?: boolean; // Only rituals (when it has them)
}

/** Powers the player chooses: "Choose 2 Cantrips from the Wizard spell list" */
export interface ChoicePowerGrant<TSystem, TAbility, TRole, TSubrole, TCategory, TRecharge> {
  type: "choice";
  powerSystem: TSystem;
  count: ScalingAmount<TAbility>;
  filter: PowerGrantFilter<TRole, TSubrole, TCategory>;
  alwaysPrepared: boolean;
  casting?: PowerGrantCasting<TAbility, TRecharge>;
}

/**
 * Powers granted by a feature (of a role, subrole, feat or background), a
 * race trait or a race lineage level. Ids in requests, populated in
 * responses.
 */
export type PowerGrant<TSystem, TPower, TAbility, TRole, TSubrole, TCategory, TRecharge> =
  | FixedPowerGrant<TSystem, TPower, TAbility, TRecharge>
  | ChoicePowerGrant<TSystem, TAbility, TRole, TSubrole, TCategory, TRecharge>;

/** A granted power as a grant shows it */
export interface PowerSummary {
  id: string;
  name: string;
  slug: string;
  tier: number;
}

export type PowerGrantInput = PowerGrant<string, string, string, string, string, string, string>;
export type PowerGrantType = PowerGrant<
  PowerSystemSummary,
  PowerSummary,
  AbilityType,
  PowerListRole,
  PowerListSubrole,
  PowerCategorySummary,
  RechargeRef
>;
