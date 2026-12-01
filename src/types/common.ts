export type ID = string;

export type ISODate = string;

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface ApiError {
  message: string;
  code?: string;
}

export interface Coordinates {
  latitude: number;
  longitude: number;
}