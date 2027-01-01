export type PaginationLink = {
  url: string | null;
  label: string;
  active: boolean;
};

export type WithPagination<T> = {
  data: T[];
  links: PaginationLink[];
  current_page: number;
  from: number | null;
  last_page: number;
  path: string;
  per_page: number;
  to: number | null;
  total: number;
};
