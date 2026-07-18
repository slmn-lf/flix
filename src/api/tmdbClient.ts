import { ENV } from "@/config/env";
import type { RequestOptions } from "./types";
import { dedupe, setCache } from "@/utils/cache";

async function doFetch<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${ENV.TMDB_ACCESS_TOKEN}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`TMDB API Error ${response.status}: ${errorBody}`);
  }

  return response.json();
}

export const tmdbClient = async <T>(
  endpoint: string,
  options: RequestOptions = {},
): Promise<T> => {
  const { params } = options;

  const url = new URL(`${ENV.TMDB_BASE_URL}${endpoint}`);

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.append(key, String(value));
    });
  }

  return dedupe(endpoint, async () => {
    const data = await doFetch<T>(url.toString());
    setCache(endpoint, data, params);
    return data;
  }, params);
};
