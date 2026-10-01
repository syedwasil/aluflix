import type { MediaItem } from "@/types";

const MY_LIST_KEY = "aluflix_my_list";
const ANIME_MODE_KEY = "aluflix_anime_mode";
const CONTINUE_WATCHING_KEY = "aluflix_continue_watching";
const FOLLOWED_KEY = "aluflix_followed";
const CUSTOM_LETTERS_KEY = "aluflix_letters";

interface ContinueWatchingItem {
  id: number;
  title: string;
  posterPath: string | null;
  type: "movie" | "tv";
  season?: number;
  episode?: number;
  timestamp: number;
  progress?: number; // 0-100 percentage
}

// --- MY LIST ---
export function getMyList(): MediaItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(MY_LIST_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addToMyList(item: MediaItem): void {
  const list = getMyList();
  if (!list.find((m) => m.id === item.id)) {
    list.push(item);
    localStorage.setItem(MY_LIST_KEY, JSON.stringify(list));
  }
}

export function removeFromMyList(id: number): void {
  const list = getMyList().filter((m) => m.id !== id);
  localStorage.setItem(MY_LIST_KEY, JSON.stringify(list));
}

export function isInMyList(id: number): boolean {
  return getMyList().some((m) => m.id === id);
}

// --- ANIME MODE ---
export function getAnimeMode(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(ANIME_MODE_KEY) === "true";
}

export function setAnimeMode(value: boolean): void {
  localStorage.setItem(ANIME_MODE_KEY, String(value));
}

// --- CONTINUE WATCHING ---
export function getContinueWatching(): ContinueWatchingItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(CONTINUE_WATCHING_KEY);
    const items: ContinueWatchingItem[] = raw ? JSON.parse(raw) : [];
    // Sort by most recent
    return items.sort((a, b) => b.timestamp - a.timestamp);
  } catch {
    return [];
  }
}

export function addToContinueWatching(item: {
  id: number;
  title: string;
  posterPath: string | null;
  type: "movie" | "tv";
  season?: number;
  episode?: number;
  progress?: number;
}): void {
  const list = getContinueWatching();
  const existing = list.findIndex(
    (w) =>
      w.id === item.id &&
      w.season === item.season &&
      w.episode === item.episode
  );

  const entry: ContinueWatchingItem = {
    ...item,
    timestamp: Date.now(),
    progress: item.progress ?? 0,
  };

  if (existing !== -1) {
    list[existing] = entry;
  } else {
    list.unshift(entry);
  }

  // Keep only last 20 items
  const trimmed = list.slice(0, 20);
  localStorage.setItem(CONTINUE_WATCHING_KEY, JSON.stringify(trimmed));
}

export function removeFromContinueWatching(
  id: number,
  season?: number,
  episode?: number
): void {
  const list = getContinueWatching().filter(
    (w) =>
      !(w.id === id && w.season === season && w.episode === episode)
  );
  localStorage.setItem(CONTINUE_WATCHING_KEY, JSON.stringify(list));
}

// --- FOLLOWED SHOWS (new episode alerts) ---
export interface FollowedShow {
  id: number;
  name: string;
  posterPath: string | null;
  followedAt: number;
  /** Last episode air date we've already alerted about ("" = never alerted) */
  notifiedAirDate: string;
}

export function getFollowedShows(): FollowedShow[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(FOLLOWED_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function isFollowing(id: number): boolean {
  return getFollowedShows().some((f) => f.id === id);
}

export function toggleFollowedShow(show: {
  id: number;
  name: string;
  posterPath?: string | null;
}): FollowedShow[] {
  const list = getFollowedShows();
  const exists = list.find((f) => f.id === show.id);
  let next: FollowedShow[];
  if (exists) {
    next = list.filter((f) => f.id !== show.id);
  } else {
    next = [
      ...list,
      {
        id: show.id,
        name: show.name,
        posterPath: show.posterPath ?? null,
        followedAt: Date.now(),
        notifiedAirDate: "",
      },
    ];
  }
  localStorage.setItem(FOLLOWED_KEY, JSON.stringify(next));
  return next;
}

export function markShowNotified(id: number, airDate: string): void {
  const list = getFollowedShows().map((f) =>
    f.id === id ? { ...f, notifiedAirDate: airDate } : f
  );
  localStorage.setItem(FOLLOWED_KEY, JSON.stringify(list));
}

// --- CUSTOM LOVE LETTERS ---
export interface CustomLetter {
  id: string;
  title: string;
  body: string;
  unlockDate: string; // YYYY-MM-DD ("" = open anytime)
  createdAt: number;
}

export function getCustomLetters(): CustomLetter[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(CUSTOM_LETTERS_KEY);
    const items: CustomLetter[] = raw ? JSON.parse(raw) : [];
    return items.sort((a, b) => b.createdAt - a.createdAt);
  } catch {
    return [];
  }
}

export function addCustomLetter(letter: Omit<CustomLetter, "id" | "createdAt">): CustomLetter[] {
  const list = getCustomLetters();
  const next: CustomLetter[] = [
    ...list,
    {
      ...letter,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: Date.now(),
    },
  ];
  localStorage.setItem(CUSTOM_LETTERS_KEY, JSON.stringify(next));
  return next;
}

export function removeCustomLetter(id: string): CustomLetter[] {
  const next = getCustomLetters().filter((l) => l.id !== id);
  localStorage.setItem(CUSTOM_LETTERS_KEY, JSON.stringify(next));
  return next;
}
