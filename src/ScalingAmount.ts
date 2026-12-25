import { AbilityType } from "./AbilityType";

/**
 * A number that can scale with the character, shared by everything that
 * counts something (feature uses, choice counts). Abilities are ids in
 * requests and populated in responses; a column is the id of a column of the
 * owning role (RoleColumn).
 */
export type ScalingAmount<Ability> =
  // A whole number of 1 or more: "2"
  | { type: "fixed"; value: number }
  // "equal to your Proficiency Bonus"
  | { type: "proficiencyBonus" }
  // "your Charisma modifier (minimum of once)"; minimum is 1 or more
  | { type: "abilityModifier"; ability: Ability; minimum?: number }
  // "the Rages column at your level". In a role request it can also be a
  // new column's key (RoleColumnInput.key)
  | { type: "column"; column: string }
  // "5 x your level" (Lay on Hands); multiplier is a whole number of 1 or more
  | { type: "level"; multiplier: number };

export type ScalingAmountKind = ScalingAmount<unknown>["type"];

export type ScalingAmountInput = ScalingAmount<string>;
export type ScalingAmountType = ScalingAmount<AbilityType>;
