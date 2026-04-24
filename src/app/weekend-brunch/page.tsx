import { WeekendBrunchDirectory } from "@/components/brunch/WeekendBrunchDirectory";
import data from "../../../data/weekend-brunch.json";
import { buildMetadata } from "@/lib/seo";
import FreshnessBadge from "@/components/FreshnessBadge";
import { JsonLd } from "@/components/JsonLd";
import { RelatedLinks } from "@/components/RelatedLinks";
import { filterOperational } from "@/lib/place-status";
import Link from "next/link";

const operationalSpots = filterOperational(data.spots);

export const metadata = buildMetadata({
  title: "Weekend Brunch in Lafayette & Acadiana — Saturday & Sunday | GeauxFind",
  description:
    "The best Saturday and Sunday brunch spots in Lafayette, Broussard, Youngsville, and across Acadiana — from bottomless mimosas to Cajun Benedict. Updated regularly.",
  path: "/weekend-brunch",
});

export default function WeekendBrunchPage() {
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Weekend Brunch Spots in Acadiana",
    itemListElement: operationalSpots.slice(0, 30).map((spot, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: spot.name,
    })),
  };

  return (
    <main className="mx-auto max-w-4xl space-y-6 px-4 pb-16 pt-10">
      <JsonLd data={itemList} />
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-3xl" aria-hidden="true">🥂</span>
          <h1 className="text-4xl text-[var(--cajun-red)] text-pretty">Weekend Brunch in Acadiana</h1>
          <FreshnessBadge file="weekend-brunch.json" label="Refreshed" />
        </div>
        <p className="text-lg text-[var(--warm-gray)]">
          Saturday and Sunday brunch across Acadiana — mimosas, Cajun classics, and good vibes.
        </p>
      </div>

      <nav aria-label="Jump to day" className="flex gap-2 text-sm">
        <Link
          href="/weekend-brunch/saturday"
          className="rounded-full border border-[var(--warm-gray)]/25 bg-white px-4 py-1 text-[var(--cast-iron)] transition hover:border-[var(--cajun-red)] hover:text-[var(--cajun-red)]"
        >
          Saturday brunch
        </Link>
        <Link
          href="/weekend-brunch/sunday"
          className="rounded-full border border-[var(--warm-gray)]/25 bg-white px-4 py-1 text-[var(--cast-iron)] transition hover:border-[var(--cajun-red)] hover:text-[var(--cajun-red)]"
        >
          Sunday brunch
        </Link>
      </nav>

      <div className="flex gap-3 rounded-[12px] border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
        <span className="mt-0.5 shrink-0 text-base" aria-hidden="true">☀️</span>
        <p>
          <strong>Heads up:</strong> {data.disclaimer}
        </p>
      </div>

      <WeekendBrunchDirectory spots={operationalSpots} lastUpdated={data.lastUpdated} />

      <RelatedLinks
        title="More Acadiana weekend plans"
        links={[
          { href: "/this-weekend", label: "This Weekend Roundup", description: "Full Fri-Sun plan" },
          { href: "/tonight", label: "Tonight in Acadiana", description: "Live music + events today" },
          { href: "/kids-eat-free", label: "Kids Eat Free", description: "Family deals by day" },
          { href: "/live-music", label: "Live Music Venues", description: "Brunch with music options" },
          { href: "/best/beignet-lafayette", label: "Best Beignets", description: "Pillowy Cajun-French doughnuts" },
          { href: "/food", label: "All Restaurants", description: "Filter by city + vibe" },
        ]}
      />
    </main>
  );
}
