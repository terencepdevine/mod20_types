import { MediaImage } from "./MediaType";
/**
 * Introduction section for RPG systems
 * Contains all introductory content and CMS fields for system overview
 */
export interface SystemIntroduction {
  // Brief description for cards/listings
  excerpt?: string;

  // Full introductory content (rich text/markdown)
  introduction?: string;

  // Featured image for system (hero/background)
  featuredImageId?: string;
  featuredImage?: MediaImage; // Responses only

  // Thumbnail image for system (header/navigation)
  thumbnailImageId?: string;
  thumbnailImage?: MediaImage; // Responses only

  // TODO: Add welcome content fields
  // - Welcome to MOD20
  // - Using These Docs
  // - How to Play
}
