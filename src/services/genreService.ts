import { tmdbClient } from "@/api/tmdbClient";
import { TMDB_ENDPOINTS } from "@/api/endpoints";
import { MAX_TOTAL_PAGES } from "@/constants";
import type { PaginatedResponse, Genre } from "@/types/common";
import type { Movie } from "@/types/movie";
import type { TV } from "@/types/tv";

type TMDBMovie = {
  id: number;
  title: string;
  original_title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  popularity: number;
};

type TMDBTV = {
  id: number;
  name: string;
  original_name: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  first_air_date: string;
  vote_average: number;
  popularity: number;
};

type TMDBMovieResponse = PaginatedResponse<TMDBMovie>;
type TMDBTVResponse = PaginatedResponse<TMDBTV>;

export const getGenreList = async (
  type: "movie" | "tv"
): Promise<Genre[]> => {
  const endpoint =
    type === "movie"
      ? TMDB_ENDPOINTS.genreMovieList
      : TMDB_ENDPOINTS.genreTVList;

  const data = await tmdbClient<{ genres: Genre[] }>(endpoint, {
    params: { language: "en-US" },
  });
  return data.genres;
};

export const getMoviesByGenre = async (
  genreId: number,
  page: number = 1
): Promise<{ movies: Movie[]; totalPages: number }> => {
  const data = await tmdbClient<TMDBMovieResponse>(
    TMDB_ENDPOINTS.discoverMovie,
    { params: { with_genres: genreId, page, language: "en-US", sort_by: "popularity.desc" } }
  );

  return {
    movies: data.results.map((m) => ({
      id: m.id,
      title: m.title,
      original_title: m.original_title,
      overview: m.overview,
      poster_path: m.poster_path,
      backdrop_path: m.backdrop_path,
      release_date: m.release_date,
      vote_average: m.vote_average,
      popularity: m.popularity,
    })),
    totalPages: Math.min(data.total_pages, MAX_TOTAL_PAGES),
  };
};

export const getTVByGenre = async (
  genreId: number,
  page: number = 1
): Promise<{ tvShows: TV[]; totalPages: number }> => {
  const data = await tmdbClient<TMDBTVResponse>(
    TMDB_ENDPOINTS.discoverTV,
    { params: { with_genres: genreId, page, language: "en-US", sort_by: "popularity.desc" } }
  );

  return {
    tvShows: data.results.map((s) => ({
      id: s.id,
      name: s.name,
      original_name: s.original_name,
      overview: s.overview,
      poster_path: s.poster_path,
      backdrop_path: s.backdrop_path,
      first_air_date: s.first_air_date,
      vote_average: s.vote_average,
      popularity: s.popularity,
    })),
    totalPages: Math.min(data.total_pages, MAX_TOTAL_PAGES),
  };
};
