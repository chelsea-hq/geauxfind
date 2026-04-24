import { KidsEatFreeDirectory } from "@/components/kids/KidsEatFreeDirectory";
import data from "../../../data/kids-eat-free.json";
import { buildMetadata } from "@/lib/seo";
import FreshnessBadge from "@/components/FreshnessBadge";
import { JsonLd } from "@/components/JsonLd";
import { RelatedLinks } from "@/components/RelatedLinks";
import { filterOperational } from "@/lib/place-status";
import Link from "next/link";

const operationalDeals = filterOperational(data.deals);

export const metadata = buildMetadata({
  title: "Kids Eat Free in Lafayette & Acadiana — Daily Deals | GeauxFind",
  description:
    "Every restaurant in Lafayette, Broussard, Youngsville, and Acadiana where kids eat free or cheap — organized by day of the week. Updated regularly.",
  path: "/kids-eat-free",
});

const DAYS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"] as const;

export default function KidsEatFreePage() {
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Kids Eat Free in Acadiana",
    itemListElement: operationalDeals.slice(0, 40).map((d, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: d.name,
    })),
  };

  return (
    <main className="mx-auto max-w-4xl space-y-6 px-4 pb-16 pt-10">
      <JsonLd data={itemList} />
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-3xl" aria-hidden="true">🍽️</span>
          <h1 className="text-4xl text-[var(--cajun-red)] text-pretty">Kids Eat Free</h1>
          <FreshnessBadge file="kids-eat-free.json" label="Refreshed" />
        </div>
        <p className="text-lg text-[var(--warm-gray)]">
          Acadiana restaurants where the little ones eat free (or cheap!) — organized by day of the week.
        </p>
      </div>

      <nav aria-label="Jump to day" className="flex flex-wrap gap-2 text-sm">
        {DAYS.map((day) => (
          <Link
            key={day}
            href={`/kids-eat-free/${day}`}
            className="rounded-full border border-[var(--warm-gray)]/25 bg-white px-3 py-1 capitalize text-[var(--cast-iron)] transition hover:border-[var(--cajun-red)] hover:text-[var(--cajun-red)]"
          >
            {day}
          </Link>
        ))}
      </nav>

      <div className="flex gap-3 rounded-[12px] border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
        <span className="mt-0.5 shrink-0 text-base" aria-hidden="true">⚠️</span>
        <p>
          <strong>Heads up:</strong> {data.disclaimer}
        </p>
      </div>

      <KidsEatFreeDirectory deals={operationalDeals} lastUpdated={data.lastUpdated} />

      <RelatedLinks
        title="More family-friendly Acadiana guides"
        links={[
          { href: "/weekend-brunch", label: "Weekend Brunch", description: "Saturday + Sunday family-friendly spots" },
          { href: "/food", label: "All Restaurants", description: "Filter by city, price, and vibe" },
          { href: "/tonight", label: "Tonight in Acadiana", description: "Events + kids deals today" },
          { href: "/live-music", label: "Family-friendly Music", description: "Daytime + early-evening shows" },
          { href: "/events", label: "Events & Festivals", description: "Free + ticketed family events" },
        ]}
      />
    </main>
  );
}
