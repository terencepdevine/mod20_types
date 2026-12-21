/**
 * Language request payload (create / update). The system always comes from the URL
 * (/systems/:systemSlug/languages).
 */
export interface LanguageInput {
  name: string;
  description?: string;
  order?: number;
  // A language-categories list item id (2024: Standard or Rare). A language
  // choice can offer a category: "Choose 2 Standard languages".
  category?: string;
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
