import { MediaFile } from "./MediaType";

/**
 * A downloadable character sheet: a PDF from the media library (mediaId) or
 * from the old PDF library (fileId, its file name). Each sheet has one of
 * the two.
 */
export interface DownloadableFileType {
  name: string;
  fileId?: string;
  mediaId?: string;
  orderby: number;
  // The PDF, in responses (from mediaId); saves ignore it
  file?: MediaFile;
}
