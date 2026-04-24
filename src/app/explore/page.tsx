import { Suspense } from "react";
import { buildMetadata } from "@/lib/seo";
import ExploreClient from "./ExploreClient";

export const metadata = buildMetadata({
  title: "Explore Acadiana — Restaurants, Music & Finds in Lafayette, LA | GeauxFind",
  description:
    "Explore Lafayette and Acadiana's best restaurants, live music, hidden finds, and events — filtered by city, price, rating, and vibe.",
  path: "/explore",
});

export default function ExplorePage() {
  return (
    <Suspense fallback={<main className="mx-auto max-w-6xl px-4 py-10">Loading…</main>}>
      <ExploreClient />
    </Suspense>
  );
}
