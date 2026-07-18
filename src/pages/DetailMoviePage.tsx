import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import {
  getMovieDetail,
  getMovieCredits,
  getMovieVideos,
  getMovieRecommendations,
} from "@/services/movieService";
import type { MovieDetail } from "@/types/movie";
import type { Movie } from "@/types/movie";
import type { Credits, Video } from "@/types/common";
import { getPosterUrl } from "@/utils/image";

import ShareButton from "@/components/ShareButton";
import { usePopupDetector } from "@/hooks/usePopupDetector";
import useSEO from "@/hooks/useSEO";
import AdBlockerBadge from "@/components/AdBlockerBadge";
import CookieConsent from "@/components/CookieConsent";
import VideoPlayer from "@/components/VideoPlayer";
import ServerSelector from "@/components/ServerSelector";
import CastList from "@/components/CastList";
import TrailerSection from "@/components/TrailerSection";
import RecommendationsRow from "@/components/RecommendationsRow";
import MovieInfo from "@/components/MovieInfo";
import { useAutoScroll } from "@/hooks/useAutoScroll";
import { getServerUrl } from "@/utils/serverUrl";
import type { VideoServer } from "@/utils/serverUrl";

const DetailMoviePage = () => {
  const { movieId } = useParams<{ movieId: string }>();
  const navigate = useNavigate();
  const [movie, setMovie] = useState<MovieDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useSEO({
    title: movie ? movie.title : "Loading...",
    description: movie?.overview?.slice(0, 160) || "Nonton film subtitle Indonesia gratis.",
    image: movie?.poster_path ? getPosterUrl(movie.poster_path) : undefined,
    url: movieId ? `https://flix-chillbro.vercel.app/movie/${movieId}` : undefined,
    type: "video.movie",
  });
  const [activeServer, setActiveServer] = useState<VideoServer>("vidlink");
  const [credits, setCredits] = useState<Credits | null>(null);
  const [recommendations, setRecommendations] = useState<Movie[]>([]);
  const [trailer, setTrailer] = useState<Video | null>(null);
  const [showTrailer, setShowTrailer] = useState(false);
  const [copied, setCopied] = useState(false);
  const { recScrollRef, recHandlers } = useAutoScroll(recommendations.length);

  usePopupDetector();

  useEffect(() => {
    if (!movieId) {
      setError("Movie ID not provided");
      setLoading(false);
      return;
    }

    const id = parseInt(movieId);

    const fetchMovieDetails = async () => {
      try {
        setLoading(true);

        const movieData = await getMovieDetail(id);
        setMovie(movieData);
        setError(null);

        getMovieCredits(id).then(setCredits).catch(() => {});
        getMovieVideos(id)
          .then((videos) => {
            const t = videos.find(
              (v) => v.site === "YouTube" && (v.type === "Trailer" || v.type === "Teaser")
            );
            if (t) setTrailer(t);
          })
          .catch(() => {});
        getMovieRecommendations(id).then(setRecommendations).catch(() => {});
      } catch (err) {
        console.error("Error fetching movie details:", err);
        setError("Failed to fetch movie details.");
      } finally {
        setLoading(false);
      }
    };

    fetchMovieDetails();
  }, [movieId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="mb-4 text-white">Loading movie details...</div>
          <div className="w-8 h-8 border-4 border-gray-800 border-t-transparent rounded-full animate-spin mx-auto" />
        </div>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="mb-4 text-red-400">{error || "Movie not found"}</div>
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
    if (!movie) return;
    if (navigator.share) {
      await navigator.share({ title: movie.title, url: window.location.href });
    } else {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const director = credits?.crew.find((c) => c.job === "Director");
  const castMembers = credits?.cast.sort((a, b) => a.order - b.order).slice(0, 8) ?? [];

  return (
    <div className="min-h-screen bg-black text-white py-8 px-4 lg:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <VideoPlayer
            serverUrl={movie ? getServerUrl(activeServer, { mediaType: "movie", id: movie.id }) : ""}
            iframeKey={activeServer}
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

          <ShareButton onShare={handleShare} copied={copied} />
        </div>

        <MovieInfo movie={movie} director={director} />

        <CastList members={castMembers} />

        <TrailerSection
          trailer={trailer}
          show={showTrailer}
          onToggle={() => setShowTrailer(!showTrailer)}
        />

        <RecommendationsRow
          items={recommendations}
          linkTo={(id) => `/movie/${id}`}
          scrollRef={recScrollRef}
          scrollHandlers={recHandlers}
        />
      </div>

      <AdBlockerBadge />
      <CookieConsent />
    </div>
  );
};

export default DetailMoviePage;
