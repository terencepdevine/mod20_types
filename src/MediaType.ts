import { ListQuery } from "./ListQuery";

/**
 * A system's media library: its images and PDFs (/media routes, admin
 * only). Records keep storage keys, never addresses; responses give the
 * public addresses. An image's untouched original is private and no
 * response gives its address.
 */

export type MediaKind = "image" | "pdf";

/** Who made a file, shown beside it. The link is http or https. */
export interface MediaCredit {
  name: string;
  link?: string;
}

interface MediaBase {
  id: string;
  system: string;
  type: MediaKind;
  // Starts as the file name without its extension
  title: string;
  originalName: string;
  mimetype: string;
  fileSize: number;
  // Up to 20. Tags that differ only in capitals are the same tag within a
  // system, and keep the spelling first used.
  tags: string[];
  credit?: MediaCredit;
  uploadedAt: string;
}

/**
 * An image's sizes, all WebP:
 * - thumbnail: fits within 400 x 400, never enlarged
 * - large: fits within 1600 x 1600, never enlarged
 * - hero: exactly 1920 x 530, cropped to the center
 */
export interface ImageMediaUrls {
  thumbnail: string;
  large: string;
  hero: string;
}

export interface ImageMediaType extends MediaBase {
  type: "image";
  // Empty until someone writes it
  alt: string;
  // The original's size as displayed (after rotating it upright)
  dimensions: { width: number; height: number };
  urls: ImageMediaUrls;
}

export interface PdfMediaType extends MediaBase {
  type: "pdf";
  url: string;
}

export type MediaType = ImageMediaType | PdfMediaType;

/**
 * An image as entry responses include it, beside the id that points at it
 * (image beside imageId, backgroundImage beside backgroundImageId, ...).
 * Left out when the media record is missing. Saves ignore it.
 */
export interface MediaImage {
  id: string;
  alt: string;
  // The original's size as displayed
  width: number;
  height: number;
  urls: ImageMediaUrls;
  credit?: MediaCredit;
}

/** A PDF as entry responses include it (file on a character sheet) */
export interface MediaFile {
  id: string;
  title: string;
  url: string;
  fileSize: number;
  credit?: MediaCredit;
}

/** A gallery entry: the image id and its position, and the image in responses */
export interface GalleryImage {
  imageId: string;
  orderby: number;
  image?: MediaImage;
}

/** What a media record is used by: the fields of entries that point at it */
export type MediaUsageEntry =
  | "race"
  | "role"
  | "subrole"
  | "background"
  | "equipment"
  | "feat"
  | "power"
  | "system";

export type MediaUsageField =
  | "gallery"
  | "backgroundImage"
  | "featuredImage"
  | "thumbnailImage"
  | "characterSheets";

export interface MediaUsage {
  type: MediaUsageEntry;
  id: string;
  name: string;
  slug: string;
  field: MediaUsageField;
  // A subrole's role, for its link
  roleSlug?: string;
}

/** GET /media/:id */
export type MediaDetailType = MediaType & { usedIn: MediaUsage[] };

/**
 * PATCH /media/:id: only these change. alt is for images only; credit null
 * removes it.
 */
export interface MediaInput {
  title?: string;
  alt?: string;
  tags?: string[];
  credit?: MediaCredit | null;
}

/**
 * GET /media: systemId is required. type and tags filter (tags: any of
 * them); search looks in the title, file name, alt text, tags and credit
 * name.
 */
export interface MediaListQuery extends ListQuery<"uploadedAt" | "title"> {
  systemId: string;
  type?: MediaKind;
  tags?: string[];
}
