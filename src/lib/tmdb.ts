import {
  TMDB_API_KEY,
  TMDB_BASE_URL,
  ANIME_GENRE_ID,
  ANIME_KEYWORD_ID,
} from "./constants";
import type {
  MediaItem,
  MovieDetail,
  TvDetail,
  Episode,
  CastMember,
  Video,
  Genre,
} from "@/types";

function animeParams(animeMode: boolean): string {
  return animeMode
    ? `&with_genres=${ANIME_GENRE_ID}&with_keywords=${ANIME_KEYWORD_ID}`
    : "";
}

function animeKeywordOnly(animeMode: boolean): string {
  return animeMode ? `&with_keywords=${ANIME_KEYWORD_ID}` : "";
}

// Short revalidation (5 min) for fresh content like trending/new releases
const FRESH_REVALIDATE = 300;
// Longer revalidation (1 hour) for stable content like top rated
const STABLE_REVALIDATE = 3600;

async function fetchJson<T>(
  url: string,
  revalidate = FRESH_REVALIDATE
): Promise<T | null> {
  try {
    const res = await fetch(url, { next: { revalidate } });
    if (!res.ok) return null;
    return res.json();
  } catch (e) {
    console.error("Fetch error:", e);
    return null;
  }
}

function filterAnime<T extends { genre_ids?: number[] }>(
  results: T[],
  animeMode: boolean
): T[] {
  if (!animeMode) return results;
  return results.filter(
    (item) => item.genre_ids && item.genre_ids.includes(ANIME_GENRE_ID)
  );
}

// --- TRENDING (revalidates every 5 min) ---
export async function getTrendingMovies(
  animeMode: boolean,
  page = 1
): Promise<MediaItem[]> {
  const url = animeMode
    ? `${TMDB_BASE_URL}/discover/movie?api_key=${TMDB_API_KEY}&page=${page}&with_genres=${ANIME_GENRE_ID}&with_keywords=${ANIME_KEYWORD_ID}&sort_by=popularity.desc`
    : `${TMDB_BASE_URL}/trending/movie/day?api_key=${TMDB_API_KEY}&page=${page}`;
  const data = await fetchJson<{ results: MediaItem[] }>(url);
  return data?.results ?? [];
}

export async function getTrendingTvShows(
  animeMode: boolean,
  page = 1
): Promise<MediaItem[]> {
  const url = animeMode
    ? `${TMDB_BASE_URL}/discover/tv?api_key=${TMDB_API_KEY}&page=${page}&with_genres=${ANIME_GENRE_ID}&with_keywords=${ANIME_KEYWORD_ID}&sort_by=popularity.desc`
    : `${TMDB_BASE_URL}/trending/tv/day?api_key=${TMDB_API_KEY}&page=${page}`;
  const data = await fetchJson<{ results: MediaItem[] }>(url);
  return data?.results ?? [];
}

// --- NOW PLAYING (fresh) ---
export async function getNowPlayingMovies(
  animeMode: boolean,
  page = 1
): Promise<MediaItem[]> {
  const url = animeMode
    ? `${TMDB_BASE_URL}/discover/movie?api_key=${TMDB_API_KEY}&page=${page}&with_genres=${ANIME_GENRE_ID}&with_keywords=${ANIME_KEYWORD_ID}&sort_by=popularity.desc`
    : `${TMDB_BASE_URL}/movie/now_playing?api_key=${TMDB_API_KEY}&page=${page}`;
  const data = await fetchJson<{ results: MediaItem[] }>(url);
  return data?.results ?? [];
}

// --- TOP RATED (stable) ---
export async function getTopRatedMovies(
  animeMode: boolean,
  page = 1
): Promise<MediaItem[]> {
  const url = animeMode
    ? `${TMDB_BASE_URL}/discover/movie?api_key=${TMDB_API_KEY}&page=${page}&with_genres=${ANIME_GENRE_ID}&with_keywords=${ANIME_KEYWORD_ID}&sort_by=vote_average.desc&vote_count.gte=500`
    : `${TMDB_BASE_URL}/movie/top_rated?api_key=${TMDB_API_KEY}&page=${page}`;
  const data = await fetchJson<{ results: MediaItem[] }>(
    url,
    STABLE_REVALIDATE
  );
  return data?.results ?? [];
}

