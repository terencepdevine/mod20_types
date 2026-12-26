import { AbilityType } from "./AbilityType";

/** How a level amount with a divisor rounds: down unless it says up */
export type ScalingAmountRounding = "down" | "up";

/**
 * One part of a ScalingAmount. Abilities are ids in requests and populated
 * in responses; a column is the id of a column of the owning role
 * (RoleColumn) whose format holds numbers (number, bonus or distance).
 */
export type ScalingAmountPart<Ability> =
  // A whole number of 1 or more: "2"
  | { type: "fixed"; value: number }
  // "equal to your Proficiency Bonus"
  | { type: "proficiencyBonus" }
  // "your Charisma modifier (minimum of once)". minimum, a whole number of
  // 0 or more, is the lowest the whole amount can be; at most one part has it
  | { type: "abilityModifier"; ability: Ability; minimum?: number }
  // "the Rages column at your level". In a role request it can also be a
  // new column's key (RoleColumnInput.key)
  | { type: "column"; column: string }
  // Your level x multiplier / divisor, rounded (down unless rounding is
  // "up"); whole numbers of 1 or more. "5 x your level" (Lay on Hands):
  // multiplier 5. "Half your level, rounded up": multiplier 1, divisor 2,
  // rounding "up".
  | { type: "level"; multiplier: number; divisor?: number; rounding?: ScalingAmountRounding };

/**
 * A number that can scale with the character, shared by everything that
 * counts something (feature uses, choice counts): one part, plus another
 * one (which has no plus of its own). "Twice your Wizard level plus your
 * Intelligence modifier": { type: "level", multiplier: 2, plus: { type:
 * "abilityModifier", ability } }. The result is never below 1, or below the
 * minimum an abilityModifier part sets (0 lets it be 0).
 */
export type ScalingAmount<Ability> = ScalingAmountPart<Ability> & { plus?: ScalingAmountPart<Ability> };

export type ScalingAmountKind = ScalingAmountPart<unknown>["type"];

export type ScalingAmountInput = ScalingAmount<string>;
export type ScalingAmountType = ScalingAmount<AbilityType>;
