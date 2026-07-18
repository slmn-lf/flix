import { useEffect, useState } from "react";
import FeaturedHero from "@/features/Featured/hero/FeaturedHero";
import type { MovieCardData } from "@/types/row";
import MovieRow from "@/features/Featured/movie-row/MovieRow";
import {
  fetchPopularMovies,
  fetchPopularTV,
  fetchKoreanDramas,
  fetchMoviesByGenre,
  fetchIndonesianMovies,
  fetchIndonesianTV,
} from "@/features/Featured/services/featuredService";
import useSEO from "@/hooks/useSEO";

type RowState = {
  title: string;
  status: "loading" | "loaded" | "error";
  items: MovieCardData[];
  linkTo?: (item: MovieCardData) => string;
};

const rowsConfig: {
  title: string;
  fetch: () => Promise<MovieCardData[]>;
  linkTo?: (item: MovieCardData) => string;
}[] = [
  { title: "Movie Indonesia", fetch: fetchIndonesianMovies },
  {
    title: "TV Series",
    fetch: fetchPopularTV,
    linkTo: (item) => `/series/${item.id}`,
  },
  { title: "Popular Movies", fetch: fetchPopularMovies },
  {
    title: "Korean Dramas",
    fetch: fetchKoreanDramas,
    linkTo: (item) => `/series/${item.id}`,
  },
  {
    title: "Series Indonesia",
    fetch: fetchIndonesianTV,
    linkTo: (item) => `/series/${item.id}`,
  },
  { title: "Action Movies", fetch: () => fetchMoviesByGenre(28) },
  { title: "Horror Movies", fetch: () => fetchMoviesByGenre(27) },
];

export default function HomePage() {
  useSEO({ title: "Flix" });
  const [rows, setRows] = useState<RowState[]>(
    rowsConfig.map(({ title, linkTo }) => ({
      title,
      status: "loading",
      items: [],
      linkTo,
    })),
  );

  useEffect(() => {
    const ac = new AbortController();

    Promise.allSettled(
      rowsConfig.map(async ({ fetch }) => fetch()),
    ).then((results) => {
      if (ac.signal.aborted) return;
      setRows(
        results.map((r, i) => {
          const { title, linkTo } = rowsConfig[i];
          if (r.status === "fulfilled") {
            return { title, items: r.value, status: "loaded", linkTo };
          }
          return { title, items: [], status: "error", linkTo };
        }),
      );
    });

    return () => ac.abort();
  }, []);

  return (
    <div>
      <FeaturedHero />
      {rows.map((row) =>
        row.status === "loaded" ? (
          <div key={row.title}>
            <MovieRow title={row.title} items={row.items} linkTo={row.linkTo} />
          </div>
        ) : row.status === "loading" ? (
          <section key={row.title} className="animate-pulse">
            <h2 className="px-4 sm:px-8 md:px-12 lg:px-16 mb-1 pt-3">
              <div className="h-6 w-48 bg-white/10 rounded" />
            </h2>
            <div className="relative group">
              <div className="flex gap-2 px-4 sm:px-8 md:px-12 lg:px-16 pt-3 overflow-x-auto">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="w-1/3 sm:w-1/4 md:w-1/5 lg:w-1/6 shrink-0">
                    <div className="block">
                      <div className="aspect-[2/3]">
                        <div className="h-full w-full bg-white/10 rounded-lg" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ) : null,
      )}
    </div>
  );
}