export async function getTopRatedTvShows(
  animeMode: boolean,
  page = 1
): Promise<MediaItem[]> {
  const url = animeMode
    ? `${TMDB_BASE_URL}/discover/tv?api_key=${TMDB_API_KEY}&page=${page}&with_genres=${ANIME_GENRE_ID}&with_keywords=${ANIME_KEYWORD_ID}&sort_by=vote_average.desc&vote_count.gte=500`
    : `${TMDB_BASE_URL}/tv/top_rated?api_key=${TMDB_API_KEY}&page=${page}`;
  const data = await fetchJson<{ results: MediaItem[] }>(
    url,
    STABLE_REVALIDATE
  );
  return data?.results ?? [];
}

// --- UPCOMING (fresh — only truly unreleased movies) ---
export async function getUpcomingMovies(
  animeMode: boolean,
  page = 1
): Promise<MediaItem[]> {
  const today = new Date().toISOString().slice(0, 10);
  const url = animeMode
    ? `${TMDB_BASE_URL}/discover/movie?api_key=${TMDB_API_KEY}&page=${page}&with_genres=${ANIME_GENRE_ID}&with_keywords=${ANIME_KEYWORD_ID}&sort_by=primary_release_date.asc&primary_release_date.gte=${today}`
    : `${TMDB_BASE_URL}/discover/movie?api_key=${TMDB_API_KEY}&page=${page}&sort_by=primary_release_date.asc&primary_release_date.gte=${today}&with_release_type=2|3`;
  const data = await fetchJson<{ results: MediaItem[] }>(url);
  return (data?.results ?? []).filter(
    (m) => m.poster_path && m.release_date && m.release_date > today
  );
}

// --- POPULAR ---
export async function getPopularMovies(
  animeMode: boolean,
  page = 1
): Promise<MediaItem[]> {
  const url = animeMode
    ? `${TMDB_BASE_URL}/discover/movie?api_key=${TMDB_API_KEY}&page=${page}&with_genres=${ANIME_GENRE_ID}&with_keywords=${ANIME_KEYWORD_ID}&sort_by=popularity.desc`
    : `${TMDB_BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}&page=${page}`;
  const data = await fetchJson<{ results: MediaItem[] }>(url);
  return data?.results ?? [];
}

export async function getPopularTvShows(
  animeMode: boolean,
  page = 1
): Promise<MediaItem[]> {
  const url = animeMode
    ? `${TMDB_BASE_URL}/discover/tv?api_key=${TMDB_API_KEY}&page=${page}&with_genres=${ANIME_GENRE_ID}&with_keywords=${ANIME_KEYWORD_ID}&sort_by=popularity.desc`
    : `${TMDB_BASE_URL}/tv/popular?api_key=${TMDB_API_KEY}&page=${page}`;
  const data = await fetchJson<{ results: MediaItem[] }>(url);
  return data?.results ?? [];
}

// --- ANIMATIONS ---
export async function getAnimations(
  animeMode: boolean,
  page = 1
): Promise<MediaItem[]> {
  const ak = animeKeywordOnly(animeMode);
  const url = `${TMDB_BASE_URL}/discover/movie?api_key=${TMDB_API_KEY}&with_genres=${ANIME_GENRE_ID}&sort_by=popularity.desc&page=${page}${ak}`;
  const data = await fetchJson<{ results: MediaItem[] }>(url);
  return data?.results ?? [];
}

// --- AIRING TODAY TV (fresh) ---
export async function getAiringTodayTv(
  animeMode: boolean,
  page = 1
): Promise<MediaItem[]> {
  const url = animeMode
    ? `${TMDB_BASE_URL}/discover/tv?api_key=${TMDB_API_KEY}&page=${page}&with_genres=${ANIME_GENRE_ID}&with_keywords=${ANIME_KEYWORD_ID}&sort_by=popularity.desc`
    : `${TMDB_BASE_URL}/tv/airing_today?api_key=${TMDB_API_KEY}&page=${page}`;
  const data = await fetchJson<{ results: MediaItem[] }>(url);
  return data?.results ?? [];
}

