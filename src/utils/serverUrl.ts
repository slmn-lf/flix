export type VideoServer = "vidlink" | "vidsrc" | "vidnest" | "2embed" | "superembed";

export const serverLabels: Record<VideoServer, string> = {
  vidlink: "VidLink",
  vidsrc: "VidSrc",
  vidnest: "VidNest",
  "2embed": "2Embed",
  superembed: "SuperEmbed",
};

interface ServerUrlParams {
  mediaType: "movie" | "tv";
  id: number;
  season?: number;
  episode?: number;
}

export function getServerUrl(server: VideoServer, params: ServerUrlParams): string {
  const { mediaType, id, season, episode } = params;

  switch (server) {
    case "vidlink":
      return mediaType === "movie"
        ? `https://vidlink.pro/movie/${id}?primaryColor=63b8bc&secondaryColor=a2a2a2&iconColor=eefdec&icons=default&player=jw&title=true&poster=true&autoplay=true&nextbutton=true`
        : `https://vidlink.pro/tv/${id}/${season}/${episode}`;
    case "vidsrc":
      return mediaType === "movie"
        ? `https://vidsrc.to/embed/movie/${id}`
        : `https://vidsrc.to/embed/tv/${id}/${season}/${episode}`;
    case "vidnest":
      return mediaType === "movie"
        ? `https://vidnest.fun/movie/${id}`
        : `https://vidnest.fun/tv/${id}/${season}/${episode}`;
    case "2embed":
      return mediaType === "movie"
        ? `https://www.2embed.cc/embed/${id}`
        : `https://www.2embed.cc/embedtv/${id}&s=${season}&e=${episode}`;
    case "superembed":
      return `https://multiembed.monster/direct.php?video_id=${id}&tmdb=1${mediaType === "tv" ? `&s=${season}&e=${episode}` : ""}`;
    default:
      return "";
  }
}
