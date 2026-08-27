import { MOVIE_GENRES } from "@/lib/constants";
import MoviesPageClient from "./MoviesPageClient";

export default function MoviesPage() {
  return <MoviesPageClient genres={MOVIE_GENRES} />;
}