// --- ON THE AIR TV ---
export async function getOnTheAirTv(
  animeMode: boolean,
  page = 1
): Promise<MediaItem[]> {
  const url = animeMode
    ? `${TMDB_BASE_URL}/discover/tv?api_key=${TMDB_API_KEY}&page=${page}&with_genres=${ANIME_GENRE_ID}&with_keywords=${ANIME_KEYWORD_ID}&sort_by=popularity.desc`
    : `${TMDB_BASE_URL}/tv/on_the_air?api_key=${TMDB_API_KEY}&page=${page}`;
  const data = await fetchJson<{ results: MediaItem[] }>(url);
  return data?.results ?? [];
}

// --- TOP IN INDIA ---
export async function getTopInIndia(
  animeMode: boolean,
  page = 1
): Promise<MediaItem[]> {
  const ap = animeParams(animeMode);
  const url = `${TMDB_BASE_URL}/discover/movie?api_key=${TMDB_API_KEY}&with_origin_country=IN&sort_by=popularity.desc&page=${page}${ap}`;
  const data = await fetchJson<{ results: MediaItem[] }>(url);
  return data?.results ?? [];
}

// --- DISCOVER BY GENRE ---
export async function getMoviesByGenre(
  genreId: number,
  animeMode: boolean,
  page = 1
): Promise<MediaItem[]> {
  const ak = animeKeywordOnly(animeMode);
  const url = `${TMDB_BASE_URL}/discover/movie?api_key=${TMDB_API_KEY}&with_genres=${genreId}${ak}&sort_by=popularity.desc&page=${page}`;
  const data = await fetchJson<{ results: MediaItem[] }>(url);
  return data?.results ?? [];
}

export async function getTvShowsByGenre(
  genreId: number,
  animeMode: boolean,
  page = 1
): Promise<MediaItem[]> {
  const ak = animeKeywordOnly(animeMode);
  const url = `${TMDB_BASE_URL}/discover/tv?api_key=${TMDB_API_KEY}&with_genres=${genreId}${ak}&sort_by=popularity.desc&page=${page}`;
  const data = await fetchJson<{ results: MediaItem[] }>(url);
  return data?.results ?? [];
}

// --- DISCOVER WITH SORT ---
export async function discoverMovies(
  sortBy: string,
  animeMode: boolean,
  page = 1
): Promise<{ results: MediaItem[]; total_pages: number }> {
  const ap = animeParams(animeMode);
  const url = `${TMDB_BASE_URL}/discover/movie?api_key=${TMDB_API_KEY}&sort_by=${sortBy}${ap}&page=${page}`;
  const data = await fetchJson<{ results: MediaItem[]; total_pages: number }>(
    url
  );
  return { results: data?.results ?? [], total_pages: data?.total_pages ?? 1 };
}

export async function discoverTvShows(
  sortBy: string,
  animeMode: boolean,
  page = 1
): Promise<{ results: MediaItem[]; total_pages: number }> {
  const ap = animeParams(animeMode);
  const url = `${TMDB_BASE_URL}/discover/tv?api_key=${TMDB_API_KEY}&sort_by=${sortBy}${ap}&page=${page}`;
  const data = await fetchJson<{ results: MediaItem[]; total_pages: number }>(
    url
  );
  return { results: data?.results ?? [], total_pages: data?.total_pages ?? 1 };
}

// --- DETAILS ---
export async function getMovieDetail(id: number): Promise<MovieDetail | null> {
  const url = `${TMDB_BASE_URL}/movie/${id}?api_key=${TMDB_API_KEY}`;
  return fetchJson<MovieDetail>(url, STABLE_REVALIDATE);
}

export async function getTvDetail(id: number): Promise<TvDetail | null> {
  const url = `${TMDB_BASE_URL}/tv/${id}?api_key=${TMDB_API_KEY}`;
  return fetchJson<TvDetail>(url, STABLE_REVALIDATE);
}

