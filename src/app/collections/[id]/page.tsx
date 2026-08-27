import { getCollection } from "@/lib/tmdb";
import { CURATED_COLLECTIONS } from "@/lib/collections";
import { notFound } from "next/navigation";
import CollectionDetailClient from "./CollectionDetailClient";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function CollectionPage({ params }: Props) {
  const { id } = await params;
  const collectionId = parseInt(id, 10);
  if (isNaN(collectionId)) return notFound();

  const data = await getCollection(collectionId);
  if (!data) return notFound();

  const curated = CURATED_COLLECTIONS.find((c) => c.id === collectionId);

  return (
    <CollectionDetailClient
      collection={data as Record<string, unknown>}
      curated={curated ?? null}
    />
  );
}
