"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import {
  getAnimeMode,
  setAnimeMode as saveAnimeMode,
  getMyList,
  addToMyList as saveAdd,
  removeFromMyList as saveRemove,
  getContinueWatching,
  addToContinueWatching as saveContinueWatching,
  removeFromContinueWatching as saveRemoveContinueWatching,
} from "@/lib/storage";
import type { MediaItem } from "@/types";

// --- ANIME MODE ---
const AnimeModeContext = createContext<{
  animeMode: boolean;
  toggleAnimeMode: () => void;
}>({ animeMode: false, toggleAnimeMode: () => {} });

export function useAnimeMode() {
  return useContext(AnimeModeContext);
}

// --- MY LIST ---
interface ContinueWatchingItem {
  id: number;
  title: string;
  posterPath: string | null;
  type: "movie" | "tv";
  season?: number;
  episode?: number;
  timestamp: number;
  progress?: number;
}

const MyListContext = createContext<{
  myList: MediaItem[];
  toggleMyList: (item: MediaItem) => void;
  isInMyList: (id: number) => boolean;
  continueWatching: ContinueWatchingItem[];
  addContinueWatching: (item: {
    id: number;
    title: string;
    posterPath: string | null;
    type: "movie" | "tv";
    season?: number;
    episode?: number;
    progress?: number;
  }) => void;
  removeContinueWatching: (
    id: number,
    season?: number,
    episode?: number
  ) => void;
}>({
  myList: [],
  toggleMyList: () => {},
  isInMyList: () => false,
  continueWatching: [],
  addContinueWatching: () => {},
  removeContinueWatching: () => {},
});

export function useMyList() {
  return useContext(MyListContext);
}

export default function Providers({ children }: { children: React.ReactNode }) {
  const [animeMode, setAnimeMode] = useState(false);
  const [myList, setMyList] = useState<MediaItem[]>([]);
  const [continueWatching, setContinueWatching] = useState<
    ContinueWatchingItem[]
  >([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setAnimeMode(getAnimeMode());
    setMyList(getMyList());
    setContinueWatching(getContinueWatching());
    setMounted(true);
  }, []);

  const toggleAnimeMode = useCallback(() => {
    setAnimeMode((prev) => {
      const next = !prev;
      saveAnimeMode(next);
      return next;
    });
  }, []);

  const toggleMyList = useCallback((item: MediaItem) => {
    setMyList((prev) => {
      const exists = prev.some((m) => m.id === item.id);
      if (exists) {
        saveRemove(item.id);
        return prev.filter((m) => m.id !== item.id);
      } else {
        saveAdd(item);
        return [...prev, item];
      }
    });
  }, []);

  const isInMyList = useCallback(
    (id: number) => myList.some((m) => m.id === id),
    [myList]
  );

  const addContinueWatching = useCallback(
    (item: {
      id: number;
      title: string;
      posterPath: string | null;
      type: "movie" | "tv";
      season?: number;
      episode?: number;
      progress?: number;
    }) => {
      saveContinueWatching(item);
      setContinueWatching(getContinueWatching());
    },
    []
  );

  const removeContinueWatching = useCallback(
    (id: number, season?: number, episode?: number) => {
      saveRemoveContinueWatching(id, season, episode);
      setContinueWatching(getContinueWatching());
    },
    []
  );

  return (
    <AnimeModeContext.Provider value={{ animeMode, toggleAnimeMode }}>
      <MyListContext.Provider
        value={{
          myList,
          toggleMyList,
          isInMyList,
          continueWatching,
          addContinueWatching,
          removeContinueWatching,
        }}
      >
        {mounted ? (
          children
        ) : (
          <div className="min-h-screen bg-[#0a0a0a]" />
        )}
      </MyListContext.Provider>
    </AnimeModeContext.Provider>
  );
}