// --- EPISODES ---
export async function getTvShowEpisodes(
  tvId: number,
  seasonNumber: number
): Promise<Episode[]> {
  const url = `${TMDB_BASE_URL}/tv/${tvId}/season/${seasonNumber}?api_key=${TMDB_API_KEY}`;
  const data = await fetchJson<{ episodes: Episode[] }>(url);
  return data?.episodes ?? [];
}

// --- CAST ---
export async function getMediaCast(
  id: number,
  isTvShow: boolean
): Promise<CastMember[]> {
  const type = isTvShow ? "tv" : "movie";
  const url = `${TMDB_BASE_URL}/${type}/${id}/credits?api_key=${TMDB_API_KEY}`;
  const data = await fetchJson<{ cast: CastMember[] }>(
    url,
    STABLE_REVALIDATE
  );
  return data?.cast ?? [];
}

// --- SIMILAR ---
export async function getSimilarMedia(
  id: number,
  isTvShow: boolean,
  animeMode: boolean,
  page = 1
): Promise<MediaItem[]> {
  const type = isTvShow ? "tv" : "movie";
  const url = `${TMDB_BASE_URL}/${type}/${id}/similar?api_key=${TMDB_API_KEY}&page=${page}`;
  const data = await fetchJson<{ results: MediaItem[] }>(url);
  return filterAnime(data?.results ?? [], animeMode);
}

// --- RECOMMENDATIONS ---
export async function getRecommendations(
  id: number,
  isTvShow: boolean,
  animeMode: boolean,
  page = 1
): Promise<MediaItem[]> {
  const type = isTvShow ? "tv" : "movie";
  const url = `${TMDB_BASE_URL}/${type}/${id}/recommendations?api_key=${TMDB_API_KEY}&page=${page}`;
  const data = await fetchJson<{ results: MediaItem[] }>(url);
  return filterAnime(data?.results ?? [], animeMode);
}

// --- TRAILER ---
export async function getTrailerKey(
  id: number,
  isTvShow: boolean
): Promise<string | null> {
  const type = isTvShow ? "tv" : "movie";
  const url = `${TMDB_BASE_URL}/${type}/${id}/videos?api_key=${TMDB_API_KEY}`;
  const data = await fetchJson<{ results: Video[] }>(url, STABLE_REVALIDATE);
  if (!data?.results?.length) return null;

  const yt = data.results.filter((v) => v.site === "YouTube");
  if (!yt.length) return null;

  const trailer = yt.find((v) => v.type === "Trailer");
  return trailer?.key ?? yt[0].key;
}

// --- COLLECTION ---
export async function getCollection(id: number) {
  const url = `${TMDB_BASE_URL}/collection/${id}?api_key=${TMDB_API_KEY}`;
  return fetchJson<Record<string, unknown>>(url, STABLE_REVALIDATE);
}

// --- SEARCH ---
export async function searchMulti(
  query: string,
  animeMode: boolean,
  page = 1
): Promise<MediaItem[]> {
  if (!query.trim()) return [];
  const url = `${TMDB_BASE_URL}/search/multi?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(query)}&page=${page}`;
  const data = await fetchJson<{ results: MediaItem[] }>(url);
  return filterAnime(data?.results ?? [], animeMode);
}

// --- GENRES ---
export async function getMovieGenres(): Promise<Genre[]> {
  const url = `${TMDB_BASE_URL}/genre/movie/list?api_key=${TMDB_API_KEY}`;
  const data = await fetchJson<{ genres: Genre[] }>(
    url,
    STABLE_REVALIDATE
  );
  return data?.genres ?? [];
}

export async function getTvGenres(): Promise<Genre[]> {
  const url = `${TMDB_BASE_URL}/genre/tv/list?api_key=${TMDB_API_KEY}`;
  const data = await fetchJson<{ genres: Genre[] }>(
    url,
    STABLE_REVALIDATE
  );
  return data?.genres ?? [];
}
