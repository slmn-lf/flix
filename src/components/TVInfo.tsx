import { Link } from "react-router";
import type { TVDetail } from "@/types/tv";
import { getPosterUrl } from "@/utils/image";

interface TVInfoProps {
  tv: TVDetail;
}

export default function TVInfo({ tv }: TVInfoProps) {
  return (
    <div className="flex flex-col lg:flex-row gap-8 mb-8">
      {tv.poster_path && (
        <div className="shrink-0 w-36 sm:w-48 lg:w-64">
          <div className="aspect-[2/3]">
            <img
              src={getPosterUrl(tv.poster_path, "medium")}
              alt={tv.name}
              className="w-full h-full object-cover rounded-lg shadow-lg"
            />
          </div>
        </div>
      )}

      <div className="flex-1 min-w-0">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-2">
          {tv.name}
        </h1>

        {tv.tagline && (
          <p className="text-gray-400 italic mb-4">{tv.tagline}</p>
        )}

        {tv.genres && tv.genres.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {tv.genres.map((genre) => (
              <Link
                key={genre.id}
                to={`/genre/tv/${genre.id}`}
                className="px-3 py-1 bg-gray-800 text-sm rounded-full hover:bg-gray-700 transition"
              >
                {genre.name}
              </Link>
            ))}
          </div>
        )}

        {tv.created_by && tv.created_by.length > 0 && (
          <p className="text-sm text-gray-400 mb-2">
            <span className="text-white font-semibold">
              {tv.created_by.length === 1 ? "Creator" : "Creators"}:{" "}
            </span>
            {tv.created_by.map((c) => c.name).join(", ")}
          </p>
        )}

        {tv.networks && tv.networks.length > 0 && (
          <p className="text-sm text-gray-400 mb-4">
            <span className="text-white font-semibold">Network: </span>
            {tv.networks.map((n) => n.name).join(", ")}
          </p>
        )}

        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-400 mb-4">
          {tv.vote_average > 0 && (
            <div>
              <span className="text-yellow-400 font-semibold">★ </span>
              {tv.vote_average.toFixed(1)}/10
            </div>
          )}
          <div>
            <span className="text-white font-semibold">Seasons: </span>
            {tv.number_of_seasons}
          </div>
          <div>
            <span className="text-white font-semibold">Episodes: </span>
            {tv.number_of_episodes}
          </div>
          {tv.first_air_date && (
            <div>
              <span className="text-white font-semibold">First Air: </span>
              {new Date(tv.first_air_date).toLocaleDateString()}
            </div>
          )}
          {tv.last_air_date && (
            <div>
              <span className="text-white font-semibold">Last Air: </span>
              {new Date(tv.last_air_date).toLocaleDateString()}
            </div>
          )}
          <div>
            <span className="text-white font-semibold">Status: </span>
            {tv.status}
          </div>
        </div>

        <p className="text-gray-300 text-lg mb-6 leading-relaxed">
          {tv.overview}
        </p>

        {tv.origin_country && tv.origin_country.length > 0 && (
          <p className="text-sm text-gray-400 mb-1">
            <span className="text-white font-semibold">Origin: </span>
            {tv.origin_country.join(", ")}
          </p>
        )}

        {tv.languages && tv.languages.length > 0 && (
          <p className="text-sm text-gray-400">
            <span className="text-white font-semibold">Languages: </span>
            {tv.languages.join(", ")}
          </p>
        )}
      </div>
    </div>
  );
}
