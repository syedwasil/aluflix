export const TMDB_API_KEY = "4183b4f47005561adca0ff74c354fe6e";
export const TMDB_BASE_URL =
  "https://lucky-brook-eb7b.syedwasil2k23.workers.dev/3";

export const IMAGE_BASE_URL = "https://image.tmdb.org/t/p";
export const POSTER_W500 = `${IMAGE_BASE_URL}/w500`;
export const POSTER_W342 = `${IMAGE_BASE_URL}/w342`;
export const BACKDROP_W1280 = `${IMAGE_BASE_URL}/w1280`;
export const BACKDROP_ORIGINAL = `${IMAGE_BASE_URL}/original`;

export const ANIME_GENRE_ID = 16;
export const ANIME_KEYWORD_ID = 210024;

export const MOVIE_GENRES: { id: number; name: string }[] = [
  { id: 28, name: "Action" },
  { id: 12, name: "Adventure" },
  { id: 16, name: "Animation" },
  { id: 35, name: "Comedy" },
  { id: 80, name: "Crime" },
  { id: 99, name: "Documentary" },
  { id: 18, name: "Drama" },
  { id: 10751, name: "Family" },
  { id: 14, name: "Fantasy" },
  { id: 36, name: "History" },
  { id: 27, name: "Horror" },
  { id: 10402, name: "Music" },
  { id: 9648, name: "Mystery" },
  { id: 10749, name: "Romance" },
  { id: 878, name: "Sci-Fi" },
  { id: 10770, name: "TV Movie" },
  { id: 53, name: "Thriller" },
  { id: 10752, name: "War" },
  { id: 37, name: "Western" },
];

export const TV_GENRES: { id: number; name: string }[] = [
  { id: 10759, name: "Action & Adventure" },
  { id: 16, name: "Animation" },
  { id: 35, name: "Comedy" },
  { id: 80, name: "Crime" },
  { id: 99, name: "Documentary" },
  { id: 18, name: "Drama" },
  { id: 10751, name: "Family" },
  { id: 10762, name: "Kids" },
  { id: 9648, name: "Mystery" },
  { id: 10763, name: "News" },
  { id: 10764, name: "Reality" },
  { id: 10765, name: "Sci-Fi & Fantasy" },
  { id: 10766, name: "Soap" },
  { id: 10767, name: "Talk" },
  { id: 10768, name: "War & Politics" },
  { id: 37, name: "Western" },
];

export const SORT_OPTIONS = [
  { value: "popularity.desc", label: "Popular" },
  { value: "vote_average.desc", label: "Top Rated" },
  { value: "primary_release_date.desc", label: "Newest" },
] as const;

export type SortValue = (typeof SORT_OPTIONS)[number]["value"];
