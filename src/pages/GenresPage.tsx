import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getGenreList } from "@/services/genreService";
import type { Genre } from "@/types/common";
import useSEO from "@/hooks/useSEO";

const GenresPage = () => {
  useSEO({
    title: "Genre",
    description:
      "Jelajahi film dan series berdasarkan genre. Dari action, horror, comedy, hingga drama semua ada.",
  });
  const [movieGenres, setMovieGenres] = useState<Genre[]>([]);
  const [tvGenres, setTvGenres] = useState<Genre[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getGenreList("movie"), getGenreList("tv")])
      .then(([movies, tv]) => {
        setMovieGenres(movies);
        setTvGenres(tv);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="pt-16 pb-4">
        <h1 className="text-xl font-bold text-white px-4 sm:px-6 md:px-12 lg:px-16 mb-6">
          Browse by Genre
        </h1>
        <div className="flex flex-wrap gap-3 px-4 sm:px-8 md:px-12 lg:px-16">
          {Array.from({ length: 18 }).map((_, i) => (
            <div
              key={i}
              className="h-10 w-28 rounded-lg bg-gray-800 animate-pulse"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 pb-8">
      <h1 className="text-3xl font-bold text-white px-4 sm:px-8 md:px-12 lg:px-16 mb-8">
        Browse by Genre
      </h1>

      <section className="mb-10">
        <h2 className="text-xl font-semibold text-gray-300 px-4 sm:px-8 md:px-12 lg:px-16 mb-4">
          Movie Genres
        </h2>
        <div className="flex flex-wrap gap-3 px-4 sm:px-8 md:px-12 lg:px-16">
          {movieGenres.map((genre) => (
            <Link
              key={genre.id}
              to={`/genre/movie/${genre.id}`}
              className="px-5 py-2.5 bg-gray-800 text-white text-sm font-medium rounded-lg
                hover:bg-gray-700 hover:ring-1 hover:ring-white/30 transition"
            >
              {genre.name}
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-gray-300 px-4 sm:px-8 md:px-12 lg:px-16 mb-4">
          TV Genres
        </h2>
        <div className="flex flex-wrap gap-3 px-4 sm:px-8 md:px-12 lg:px-16">
          {tvGenres.map((genre) => (
            <Link
              key={genre.id}
              to={`/genre/tv/${genre.id}`}
              className="px-5 py-2.5 bg-gray-800 text-white text-sm font-medium rounded-lg
                hover:bg-gray-700 hover:ring-1 hover:ring-white/30 transition"
            >
              {genre.name}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default GenresPage;
