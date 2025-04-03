export interface DocMenuConfigT {
  id: string;
  label: {
    zh: string;
    en: string;
  };
  href?: {
    zh: string;
    en: string;
  };
  children?: Array<DocMenuConfigT>;
}

export interface DocMenuT {
  id: string;
  label: string;
  href?: string;
  children?: Array<DocMenuT>;
}

export interface CategoryMapT {
  [key: string]: {
    config: Array<DocMenuT>;
    base: string;
  };
}