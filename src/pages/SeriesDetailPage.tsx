import { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router";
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
import VideoPlayer from "@/components/VideoPlayer";
import ServerSelector from "@/components/ServerSelector";
import { getPosterUrl } from "@/utils/image";
import { formatRuntime } from "@/utils/formatter";
import { ChevronRight } from "lucide-react";
import ShareButton from "@/components/ShareButton";
import CastList from "@/components/CastList";
import TrailerSection from "@/components/TrailerSection";
import RecommendationsRow from "@/components/RecommendationsRow";
import SeasonSelector from "@/components/SeasonSelector";
import EpisodeGrid from "@/components/EpisodeGrid";
import TVInfo from "@/components/TVInfo";
import { useAutoScroll } from "@/hooks/useAutoScroll";
import { getServerUrl } from "@/utils/serverUrl";
import type { VideoServer } from "@/utils/serverUrl";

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
  const [copied, setCopied] = useState(false);
  const { recScrollRef, recHandlers } = useAutoScroll(recommendations.length);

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
        <div className="mb-6">
          <VideoPlayer
            serverUrl={tv ? getServerUrl(activeServer, { mediaType: "tv", id: tv.id, season: selectedSeason, episode: selectedEpisode }) : ""}
            iframeKey={`${activeServer}-${selectedSeason}-${selectedEpisode}`}
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 mb-6">
          <button
            onClick={() => navigate(-1)}
            className="px-4 py-2 bg-white text-black rounded hover:bg-gray-200 transition text-sm font-semibold"
          >
            ← Back
          </button>

          <ServerSelector
            value={activeServer}
            onChange={setActiveServer}
          />

          <SeasonSelector
            seasons={tv.seasons}
            value={selectedSeason}
            onChange={setSelectedSeason}
          />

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

          <ShareButton onShare={handleShare} copied={copied} />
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
        <EpisodeGrid
          episodes={episodes}
          selectedEpisode={selectedEpisode}
          onSelect={setSelectedEpisode}
          seasonNumber={selectedSeason}
        />
        <TVInfo tv={tv} />

        <CastList members={castMembers} />

        <TrailerSection
          trailer={trailer}
          show={showTrailer}
          onToggle={() => setShowTrailer(!showTrailer)}
        />

        <RecommendationsRow
          items={recommendations.map((r) => ({ id: r.id, title: r.name, poster_path: r.poster_path }))}
          linkTo={(id) => `/series/${id}`}
          scrollRef={recScrollRef}
          scrollHandlers={recHandlers}
        />
      </div>

      <AdBlockerBadge />
      <CookieConsent />
    </div>
  );
};

export default SeriesDetailPage;
