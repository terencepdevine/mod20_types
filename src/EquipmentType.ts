import { GalleryImage, MediaImage } from "./MediaType";
import { AbilityType } from "./AbilityType";
import { ProficiencyOptionType } from "./ProficiencyGrant";
import { Price } from "./SystemGameplay";
import { ListItemRef } from "./ListQuery";

/**
 * What an item of equipment is. Each type has its own details, stored under
 * the field of the same name (a weapon's under `weapon`). The type is chosen
 * when the item is created and can't change.
 */
export type EquipmentKind = "weapon" | "armor" | "tool" | "gear" | "pack";

/** How a weapon attacks. A thrown melee weapon (Dagger) is melee. */
export type WeaponKind = "melee" | "ranged";

/** A range in the system's distance unit: normal and long (80/320). */
export interface EquipmentRange {
  normal: number; // 1 or more
  long: number; // normal or more
}

/**
 * A property a weapon has, with the details 5e writes after it:
 * "Ammunition (Range 80/320; Arrow)", "Thrown (Range 20/60)",
 * "Versatile (1d10)". At most one property of a weapon has each detail.
 */
export interface WeaponPropertyEntry<TList = string, TItem = string> {
  property: TList; // weapon-properties item
  range?: EquipmentRange;
  versatileDice?: string; // NdM: the damage used with two hands
  ammunition?: TItem; // A gear item the weapon fires (Arrow)
}

export interface WeaponDamage<TList = string> {
  dice: string; // NdM (1d8), or a flat number (Blowgun: 1)
  damageType: TList; // damage-types item
}

/** A weapon's details. A ranged weapon has a range on one of its properties. */
export interface WeaponDetails<TList = string, TItem = string> {
  category: TList; // weapon-categories item (Simple, Martial)
  kind: WeaponKind;
  damage: WeaponDamage<TList>;
  properties: WeaponPropertyEntry<TList, TItem>[]; // Distinct properties
  mastery?: TList; // mastery-properties item
}

/**
 * The Armor Class armor gives. Body armor sets a base AC (11) plus an
 * ability's modifier, up to max when set (5e medium armor: Dexterity, max
 * 2). A shield adds its base to AC instead (isBonus: +2) and adds no
 * ability. Abilities are ids in requests, populated in responses.
 */
export interface ArmorClass<TAbility = string> {
  base: number; // 0 to 30
  ability?: { ability: TAbility; max?: number }; // max: 0 to 10; not with isBonus
  isBonus: boolean;
}

/** An ability score armor needs, or its wearer is slowed (Plate: Strength 15) */
export interface ArmorRequirement<TAbility = string> {
  ability: TAbility;
  score: number; // 1 to 30
}

export interface ArmorDetails<TList = string, TAbility = string, TSkill = string> {
  category: TList; // armor-categories item (Light Armor ... Shield)
  armorClass: ArmorClass<TAbility>;
  requirement?: ArmorRequirement<TAbility>;
  disadvantageSkill?: TSkill; // A skill its wearer has Disadvantage on (Stealth)
}

/** Something a tool can be used for, with its DC when it has one. */
export interface ToolUtilize {
  text: string; // 1 to 200 characters
  dc?: number; // 1 to 30
}

export interface ToolDetails<TList = string, TAbility = string, TItem = string> {
  // tool-proficiencies item: owning the tool and being proficient line up
  proficiency: TList;
  ability: TAbility; // The system ability its checks use
  utilize: ToolUtilize[];
  craft: TItem[]; // Distinct items the tool can make
}

export interface GearDetails<TList = string> {
  category: TList; // gear-categories item
}

export interface PackEntry<TItem = string> {
  item: TItem; // Any item but a pack
  quantity: number; // 1 to 1000
}

export interface PackDetails<TItem = string> {
  contents: PackEntry<TItem>[]; // At least one, distinct items
}

