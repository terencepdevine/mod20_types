import { AbilityType } from "./AbilityType";
import { PowerSystemLabels, PowerSystemRules, ResourceTableKind } from "./PowerSystemType";
import { ProficiencyOptionType } from "./ProficiencyGrant";
import { ScalingAmount } from "./ScalingAmount";
import { RechargeRef } from "./SystemListItemType";

/**
 * When a caster can swap prepared powers, and how many at a time: on an item
 * of the system's recharges list (a Long Rest), or on gaining a level
 */
export interface PowerCastingChange<TRecharge> {
  when: TRecharge | "levelUp";
  count: "any" | number; // A whole number from 1 to 999
}

/**
 * How a caster casts rituals: not at all, any prepared ritual (Cleric), or
 * any ritual in their book (Wizard). Only when the power system has rituals;
 * "book" only when it has books.
 */
export type PowerCastingRitual = "none" | "prepared" | "book";

/**
 * How a role or subrole uses one power system (5e: the Spellcasting
 * feature). Ids in requests, populated in responses.
 * - ability: the casting ability (save DC and attack formulas)
 * - startLevel: the class level casting starts at (Eldritch Knight: 3)
 * - resourceTable: one of the power system's tables (Full Caster)
 * - tierZero: tier 0 powers known (cantrips; only when the power system has
 *   a tier 0), usually a class table column
 * - prepared: powers prepared, usually a class table column
 * - focus: gear categories usable as a focus (only when the power system has
 *   focuses)
 * - book: the caster keeps a book (only when the power system has books)
 */
export interface PowerCasting<TPowerSystem, TAbility, TTable, TCategory, TRecharge> {
  powerSystem: TPowerSystem;
  ability: TAbility;
  startLevel: number; // 1 to the system's max level
  resourceTable: TTable;
  tierZero?: ScalingAmount<TAbility>;
  prepared: ScalingAmount<TAbility>;
  changePrepared: PowerCastingChange<TRecharge>;
  ritual: PowerCastingRitual;
  focus: TCategory[];
  book: boolean;
  description?: string; // Rich text HTML
}

/** The power system as a casting entry shows it: its name and words */
export interface PowerSystemSummary {
  id: string;
  name: string;
  slug: string;
  labels: PowerSystemLabels;
  rules: PowerSystemRules;
}

/** A resource table as a casting entry shows it */
export interface ResourceTableSummary {
  id: string;
  name: string;
  kind: ResourceTableKind;
}

export type PowerCastingInput = PowerCasting<string, string, string, string, string>;
export type PowerCastingType = PowerCasting<PowerSystemSummary, AbilityType, ResourceTableSummary, ProficiencyOptionType, RechargeRef>;
