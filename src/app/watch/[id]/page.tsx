import { getMovieDetail, getTvDetail, getTvShowEpisodes } from "@/lib/tmdb";
import { notFound } from "next/navigation";
import WatchClient from "./WatchClient";
import type { MediaItem } from "@/types";

interface Props {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ s?: string; e?: string }>;
}

export default async function WatchPage({ params, searchParams }: Props) {
  const { id } = await params;
  const { s, e } = await searchParams;
  const mediaId = parseInt(id);
  if (isNaN(mediaId)) notFound();

  const season = s ? parseInt(s) : undefined;
  const episode = e ? parseInt(e) : undefined;
  const isTvShow = !!(season && episode);

  let title = "";
  let posterPath: string | null = null;
  let overview = "";
  let rating = 0;
  let year = "";
  let runtime = 0;
  let episodeRuntime = 0;
  let mediaItem: MediaItem | undefined;

  if (isTvShow) {
    const show = await getTvDetail(mediaId);
    if (!show) notFound();
    title = show.name;
    posterPath = show.poster_path;
    overview = show.overview;
    rating = show.vote_average;
    year = show.first_air_date
      ? new Date(show.first_air_date).getFullYear().toString()
      : "";
    mediaItem = {
      id: show.id,
      name: show.name,
      overview: show.overview,
      poster_path: show.poster_path,
      backdrop_path: show.backdrop_path,
      first_air_date: show.first_air_date,
      vote_average: show.vote_average,
      vote_count: show.vote_count,
      genre_ids: show.genres.map((g) => g.id),
      media_type: "tv",
      popularity: 0,
    };
    // Episode runtime for the auto-next countdown
    if (season && episode) {
      try {
        const episodes = await getTvShowEpisodes(mediaId, season);
        const ep = episodes.find((e) => e.episode_number === episode);
        episodeRuntime = ep?.runtime ?? 0;
      } catch {
        episodeRuntime = 0;
      }
    }
  } else {
    const movie = await getMovieDetail(mediaId);
    if (!movie) notFound();
    title = movie.title;
    posterPath = movie.poster_path;
    overview = movie.overview;
    rating = movie.vote_average;
    year = movie.release_date
      ? new Date(movie.release_date).getFullYear().toString()
      : "";
    runtime = movie.runtime;
    mediaItem = {
      id: movie.id,
      title: movie.title,
      overview: movie.overview,
      poster_path: movie.poster_path,
      backdrop_path: movie.backdrop_path,
      release_date: movie.release_date,
      vote_average: movie.vote_average,
      vote_count: movie.vote_count,
      genre_ids: movie.genres.map((g) => g.id),
      media_type: "movie",
      popularity: 0,
    };
  }

  return (
    <WatchClient
      tmdbId={mediaId}
      title={title}
      posterPath={posterPath}
      isTvShow={isTvShow}
      season={season}
      episode={episode}
      overview={overview}
      rating={rating}
      year={year}
      runtime={runtime}
      episodeRuntime={episodeRuntime}
      mediaItem={mediaItem}
    />
  );
}