/** Every type's details, by type. */
export interface EquipmentDetailsByKind<TList = string, TAbility = string, TItem = string> {
  weapon: WeaponDetails<TList, TItem>;
  armor: ArmorDetails<TList, TAbility, TList>;
  tool: ToolDetails<TList, TAbility, TItem>;
  gear: GearDetails<TList>;
  pack: PackDetails<TItem>;
}

/**
 * An item's type with its details: { type: "weapon", weapon: {...} } and so
 * on. Only the type's own details are present.
 */
export type EquipmentVariant<TList = string, TAbility = string, TItem = string> = {
  [K in EquipmentKind]: { type: K } & Record<K, EquipmentDetailsByKind<TList, TAbility, TItem>[K]>;
}[EquipmentKind];

/** Another item an item points at (ammunition, a craft, a pack's contents). */
export interface EquipmentSummary {
  id: string;
  name: string;
  slug: string;
  type: EquipmentKind;
}

/** Fields shared by every type. */
export interface EquipmentFields {
  name: string; // 2 to 60 characters, unique per system
  description?: string; // Rich text HTML
  cost?: Price;
  weight?: number; // In the system's weight unit: 0 or more, decimals allowed
  images: GalleryImage[];
}

/**
 * An item as returned by the API: list items and abilities populated, other
 * items as summaries. The cost's currency is an id; format it with the
 * system's currencies.
 */
export type EquipmentType = EquipmentFields & {
  id: string;
  slug: string;
  system: string;
  createdAt: string;
  updatedAt: string;
} & EquipmentVariant<ProficiencyOptionType, AbilityType, EquipmentSummary>;

/**
 * An item create or update request, with ids. A create needs a name, a type
 * and that type's details; an update can't change the type, and replaces the
 * details it sends whole. Details of another type are refused. null clears
 * cost and weight.
 */
export interface EquipmentInput {
  name?: string;
  type?: EquipmentKind;
  description?: string;
  cost?: Price | null;
  weight?: number | null;
  images?: GalleryImage[];
  weapon?: WeaponDetails;
  armor?: ArmorDetails;
  tool?: ToolDetails;
  gear?: GearDetails;
  pack?: PackDetails;
}

/**
 * A type's details as an equipment table row shows them: a weapon's
 * category, kind, damage, properties and mastery; armor's category, Armor
 * Class, Strength and Stealth; a tool's ability; gear's category (a pack's
 * row has no details). List items
 * carry their id and name; their descriptions are in the system's lists.
 */
export interface EquipmentListDetailsByKind {
  weapon: {
    category: ListItemRef;
    kind: WeaponKind;
    damage: WeaponDamage<ListItemRef>;
    properties: WeaponPropertyEntry<ListItemRef, EquipmentSummary>[];
    mastery?: ListItemRef;
  };
  armor: ArmorDetails<ListItemRef, ListItemRef & { abbr?: string }, ListItemRef>;
  tool: { ability: ListItemRef & { abbr?: string } };
  gear: GearDetails<ListItemRef>;
}

/**
 * An item in a list: what a table row, card or picker shows. Only the type's
 * own row details are present ({ type: "weapon", weapon: {...} }). The
 * single-item route returns the whole EquipmentType.
 */
export type EquipmentListSummary = {
  id: string;
  name: string;
  slug: string;
  cost?: Price;
  weight?: number;
  imageId?: string; // The first gallery image
  image?: MediaImage; // Responses only
} & (
  | {
      [K in keyof EquipmentListDetailsByKind]: { type: K } & Record<K, EquipmentListDetailsByKind[K]>;
    }[keyof EquipmentListDetailsByKind]
  | { type: "pack" }
);

/** Sort fields of GET /equipment (by name without ?sort=) */
export type EquipmentSortField = "name" | "type" | "weight";

/** Filters of GET /equipment beside ListQuery */
export interface EquipmentListFilters {
  type?: EquipmentKind;
}
