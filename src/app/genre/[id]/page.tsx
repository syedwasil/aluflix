import { MOVIE_GENRES, TV_GENRES } from "@/lib/constants";
import GenrePageClient from "./GenrePageClient";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function GenrePage({ params }: Props) {
  const { id } = await params;
  const genreId = parseInt(id);

  // Find genre name
  const allGenres = [...MOVIE_GENRES, ...TV_GENRES];
  const genre = allGenres.find((g) => g.id === genreId);

  return (
    <GenrePageClient
      genreId={genreId}
      genreName={genre?.name ?? "Genre"}
      movieGenres={MOVIE_GENRES}
      tvGenres={TV_GENRES}
    />
  );
}
