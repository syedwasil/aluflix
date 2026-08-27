import { getMovieDetail, getMediaCast, getSimilarMedia, getRecommendations, getTrailerKey } from "@/lib/tmdb";
import { POSTER_W500, BACKDROP_ORIGINAL } from "@/lib/constants";
import { notFound } from "next/navigation";
import MovieDetailClient from "./MovieDetailClient";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function MovieDetailPage({ params }: Props) {
  const { id } = await params;
  const movieId = parseInt(id);
  if (isNaN(movieId)) notFound();

  const [movie, cast, similar, recommendations, trailerKey] = await Promise.all([
    getMovieDetail(movieId),
    getMediaCast(movieId, false),
    getSimilarMedia(movieId, false, false),
    getRecommendations(movieId, false, false),
    getTrailerKey(movieId, false),
  ]);

  if (!movie) notFound();

  return (
    <MovieDetailClient
      movie={movie}
      cast={cast.slice(0, 10)}
      similar={similar}
      recommendations={recommendations}
      trailerKey={trailerKey}
    />
  );
}
