import { getTvDetail, getMediaCast, getSimilarMedia, getRecommendations, getTrailerKey } from "@/lib/tmdb";
import { notFound } from "next/navigation";
import TvDetailClient from "./TvDetailClient";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function TvDetailPage({ params }: Props) {
  const { id } = await params;
  const tvId = parseInt(id);
  if (isNaN(tvId)) notFound();

  const [show, cast, similar, recommendations, trailerKey] = await Promise.all([
    getTvDetail(tvId),
    getMediaCast(tvId, true),
    getSimilarMedia(tvId, true, false),
    getRecommendations(tvId, true, false),
    getTrailerKey(tvId, true),
  ]);

  if (!show) notFound();

  return (
    <TvDetailClient
      show={show}
      cast={cast.slice(0, 10)}
      similar={similar}
      recommendations={recommendations}
      trailerKey={trailerKey}
    />
  );
}
