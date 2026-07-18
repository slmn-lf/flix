import type { Episode } from "@/types/tv";
import { getBackdropUrl } from "@/utils/image";
import { formatRuntime } from "@/utils/formatter";

interface EpisodeGridProps {
  episodes: Episode[];
  selectedEpisode: number;
  onSelect: (episode: number) => void;
  seasonNumber: number;
}

export default function EpisodeGrid({
  episodes,
  selectedEpisode,
  onSelect,
  seasonNumber,
}: EpisodeGridProps) {
  if (episodes.length === 0) return null;

  return (
    <div className="mb-8">
      <h2 className="text-2xl font-semibold mb-3">
        Season {seasonNumber} — Episodes
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {episodes.map((ep) => (
          <button
            key={ep.id}
            onClick={() => onSelect(ep.episode_number)}
            className={`text-left rounded-lg overflow-hidden transition border-2 ${
              selectedEpisode === ep.episode_number
                ? "border-white"
                : "border-transparent hover:border-gray-500"
            }`}
          >
            <div className="aspect-video bg-gray-800 relative">
              <img
                src={getBackdropUrl(ep.still_path, "small")}
                alt={ep.name}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute bottom-1 right-1 bg-black/70 text-xs px-1.5 py-0.5 rounded">
                {ep.episode_number}
              </div>
            </div>
            <div className="p-2 bg-gray-900">
              <p className="text-sm font-medium truncate">
                {ep.episode_number}. {ep.name}
              </p>
              {ep.runtime && (
                <p className="text-xs text-gray-400">
                  {formatRuntime(ep.runtime)}
                </p>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
