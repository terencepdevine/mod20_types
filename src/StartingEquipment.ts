import { EquipmentSummary } from "./EquipmentType";
import { Price } from "./SystemGameplay";

/** An item and how many of it: 8 Javelins */
export interface StartingEquipmentEntry<TItem = string> {
  item: TItem; // An item of the system
  quantity: number; // 1 or more
}

/**
 * One choice of starting equipment, with items, money, or both.
 * 2024 Fighter: (A) Chain Mail, Greatsword, Flail, 8 Javelins, Dungeoneer's
 * Pack and 4 GP; (B) 155 GP. The id is stable across edits.
 */
export interface StartingEquipmentOption<TItem = string> {
  id: string;
  label: string; // "A", "B": 1 to 10 characters, unique in the list
  items: StartingEquipmentEntry<TItem>[];
  money?: Price;
}

/**
 * What a character starts with, as 1 to 4 options to choose from, plus an
 * optional note. Shared by everything that grants starting equipment (roles,
 * and later backgrounds).
 */
export interface StartingEquipment<TItem = string> {
  options: StartingEquipmentOption<TItem>[];
  note?: string; // Up to 500 characters
}

/** As returned by the API: items as summaries (name and slug for links) */
export type StartingEquipmentType = StartingEquipment<EquipmentSummary>;

/**
 * In a request. Options with an id keep it (it must be one of the stored
 * options); options without one are new.
 */
export interface StartingEquipmentInput {
  options: Array<Omit<StartingEquipmentOption, "id"> & { id?: string }>;
  note?: string;
}
