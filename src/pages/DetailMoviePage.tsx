import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate, Link } from "react-router";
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
import { formatCurrency, formatRuntime } from "@/utils/formatter";
import { Share2 } from "lucide-react";
import { usePopupDetector } from "@/hooks/usePopupDetector";
import useSEO from "@/hooks/useSEO";
import AdBlockerBadge from "@/components/AdBlockerBadge";
import CookieConsent from "@/components/CookieConsent";

type VideoServer = "vidlink" | "vidsrc" | "vidnest" | "2embed" | "superembed";

const serverLabels: Record<VideoServer, string> = {
  vidlink: "VidLink",
  vidsrc: "VidSrc",
  vidnest: "VidNest",
  "2embed": "2Embed",
  superembed: "SuperEmbed",
};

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
  const recScrollRef = useRef<HTMLDivElement>(null);
  const [recPaused, setRecPaused] = useState(false);
  const [copied, setCopied] = useState(false);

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

  const getServerUrl = (server: VideoServer): string => {
    if (!movie) return "";

    switch (server) {
      case "vidlink":
        return `https://vidlink.pro/movie/${movie.id}?primaryColor=63b8bc&secondaryColor=a2a2a2&iconColor=eefdec&icons=default&player=jw&title=true&poster=true&autoplay=true&nextbutton=true`;
      case "vidsrc":
        return `https://vidsrc.to/embed/movie/${movie.id}`;
      case "vidnest":
        return `https://vidnest.fun/movie/${movie.id}`;
      case "2embed":
        return `https://www.2embed.cc/embed/${movie.id}`;
      case "superembed":
        return `https://multiembed.monster/direct.php?video_id=${movie.id}&tmdb=1`;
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
        <div className="w-full aspect-video rounded-lg overflow-hidden bg-gray-900 shadow-2xl mb-8">
          <iframe
            key={activeServer}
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
            {(Object.keys(serverLabels) as VideoServer[]).map((s) => (
              <option key={s} value={s}>
                {serverLabels[s]}
              </option>
            ))}
          </select>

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

        <div className="flex flex-col lg:flex-row gap-8 mb-8">
          {movie.poster_path && (
            <div className="shrink-0">
              <img
                src={getPosterUrl(movie.poster_path, "medium")}
                alt={movie.title}
                className="w-36 sm:w-48 lg:w-64 rounded-lg shadow-lg"
              />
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

        {castMembers.length > 0 && (
          <div className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">Cast</h2>
            <div className="flex overflow-x-auto gap-4 pb-2 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {castMembers.map((member) => (
                <div key={member.id} className="snap-start shrink-0 w-32 bg-gray-900 rounded-lg overflow-hidden">
                  <div className="aspect-[2/3] bg-gray-800">
                    <img
                      src={getPosterUrl(member.profile_path, "small")}
                      alt={member.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-2">
                    <p className="text-sm font-medium truncate">{member.name}</p>
                    <p className="text-xs text-gray-400 truncate">{member.character}</p>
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
                  to={`/movie/${rec.id}`}
                  className="snap-start shrink-0 w-36 group rounded-lg overflow-hidden bg-gray-900 hover:ring-2 hover:ring-white transition"
                >
                  <div className="aspect-[2/3] bg-gray-800">
                    <img
                      src={getPosterUrl(rec.poster_path, "small")}
                      alt={rec.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-2">
                    <p className="text-sm font-medium truncate group-hover:text-white transition">
                      {rec.title}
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

export default DetailMoviePage;
