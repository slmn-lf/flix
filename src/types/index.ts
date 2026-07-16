/**
 * Barrel export for all public types
 * Simplifies imports across the application
 */

// Domain types
export type { Movie, MovieDetail } from "./movie";
export type { TV, TVDetail, Season, Episode } from "./tv";
export type { FeaturedMovie } from "./featured";

// Shared types
export type {
  MediaBase,
  PaginatedResponse,
  Genre,
  ProductionCompany,
  ProductionCountry,
  SpokenLanguage,
  Network,
  Creator,
  CastMember,
  CrewMember,
  Credits,
  Video,
} from "./common";

// Component props
export type { MovieCard } from "./movie-card";

// Hook state
export type { UseFetchState } from "./hooks";

// Utility types
export type { ImageSize, ImageType } from "./image";
export { IMAGE_SIZES } from "./image";
