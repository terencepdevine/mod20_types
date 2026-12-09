export interface SystemNavigationType {
  system: string;
  systemSlug: string;
  systemId: string;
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
