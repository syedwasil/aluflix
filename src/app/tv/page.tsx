import { TV_GENRES } from "@/lib/constants";
import TvPageClient from "./TvPageClient";

export default function TvPage() {
  return <TvPageClient genres={TV_GENRES} />;
}
