import { Link } from "react-router";
import type { MovieDetail } from "@/types/movie";
import { getPosterUrl } from "@/utils/image";
import { formatCurrency, formatRuntime } from "@/utils/formatter";

interface MovieInfoProps {
  movie: MovieDetail;
  director?: { name: string } | null;
}

export default function MovieInfo({ movie, director }: MovieInfoProps) {
  return (
    <div className="flex flex-col lg:flex-row gap-8 mb-8">
      {movie.poster_path && (
        <div className="shrink-0 w-36 sm:w-48 lg:w-64">
          <div className="aspect-[2/3]">
            <img
              src={getPosterUrl(movie.poster_path, "medium")}
              alt={movie.title}
              className="w-full h-full object-cover rounded-lg shadow-lg"
            />
          </div>
        </div>
      )}

      <div className="flex-1 min-w-0">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-2">{movie.title}</h1>

        {movie.tagline && (
          <p className="text-gray-400 italic mb-4">{movie.tagline}</p>
        )}

        {movie.genres && movie.genres.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {movie.genres.map((genre) => (
              <Link
                key={genre.id}
                to={`/genre/movie/${genre.id}`}
                className="px-3 py-1 bg-gray-800 text-sm rounded-full hover:bg-gray-700 transition"
              >
                {genre.name}
              </Link>
            ))}
          </div>
        )}

        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-400 mb-4">
          <div>
            <span className="text-yellow-400 font-semibold">★ </span>
            {movie.vote_average.toFixed(1)}/10
          </div>
          {movie.runtime > 0 && (
            <div>
              <span className="text-white font-semibold">Runtime: </span>
              {formatRuntime(movie.runtime)}
            </div>
          )}
          {movie.release_date && (
            <div>
              <span className="text-white font-semibold">Year: </span>
              {new Date(movie.release_date).getFullYear()}
            </div>
          )}
          {movie.status && (
            <div>
              <span className="text-white font-semibold">Status: </span>
              {movie.status}
            </div>
          )}
        </div>

        <p className="text-gray-300 text-lg mb-6 leading-relaxed">{movie.overview}</p>

        {director && (
          <p className="text-sm text-gray-400 mb-4">
            <span className="text-white font-semibold">Director: </span>
            {director.name}
          </p>
        )}

        {(movie.budget > 0 || movie.revenue > 0) && (
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-400 mb-4">
            {movie.budget > 0 && (
              <div>
                <span className="text-white font-semibold">Budget: </span>
                {formatCurrency(movie.budget)}
              </div>
            )}
            {movie.revenue > 0 && (
              <div>
                <span className="text-white font-semibold">Revenue: </span>
                {formatCurrency(movie.revenue)}
              </div>
            )}
          </div>
        )}

        {movie.production_companies && movie.production_companies.length > 0 && (
          <p className="text-sm text-gray-400 mb-2">
            <span className="text-white font-semibold">Production: </span>
            {movie.production_companies.map((c) => c.name).join(", ")}
          </p>
        )}

        {movie.spoken_languages && movie.spoken_languages.length > 0 && (
          <p className="text-sm text-gray-400">
            <span className="text-white font-semibold">Languages: </span>
            {movie.spoken_languages.map((l) => l.english_name).join(", ")}
          </p>
        )}
      </div>
    </div>
  );
}
