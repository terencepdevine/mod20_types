/**
 * Trait request payload (create / update). The system always comes from the URL
 * (/systems/:systemSlug/traits).
 */
export interface TraitInput {
  name: string;
  description?: string;
  order?: number;
}

/**
 * Trait as returned by the API.
 */
export interface TraitType extends TraitInput {
  id: string;
  slug: string;
  system: string;
  createdAt?: string;
  updatedAt?: string;
}
