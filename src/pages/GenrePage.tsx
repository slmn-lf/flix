import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router";
import { getGenreList, getMoviesByGenre, getTVByGenre } from "@/services/genreService";
import type { Genre } from "@/types/common";
import type { Movie } from "@/types/movie";
import type { TV } from "@/types/tv";
import CardSkeleton from "@/components/CardSkeleton";
import MediaGrid from "@/components/MovieGrid/MovieGrid";
import Pagination from "@/components/Pagination/Pagination";
import useSEO from "@/hooks/useSEO";

const GenrePage = () => {
  const { mediaType, genreId } = useParams<{ mediaType: string; genreId: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10) || 1);

  const [genreName, setGenreName] = useState("");
  const [movies, setMovies] = useState<Movie[]>([]);
  const [tvShows, setTvShows] = useState<TV[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const isMovie = mediaType === "movie";
  const id = parseInt(genreId || "", 10);
  const isInvalid = !mediaType || !id;

  useSEO({
    title: genreName ? `${genreName} ${isMovie ? "Film" : "Series"}` : "Genre",
    description: genreName
      ? `Nonton ${isMovie ? "film" : "series"} ${genreName} subtitle Indonesia gratis.`
      : "Jelajahi film dan series berdasarkan genre.",
  });

  useEffect(() => {
    if (isInvalid) return;

    let cancelled = false;

    getGenreList(isMovie ? "movie" : "tv")
      .then((genres: Genre[]) => {
        if (cancelled) return;
        const found = genres.find((g) => g.id === id);
        setGenreName(found?.name || `Genre ${id}`);
      })
      .catch(() => {});

    const fetch = isMovie
      ? getMoviesByGenre(id, page)
      : getTVByGenre(id, page);

    fetch
      .then((res) => {
        if (cancelled) return;
        if (isMovie) {
          const r = res as { movies: Movie[]; totalPages: number };
          setMovies(r.movies);
        } else {
          const r = res as { tvShows: TV[]; totalPages: number };
          setTvShows(r.tvShows);
        }
        setTotalPages(res.totalPages);
      })
      .catch(() => {
        if (cancelled) return;
        setError("Failed to load genre page.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => { cancelled = true; };
  }, [mediaType, id, page, isMovie, isInvalid]);

  const handlePageChange = (newPage: number) => {
    setLoading(true);
    setError(null);
    if (newPage <= 1) {
      setSearchParams({});
    } else {
      setSearchParams({ page: String(newPage) });
    }
  };

  if (isInvalid || error) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-red-400">{isInvalid ? "Invalid genre page" : error}</p>
      </div>
    );
  }

  const items = isMovie
    ? movies.map((m) => ({ id: m.id, title: m.title, poster_path: m.poster_path }))
    : tvShows.map((s) => ({ id: s.id, title: s.name, poster_path: s.poster_path }));

  return (
    <div className="pt-16 pb-4">
      <h1 className="text-3xl font-bold text-white px-4 sm:px-8 md:px-12 lg:px-16 mb-6">
        {genreName ? `${genreName} ${isMovie ? "Movies" : "TV Shows"}` : "Loading..."}
      </h1>

      {loading ? (
        <CardSkeleton count={12} />
      ) : items.length === 0 ? (
        <p className="text-gray-400 px-4 sm:px-8 md:px-12 lg:px-16">
          No results found.
        </p>
      ) : (
        <>
          <MediaGrid
            items={items}
            linkTo={(id) => (isMovie ? `/movie/${id}` : `/series/${id}`)}
          />
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </div>
  );
};

export default GenrePage;
