import { ENV } from "@/config/env";
import type { ImageType } from "@/types/image";
import { IMAGE_SIZES } from "@/types/image";

const PLACEHOLDER_IMAGES: Record<ImageType, string> = {
  poster: "/placeholder-poster.png",
  backdrop: "/placeholder-backdrop.png",
  profile: "/placeholder-profile.png",
};

const WSRV_BASE = "https://wsrv.nl";

export const getImageUrl = (
  path: string | null,
  size: keyof typeof IMAGE_SIZES = "medium",
  type: ImageType = "backdrop",
): string => {
  if (!path) {
    return PLACEHOLDER_IMAGES[type];
  }

  const tmdbUrl = `${ENV.TMDB_IMAGE_BASE_URL}/${IMAGE_SIZES[size]}${path}`;
  return `${WSRV_BASE}/?url=${encodeURIComponent(tmdbUrl)}&w=1920&output=webp`;
};

export const getPosterUrl = (
  path: string | null,
  size: keyof typeof IMAGE_SIZES = "medium",
): string => {
  return getImageUrl(path, size, "poster");
};

export const getBackdropUrl = (
  path: string | null,
  size: keyof typeof IMAGE_SIZES = "original",
): string => {
  return getImageUrl(path, size, "backdrop");
};

export const getBackdropDirectUrl = (path: string | null): string => {
  if (!path) return PLACEHOLDER_IMAGES.backdrop;
  return `${ENV.TMDB_IMAGE_BASE_URL}/w1280${path}`;
};


