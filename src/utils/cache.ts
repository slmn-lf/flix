const cache = new Map<string, { data: unknown; timestamp: number }>();
const pending = new Map<string, Promise<unknown>>();
const DEFAULT_TTL = 5 * 60 * 1000;
const STORAGE_KEY = "flix-api-cache";

let persistTimer: ReturnType<typeof setTimeout> | null = null;

function getKey(endpoint: string, params?: Record<string, string | number>): string {
  if (!params) return endpoint;
  const sorted = Object.entries(params)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${k}=${v}`)
    .join("&");
  return `${endpoint}?${sorted}`;
}

function persist(): void {
  try {
    const entries = Array.from(cache.entries());
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    if (persistTimer) {
      clearTimeout(persistTimer);
      persistTimer = null;
    }
  }
}

function schedulePersist(): void {
  if (persistTimer) clearTimeout(persistTimer);
  persistTimer = setTimeout(persist, 500);
}

function hydrate(): void {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const entries = JSON.parse(raw) as [string, { data: unknown; timestamp: number }][];
    const now = Date.now();
    for (const [key, entry] of entries) {
      if (now - entry.timestamp <= DEFAULT_TTL) {
        cache.set(key, entry);
      }
    }
  } catch {
    // localStorage unavailable or quota exceeded
  }
}

hydrate();

export function getCached<T>(
  endpoint: string,
  params?: Record<string, string | number>,
  ttl = DEFAULT_TTL,
): T | null {
  const key = getKey(endpoint, params);
  const entry = cache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.timestamp > ttl) {
    cache.delete(key);
    return null;
  }
  return entry.data as T;
}

export function setCache<T>(
  endpoint: string,
  data: T,
  params?: Record<string, string | number>,
): void {
  const key = getKey(endpoint, params);
  cache.set(key, { data, timestamp: Date.now() });
  schedulePersist();
}

export function dedupe<T>(
  endpoint: string,
  fetcher: () => Promise<T>,
  params?: Record<string, string | number>,
): Promise<T> {
  const key = getKey(endpoint, params);

  const cached = getCached<T>(endpoint, params);
  if (cached) return Promise.resolve(cached);

  const existing = pending.get(key);
  if (existing) return existing as Promise<T>;

  const promise = fetcher().finally(() => pending.delete(key));
  pending.set(key, promise);
  return promise;
}

export function clearCache(): void {
  cache.clear();
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // localStorage unavailable
  }
}

export function invalidateCache(pattern?: RegExp): void {
  if (!pattern) {
    cache.clear();
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // localStorage unavailable
    }
    return;
  }
  for (const key of cache.keys()) {
    if (pattern.test(key)) cache.delete(key);
  }
}
