/**
 * What a system calls the things it has, for display only. Code, routes and
 * data keep the built-in names. This file is the one place the defaults and
 * the plural rule live: the API and the client both import it (it is the
 * package's only runtime code, plain values with no imports).
 */

/** Everything a system can rename */
export type LabelledEntity =
  | "race"
  | "role"
  | "subrole"
  | "equipment"
  | "feat"
  | "background"
  | "trait"
  | "feature"
  | "lineage"
  | "language"
  | "skill"
  | "ability"
  | "condition"
  | "level"
  | "proficiencyBonus"
  | "hitDie"
  | "hitPoints"
  | "armorClass"
  | "savingThrow";

/**
 * What a system calls one kind of entity. A missing plural is derived from
 * the singular (derivePlural).
 */
export interface SystemEntityLabel {
  singular?: string; // e.g. "Species"; max 30 characters
  plural?: string; // e.g. "Species"; max 30 characters
}

/**
 * The labels a system sets (only those it sets; the rest use LABEL_DEFAULTS).
 * Races called "Species", roles "Class", hit points "Stamina". A key that
 * isn't a LabelledEntity is refused.
 */
export type SystemLabels = Partial<Record<LabelledEntity, SystemEntityLabel>>;

export const LABEL_MAX_LENGTH = 30;

/** The defaults, in the order the admin form lists them */
export const LABEL_DEFAULTS: Readonly<Record<LabelledEntity, Required<SystemEntityLabel>>> = {
  race: { singular: "Race", plural: "Races" },
  role: { singular: "Role", plural: "Roles" },
  subrole: { singular: "Subrole", plural: "Subroles" },
  equipment: { singular: "Equipment", plural: "Equipment" },
  feat: { singular: "Feat", plural: "Feats" },
  // A sci-fi system might say "Origin"
  background: { singular: "Background", plural: "Backgrounds" },
  trait: { singular: "Trait", plural: "Traits" },
  feature: { singular: "Feature", plural: "Features" },
  lineage: { singular: "Lineage", plural: "Lineages" },
  language: { singular: "Language", plural: "Languages" },
  skill: { singular: "Skill", plural: "Skills" },
  ability: { singular: "Ability", plural: "Abilities" },
  condition: { singular: "Condition", plural: "Conditions" },
  level: { singular: "Level", plural: "Levels" },
  proficiencyBonus: { singular: "Proficiency Bonus", plural: "Proficiency Bonuses" },
  hitDie: { singular: "Hit Point Die", plural: "Hit Point Dice" },
  hitPoints: { singular: "Hit Point", plural: "Hit Points" },
  armorClass: { singular: "Armor Class", plural: "Armor Classes" },
  savingThrow: { singular: "Saving Throw", plural: "Saving Throws" }
};

export const LABELLED_ENTITIES = Object.keys(LABEL_DEFAULTS) as LabelledEntity[];

/** A plural from a singular: add "s", unless it already ends in "s" ("Species") */
export const derivePlural = (singular: string): string => (/s$/i.test(singular) ? singular : `${singular}s`);

/**
 * An entity's display name: the system's label, or the default. Only the
 * singular set means a derived plural; nothing set means the default pair.
 */
export const entityLabel = (labels: SystemLabels | null | undefined, entity: LabelledEntity, plural = false): string => {
  const label = labels?.[entity];
  if (!plural) return label?.singular || LABEL_DEFAULTS[entity].singular;
  return label?.plural || (label?.singular ? derivePlural(label.singular) : LABEL_DEFAULTS[entity].plural);
};
