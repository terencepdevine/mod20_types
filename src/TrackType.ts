import { SystemListItemType } from "./SystemListItemType";

/**
 * Which end of a track is bad for the character. "up-is-worse" tracks fill as
 * things go wrong (Stress, Panic); "down-is-worse" tracks drain (Sanity, Resolve).
 */
export type TrackDirection = "up-is-worse" | "down-is-worse";

/**
 * A named band of a track's values and what happens while the value is in it
 * (e.g. "Panicked" from 7 to 10).
 */
export interface TrackThreshold {
  /** Unique id of the threshold. */
  id: string;

  /** Display name of the band, e.g. "Shaken" or "Broken". */
  name: string;

  /** Lowest value in the band, inclusive, in track units (not a percentage). */
  from: number;

  /** Highest value in the band, inclusive, in track units (not a percentage). */
  to: number;

  /** Rich text HTML describing the band's effects. */
  description?: string;

  /** Roll made on entering or while in the band, as free text, e.g. "Wisdom save, DC 10". */
  roll?: string;

  /** Conditions applied while in the band: items of the system's "conditions" list. */
  conditions: Array<Pick<SystemListItemType, "id" | "name" | "slug">>;
}

/**
 * A system-defined track: a bounded numeric value a character moves along
 * (Stress, Panic, Sanity, Corruption), with thresholds that trigger effects.
 */
export interface TrackType {
  /** Unique id of the track. */
  id: string;

  /** Id of the system the track belongs to. */
  system: string;

  /** Display name, e.g. "Stress" or "Sanity". */
  name: string;

  /** URL-safe identifier, unique within the system. */
  slug: string;

  /** Rich text HTML explaining how the track works. */
  description?: string;

  /** Lowest value the track can hold. */
  min: number;

  /** Highest value the track can hold. */
  max: number;

  /** Value a new character starts at, between min and max. */
  start: number;

  /** Which end of the track is bad for the character. */
  direction: TrackDirection;

  /** Bands of the track's values, each with its own effects. */
  thresholds: TrackThreshold[];

  /** Position among the system's tracks, starting at 0. */
  order: number;
}

/**
 * One threshold in a track create or update request. A threshold with an id
 * keeps that threshold of the track; one without an id is new. Thresholds are
 * stored in the order sent.
 */
export interface TrackThresholdInput {
  /** Id of an existing threshold of this track; omitted for a new one. */
  id?: string;

  /** Display name of the band. */
  name: string;

  /** Lowest value in the band, inclusive, in track units. */
  from: number;

  /** Highest value in the band, inclusive, in track units. */
  to: number;

  /** Rich text HTML describing the band's effects. */
  description?: string;

  /** Roll made in the band, as free text. */
  roll?: string;

  /** Ids of the system's list items of kind "conditions". */
  conditions: string[];
}

/**
 * Request body for creating a track (POST /systems/:systemSlug/tracks) or
 * updating one (PATCH /systems/:systemSlug/tracks/:trackSlug, any subset of
 * fields; sent thresholds replace the track's). The slug comes from the name.
 */
export interface TrackInput {
  /** Display name, e.g. "Stress". */
  name: string;

  /** Rich text HTML explaining how the track works. */
  description?: string;

  /** Lowest value the track can hold. */
  min: number;

  /** Highest value the track can hold. */
  max: number;

  /** Value a new character starts at, between min and max. */
  start: number;

  /** Which end of the track is bad for the character. */
  direction: TrackDirection;

  /** Bands of the track's values; they may not overlap. */
  thresholds: TrackThresholdInput[];

  /** Position among the system's tracks, starting at 0; a new track goes last when omitted. */
  order?: number;
}

