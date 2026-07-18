import { useEffect, useState, useCallback, useRef } from "react";
import { useParams, useNavigate, Link } from "react-router";
import {
  getTVDetail,
  getSeasonEpisodes,
  getTVCredits,
  getTVVideos,
  getTVRecommendations,
} from "@/services/tvService";
import type { TVDetail, Episode } from "@/types/tv";
import type { TV } from "@/types/tv";
import type { Credits, Video } from "@/types/common";
import { usePopupDetector } from "@/hooks/usePopupDetector";
import useSEO from "@/hooks/useSEO";
import AdBlockerBadge from "@/components/AdBlockerBadge";
import CookieConsent from "@/components/CookieConsent";
import { getBackdropUrl, getPosterUrl } from "@/utils/image";
import { formatRuntime } from "@/utils/formatter";
import { ChevronRight, Share2 } from "lucide-react";

type VideoServer = "vidlink" | "vidsrc" | "vidnest" | "2embed" | "superembed";

const SeriesDetailPage = () => {
  const { seriesId } = useParams<{ seriesId: string }>();
  const navigate = useNavigate();
  const [tv, setTv] = useState<TVDetail | null>(null);
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useSEO({
    title: tv ? tv.name : "Loading...",
    description: tv?.overview?.slice(0, 160) || "Nonton series subtitle Indonesia gratis.",
    image: tv?.poster_path ? getPosterUrl(tv.poster_path) : undefined,
    url: seriesId ? `https://flix-chillbro.vercel.app/series/${seriesId}` : undefined,
    type: "video.tv_show",
  });
  const [activeServer, setActiveServer] = useState<VideoServer>("vidlink");
  const [selectedSeason, setSelectedSeason] = useState(1);
  const [selectedEpisode, setSelectedEpisode] = useState(1);
  const [credits, setCredits] = useState<Credits | null>(null);
  const [recommendations, setRecommendations] = useState<TV[]>([]);
  const [trailer, setTrailer] = useState<Video | null>(null);
  const [showTrailer, setShowTrailer] = useState(false);
  const recScrollRef = useRef<HTMLDivElement>(null);
  const [recPaused, setRecPaused] = useState(false);
  const [copied, setCopied] = useState(false);

  usePopupDetector();

  useEffect(() => {
    if (!seriesId) {
      setError("Series ID not provided");
      setLoading(false);
      return;
    }

    const id = parseInt(seriesId);

    const fetchDetails = async () => {
      try {
        setLoading(true);
        const data = await getTVDetail(id);
        setTv(data);
        setError(null);

        const firstSeason =
          data.seasons.find((s) => s.season_number > 0) ?? data.seasons[0];
        if (firstSeason) {
          setSelectedSeason(firstSeason.season_number);
        }

        getTVCredits(id)
          .then(setCredits)
          .catch(() => {});
        getTVVideos(id)
          .then((videos) => {
            const t = videos.find(
              (v) =>
                v.site === "YouTube" &&
                (v.type === "Trailer" || v.type === "Teaser"),
            );
            if (t) setTrailer(t);
          })
          .catch(() => {});
        getTVRecommendations(id)
          .then(setRecommendations)
          .catch(() => {});
      } catch (err) {
        console.error("Error fetching TV details:", err);
        setError("Failed to fetch series details.");
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [seriesId]);

  useEffect(() => {
    if (!seriesId || !selectedSeason) return;

    getSeasonEpisodes(parseInt(seriesId), selectedSeason)
      .then((res) => {
        setEpisodes(res.episodes);
        setSelectedEpisode(1);
      })
      .catch(console.error);
  }, [seriesId, selectedSeason]);

  const goToNextEpisode = useCallback(() => {
    const lastEp = episodes.length;
    if (selectedEpisode < lastEp) {
      setSelectedEpisode((e) => e + 1);
      return;
    }
    const seasons = tv?.seasons.filter((s) => s.season_number > 0) ?? [];
    const nextSeason = seasons.find((s) => s.season_number > selectedSeason);
    if (nextSeason) {
      setSelectedSeason(nextSeason.season_number);
    }
  }, [selectedEpisode, episodes.length, selectedSeason, tv?.seasons]);

  const getServerUrl = (server: VideoServer): string => {
    if (!tv) return "";
    switch (server) {
      case "vidlink":
        return `https://vidlink.pro/tv/${tv.id}/${selectedSeason}/${selectedEpisode}`;
      case "vidsrc":
        return `https://vidsrc.to/embed/tv/${tv.id}/${selectedSeason}/${selectedEpisode}`;
      case "vidnest":
        return `https://vidnest.fun/tv/${tv.id}/${selectedSeason}/${selectedEpisode}`;
      case "2embed":
        return `https://www.2embed.cc/embedtv/${tv.id}&s=${selectedSeason}&e=${selectedEpisode}`;
      case "superembed":
        return `https://multiembed.monster/direct.php?video_id=${tv.id}&tmdb=1&s=${selectedSeason}&e=${selectedEpisode}`;
      default:
        return "";
    }
  };

  useEffect(() => {
    const el = recScrollRef.current;
    if (!el || recommendations.length === 0) return;

    const interval = setInterval(() => {
      if (recPaused || !el) return;
      if (el.children.length === 0) return;

      const cardWidth = el.children[0]!.clientWidth;
      const gap = 12;
      const step = cardWidth + gap;
      const maxScroll = el.scrollWidth - el.clientWidth;

      if (el.scrollLeft >= maxScroll - step) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollTo({ left: el.scrollLeft + step, behavior: "smooth" });
      }
    }, 3500);

    return () => clearInterval(interval);
  }, [recommendations.length, recPaused]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="mb-4 text-white">Loading series details...</div>
          <div className="w-8 h-8 border-4 border-gray-800 border-t-transparent rounded-full animate-spin mx-auto"></div>
        </div>
      </div>
    );
  }

  if (error || !tv) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="mb-4 text-red-400">{error || "Series not found"}</div>
          <button
            onClick={() => navigate("/")}
            className="mt-4 px-6 py-2 bg-white text-black rounded hover:bg-gray-200"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  const handleShare = async () => {
    if (!tv) return;
    if (navigator.share) {
      await navigator.share({ title: tv.name, url: window.location.href });
    } else {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const castMembers =
    credits?.cast.sort((a, b) => a.order - b.order).slice(0, 8) ?? [];
  const activeEpisode = episodes.find(
    (ep) => ep.episode_number === selectedEpisode,
  );

  return (
    <div className="min-h-screen bg-black text-white py-8 px-4 lg:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="w-full aspect-video rounded-lg overflow-hidden bg-gray-900 shadow-2xl mb-6">
          <iframe
            key={`${activeServer}-${selectedSeason}-${selectedEpisode}`}
            src={getServerUrl(activeServer)}
            width="100%"
            height="100%"
            frameBorder="0"
            allowFullScreen
            allow="fullscreen"
            className="w-full h-full"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 mb-6">
          <button
            onClick={() => navigate(-1)}
            className="px-4 py-2 bg-white text-black rounded hover:bg-gray-200 transition text-sm font-semibold"
          >
            ← Back
          </button>

          <select
            value={activeServer}
            onChange={(e) => setActiveServer(e.target.value as VideoServer)}
            className="px-3 py-2 rounded bg-gray-700 text-white border-none cursor-pointer text-sm"
          >
            <option value="vidlink">VidLink</option>
            <option value="vidsrc">VidSrc</option>
            <option value="vidnest">VidNest</option>
            <option value="2embed">2Embed</option>
            <option value="superembed">SuperEmbed</option>
          </select>

          <select
            value={selectedSeason}
            onChange={(e) => setSelectedSeason(Number(e.target.value))}
            className="px-3 py-2 rounded bg-gray-700 text-white border-none cursor-pointer text-sm"
          >
            {tv.seasons
              .filter((s) => s.season_number > 0)
              .map((s) => (
                <option key={s.id} value={s.season_number}>
                  {s.name}
                </option>
              ))}
          </select>

          <button
            onClick={goToNextEpisode}
            disabled={
              selectedEpisode >= episodes.length &&
              !tv?.seasons.some((s) => s.season_number > selectedSeason)
            }
            className="flex items-center gap-1 px-4 py-2 rounded bg-gray-700 text-white hover:bg-gray-600
              disabled:opacity-30 disabled:cursor-not-allowed transition text-sm font-semibold"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>

          <div className="relative ml-auto">
            <button
              onClick={handleShare}
              className="flex items-center gap-1.5 px-3 py-2 rounded bg-gray-700 text-white hover:bg-gray-600 transition text-sm"
            >
              <Share2 className="w-4 h-4" />
              Share
            </button>
            {copied && (
              <span className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-1 bg-gray-800 text-xs text-green-400 rounded">
                Link copied!
              </span>
            )}
          </div>
        </div>
        {activeEpisode && activeEpisode.overview && (
          <div className="mb-8 p-4 bg-gray-900 rounded-lg">
            <h3 className="text-lg font-semibold mb-2">
              Now Playing — S{selectedSeason} E{selectedEpisode}:{" "}
              {activeEpisode.name}
            </h3>
            <p className="text-gray-400 text-sm mb-2">
              {activeEpisode.overview}
            </p>
            <div className="flex gap-4 text-xs text-gray-500">
              {activeEpisode.air_date && (
                <span>
                  Air Date:{" "}
                  {new Date(activeEpisode.air_date).toLocaleDateString()}
                </span>
              )}
              {activeEpisode.runtime && activeEpisode.runtime > 0 && (
                <span>Runtime: {formatRuntime(activeEpisode.runtime)}</span>
              )}
              {activeEpisode.vote_average > 0 && (
                <span>Rating: {activeEpisode.vote_average.toFixed(1)}/10</span>
              )}
            </div>
          </div>
        )}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-3">
            Season {selectedSeason} — Episodes
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {episodes.map((ep) => (
              <button
                key={ep.id}
                onClick={() => setSelectedEpisode(ep.episode_number)}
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
        <div className="flex flex-col lg:flex-row gap-8 mb-8">
          {tv.poster_path && (
            <div className="shrink-0">
              <img
                src={getPosterUrl(tv.poster_path, "medium")}
                alt={tv.name}
                className="w-36 sm:w-48 lg:w-64 rounded-lg shadow-lg"
              />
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

        {castMembers.length > 0 && (
          <div className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">Cast</h2>
            <div className="flex overflow-x-auto gap-4 pb-2 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {castMembers.map((member) => (
                <div
                  key={member.id}
                  className="snap-start shrink-0 w-32 bg-gray-900 rounded-lg overflow-hidden"
                >
                  <div className="aspect-[2/3] bg-gray-800">
                    <img
                      src={getPosterUrl(member.profile_path, "small")}
                      alt={member.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-2">
                    <p className="text-sm font-medium truncate">
                      {member.name}
                    </p>
                    <p className="text-xs text-gray-400 truncate">
                      {member.character}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {trailer && (
          <div className="mb-10">
            <button
              onClick={() => setShowTrailer(!showTrailer)}
              className="flex items-center gap-2 text-2xl font-semibold mb-4 hover:text-gray-300 transition"
            >
              <span className="text-sm">{showTrailer ? "▼" : "▶"}</span>
              Trailer
            </button>
            {showTrailer && (
              <div className="w-full aspect-video rounded-lg overflow-hidden bg-gray-900">
                <iframe
                  src={`https://www.youtube.com/embed/${trailer.key}`}
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  allowFullScreen
                  allow="fullscreen"
                  className="w-full h-full"
                />
              </div>
            )}
          </div>
        )}

        {recommendations.length > 0 && (
          <div className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">You May Also Like</h2>
            <div
              ref={recScrollRef}
              onMouseEnter={() => setRecPaused(true)}
              onMouseLeave={() => setRecPaused(false)}
              className="flex overflow-x-auto gap-3 pb-2 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {recommendations.slice(0, 12).map((rec) => (
                <Link
                  key={rec.id}
                  to={`/series/${rec.id}`}
                  className="snap-start shrink-0 w-36 group rounded-lg overflow-hidden bg-gray-900 hover:ring-2 hover:ring-white transition"
                >
                  <div className="aspect-[2/3] bg-gray-800">
                    <img
                      src={getPosterUrl(rec.poster_path, "small")}
                      alt={rec.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-2">
                    <p className="text-sm font-medium truncate group-hover:text-white transition">
                      {rec.name}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      <AdBlockerBadge />
      <CookieConsent />
    </div>
  );
};

export default SeriesDetailPage;
