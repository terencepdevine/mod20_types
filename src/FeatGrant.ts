import { AbilityType } from "./AbilityType";
import { FeatSummary } from "./FeatType";
import { ScalingAmount } from "./ScalingAmount";

/** A feat category a grant points at, with its slug for links */
export interface FeatCategorySummary {
  id: string;
  name: string;
  slug: string;
}

/**
 * Feats a feature or race trait grants:
 * - fixed: every one of feats ("You gain the Alert feat")
 * - choice: count feats of the player's choice from the categories, or only
 *   from feats when set (they must be in the categories). "Gain the Ability
 *   Score Improvement feat or another General feat" = choice of 1 from
 *   General; Fighting Style = 1 from Fighting Style; Epic Boon = 1 from Epic
 *   Boon; Human Versatile = 1 from Origin. A choice has categories, feats or
 *   both.
 */
export type FeatGrant<TAbility, TCategory, TFeat> =
  | { type: "fixed"; feats: TFeat[] }
  | { type: "choice"; count: ScalingAmount<TAbility>; categories: TCategory[]; feats?: TFeat[] };

/** In a request: ids */
export type FeatGrantInput = FeatGrant<string, string, string>;
/** As returned by the API: abilities populated, categories and feats as summaries */
export type FeatGrantType = FeatGrant<AbilityType, FeatCategorySummary, FeatSummary>;
