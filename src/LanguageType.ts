/**
 * Language request payload (create / update). The system always comes from the URL
 * (/systems/:systemSlug/languages).
 */
export interface LanguageInput {
  name: string;
  description?: string;
  order?: number;
}

/**
 * Language as returned by the API.
 */
export interface LanguageType extends LanguageInput {
  id: string;
  slug: string;
  system: string;
  createdAt?: string;
  updatedAt?: string;
}
