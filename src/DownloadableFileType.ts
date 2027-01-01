import { MediaFile } from "./MediaType";

/**
 * A downloadable character sheet: a PDF from the media library (mediaId) or
 * from the old PDF library (fileId, its file name). Each sheet has at least
 * one; sheets moved into the media library keep their fileId beside their
 * mediaId, and a save with both keeps only the mediaId.
 */
export interface DownloadableFileType {
  name: string;
  fileId?: string;
  mediaId?: string;
  orderby: number;
  // The PDF, in responses (from mediaId); saves ignore it
  file?: MediaFile;
}
