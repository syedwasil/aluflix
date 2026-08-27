import {
  getTrendingMovies,
  getTrendingTvShows,
  getTopRatedMovies,
  getTopRatedTvShows,
  getUpcomingMovies,
  getPopularMovies,
  getPopularTvShows,
  getAnimations,
  getNowPlayingMovies,
  getAiringTodayTv,
  getOnTheAirTv,
} from "@/lib/tmdb";
import HomeClient from "./HomeClient";

export default async function HomePage() {
  const [
    trendingMovies,
    trendingTv,
    topRatedMovies,
    topRatedTv,
    upcoming,
    popularMovies,
    popularTv,
    animations,
    nowPlaying,
    airingToday,
    onTheAir,
  ] = await Promise.all([
    getTrendingMovies(false),
    getTrendingTvShows(false),
    getTopRatedMovies(false),
    getTopRatedTvShows(false),
    getUpcomingMovies(false),
    getPopularMovies(false),
    getPopularTvShows(false),
    getAnimations(false),
    getNowPlayingMovies(false),
    getAiringTodayTv(false),
    getOnTheAirTv(false),
  ]);

  return (
    <HomeClient
      trendingMovies={trendingMovies}
      trendingTv={trendingTv}
      topRatedMovies={topRatedMovies}
      topRatedTv={topRatedTv}
      upcoming={upcoming}
      popularMovies={popularMovies}
      popularTv={popularTv}
      animations={animations}
      nowPlaying={nowPlaying}
      airingToday={airingToday}
      onTheAir={onTheAir}
    />
  );
}
