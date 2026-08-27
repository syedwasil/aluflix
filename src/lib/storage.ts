import type { MediaItem } from "@/types";

const MY_LIST_KEY = "aluflix_my_list";
const ANIME_MODE_KEY = "aluflix_anime_mode";
const CONTINUE_WATCHING_KEY = "aluflix_continue_watching";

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
