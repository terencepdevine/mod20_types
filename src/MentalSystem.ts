import { MentalConditionType } from "./MentalConditionType";

/**
 * Mental/Resilience system configuration
 * Optional subsystem for tracking psychological stress, panic, sanity, etc.
 */
export interface MentalSystem {
  // Whether this system uses mental/panic mechanics
  enabled: boolean;

  // Custom name for the mental stat (e.g., "Sanity", "Grit", "Courage", "Resolve")
  statName?: string;

  // Conditions specific to this mental system
  conditions?: MentalConditionType[];

  // Percentage-based thresholds for mental state
  tiers?: Array<{
    minPercentage: number;
    maxPercentage: number;
    condition: string;
  }>;
}
