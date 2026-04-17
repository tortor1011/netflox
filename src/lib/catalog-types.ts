export type ContentType = "movie" | "series" | "anime" | "documentary";

export type Region = "thai" | "chinese" | "korean" | "international";

export type Genre =
  | "romance"
  | "comedy"
  | "action"
  | "sci-fi"
  | "horror"
  | "thriller"
  | "drama"
  | "family"
  | "mystery"
  | "historical"
  | "documentary";

export interface ContentItem {
  id: string;
  slug: string;
  title: string;
  synopsis: string;
  type: ContentType;
  region: Region;
  genres: Genre[];
  year: number;
  maturity: string;
  durationMinutes: number;
  seasons?: number;
  episodes?: number;
  heroTagline: string;
  embedUrl: string;
  fallbackUrl: string;
  rankScore: number;
  featured?: boolean;
}

export interface ContinueWatchingItem {
  contentId: string;
  progressPercent: number;
  updatedAtIso: string;
}

export interface DemoUserState {
  userId: string;
  likedIds: string[];
  continueWatching: ContinueWatchingItem[];
}

export interface HomeRow {
  id: string;
  title: string;
  description: string;
  items: ContentItem[];
}

export interface SearchFilters {
  query?: string;
  type?: ContentType;
  region?: Region;
  genre?: Genre;
}
