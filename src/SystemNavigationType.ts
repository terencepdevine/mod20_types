import { MediaImage } from "./MediaType";

export interface SystemNavigationType {
  system: string;
  systemSlug: string;
  systemId: string;
  // What the page header shows
  backgroundImageId?: string;
  backgroundImage?: MediaImage;
  thumbnailImageId?: string;
  thumbnailImage?: MediaImage;
  navigation: SystemNavigationItemType[];
}

export interface SystemNavigationItemType {
  name: string;
  slug: string;
  systemId: string;
  children: SystemNavigationChildType[];
}

export interface SystemNavigationChildType {
  name: string;
  slug: string;
  children?: SystemNavigationGrandchildType[];
}

export interface SystemNavigationGrandchildType {
  name: string;
  slug: string;
}
