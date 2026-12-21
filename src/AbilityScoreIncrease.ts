import { AbilityType } from "./AbilityType";

/**
 * Points a character adds to ability scores, shared by feats and
 * backgrounds. abilities are the ones the points can go to; empty means any
 * ability of the system. No ability gains more than maxPerAbility, and none
 * goes above scoreMaximum.
 * - Ability Score Improvement feat: { abilities: [], points: 2, maxPerAbility: 2, scoreMaximum: 20 }
 * - Grappler: { abilities: [Str, Dex], points: 1, maxPerAbility: 1, scoreMaximum: 20 }
 * - Epic Boon: { abilities: [], points: 1, maxPerAbility: 1, scoreMaximum: 30 }
 * - Soldier background: { abilities: [Str, Dex, Con], points: 3, maxPerAbility: 2, scoreMaximum: 20 }
 */
export interface AbilityScoreIncrease<TAbility> {
  abilities: TAbility[]; // Distinct abilities of the system; empty = any
  points: number; // 1 to 10
  maxPerAbility: number; // 1 to points
  scoreMaximum: number; // 1 to 100
}

/** In a request: ability ids */
export type AbilityScoreIncreaseInput = AbilityScoreIncrease<string>;
/** As returned by the API: abilities populated */
export type AbilityScoreIncreaseType = AbilityScoreIncrease<AbilityType>;
