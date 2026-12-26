import { AbilityType } from "./AbilityType";
import { SkillType } from "./SkillType";
import { LanguageType } from "./LanguageType";
import { ProficiencyGrantType } from "./ProficiencyGrant";

/**
 * Whether characters can take levels in more than one role, and the ability
 * score a role's multiclass prerequisites need (13 in 5e)
 */
export interface SystemMulticlassing {
  enabled: boolean;
  minimumScore: number; // A whole number from 1 to 30
}

/**
 * How characters gain hit points: at level 1 the die's maximum, its average
 * (half the die plus 1) or a roll; at each later level the average, a roll,
 * or either (the player picks). perLevelFixed, when set, is gained at each
 * later level instead of the die. The hit point ability's modifier
 * (gameplay.hitPointAbility) is added each time. 5e: max, then either.
 */
export interface SystemHitPoints {
  firstLevel: "max" | "average" | "roll";
  perLevel: "average" | "roll" | "either";
  perLevelFixed?: number; // A whole number from 1 to 999
}

/**
 * A coin of the system. value is how many of the smallest coin one is worth
 * (5e, in copper: CP 1, SP 10, EP 50, GP 100, PP 1000), so every value is a
 * whole number and the smallest is 1. The id is stable across edits: prices
 * are stored against it.
 */
export interface SystemCurrency {
  id: string;
  name: string; // 1-30 characters, unique in the system
  abbreviation: string; // 1-5 characters, unique in the system: "GP"
  value: number; // A whole number of 1 or more
}

/**
 * A currency in a gameplay save. Currencies with an id keep it (it must be
 * one of the system's); those without are new. Exactly one is the display
 * currency (prices are shown in it by default).
 */
export interface SystemCurrencyInput extends Omit<SystemCurrency, "id"> {
  id?: string;
  display?: boolean;
}

/**
 * A unit of measurement: { name: "foot", plural: "feet", abbreviation: "ft" }.
 * Generated text uses the name in compounds ("20-foot-radius Sphere") and
 * the plural for amounts ("100 feet long").
 */
export interface SystemUnit {
  name: string; // 1-20 characters
  plural: string; // 1-20 characters
  abbreviation: string; // 1-5 characters
}

/**
 * A distance unit for long ranges, measured in the distance unit:
 * { name: "mile", plural: "miles", abbreviation: "mi", perDistance: 5280 }
 */
export interface SystemLongDistanceUnit extends SystemUnit {
  perDistance: number; // How many distance units one is: a whole number from 2 to 999999
}

/**
 * The system's units: distances (speeds, ranges, areas, class table
 * distance columns), an optional long distance (ranges such as Project
 * Image's 500 miles) and weights (equipment)
 */
export interface SystemUnits {
  distance: SystemUnit; // 5e: foot, feet, ft
  // 5e: mile, miles, mi (5280 feet). Absent when the system has none; a new
  // system starts with miles.
  longDistance?: SystemLongDistanceUnit;
  weight: SystemUnit; // 5e: pound, pounds, lb
}

/**
 * A units save: each unit, or each of its fields, can be left out to keep
 * it. longDistance: null removes it, which is refused while a power's range
 * uses it.
 */
export interface SystemUnitsInput {
  distance?: Partial<SystemUnit>;
  longDistance?: Partial<SystemLongDistanceUnit> | null;
  weight?: Partial<SystemUnit>;
}

/**
 * An amount of a currency: { amount: 15, currency: <GP id> } reads "15 GP"
 */
export interface Price {
  amount: number;
  currency: string; // SystemCurrency id
}

/**
 * Gameplay mechanics and rules configuration
 * Contains core game systems, abilities, skills, and optional subsystems
 */
export interface SystemGameplay {
  // Maximum character level for this system, 1 to 100 (e.g. 5 for a horror
  // game, 20 for D&D 5e). Always present: a new system starts at 20.
  // Everything gained at a level must stay within it.
  maxLevel: number;

  // Proficiency bonus by level, indexed by level - 1: one whole number from
  // 0 to 20 per level, so its length is maxLevel. Always present: the API
  // defaults it to the 5e progression (+2 at levels 1-4 up to +6 at 17-20,
  // then +6 for every level past 20). When maxLevel changes it is padded with
  // its last value or trimmed.
  proficiencyBonus: number[];

  // The ability whose modifier adds to hit points (Constitution in 5e).
  // Always present; null when the system has none. Saved as an ability id.
  hitPointAbility: AbilityType | null;

  // The die sizes roles can have, smallest first: 1 to 10 whole numbers
  // from 2 to 100 (5e: 4, 6, 8, 10, 12). Always present. A role's hitDie is
  // one of them, and a die a role uses can't be removed.
  hitDice: number[];

  // How hit points are gained. Always present: max at level 1, then either.
  hitPoints: SystemHitPoints;

  // Multiclassing rules. Always present: on, with a minimum score of 13, by
  // default.
  multiclassing: SystemMulticlassing;

  // Coins, from the smallest. Always present: the 5e coins by default. Saved
  // as SystemCurrencyInput[].
  currencies: SystemCurrency[];
  // The id of the currency prices are shown in by default (GP in 5e). Saved
  // through SystemCurrencyInput.display.
  displayCurrency: string;

  // Always present: feet and pounds by default
  units: SystemUnits;

  // Core abilities used in this system (e.g., Strength, Dexterity, Constitution)
  abilities?: AbilityType[];

  // Available skills for characters (e.g., Acrobatics, Athletics, Stealth)
  skills?: SkillType[];

  // Available languages in this system (e.g., Common, Elvish, Dwarvish)
  languages?: LanguageType[];

  // The languages every character knows, as language grants only. Always
  // present. A new system starts with the 2024 default: Common, plus 2
  // Standard languages of the player's choice. Saved as
  // ProficiencyGrantInput[] (gameplay.startingLanguages).
  startingLanguages: ProficiencyGrantType[];

  // TODO: Add additional gameplay systems
  // - Combat rules
  // - Magic system
  // - Equipment/inventory rules
  // - Dice mechanics
}
