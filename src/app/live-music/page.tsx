import { LiveMusicDirectory } from "@/components/music/LiveMusicDirectory";
import { CulturalTraditionsCallout } from "@/components/music/CulturalTraditionsCallout";
import data from "../../../data/live-music.json";
import { buildMetadata, SITE_URL } from "@/lib/seo";
import FreshnessBadge from "@/components/FreshnessBadge";
import { JsonLd } from "@/components/JsonLd";
import { RelatedLinks } from "@/components/RelatedLinks";
import { filterOperational } from "@/lib/place-status";

const operationalVenues = filterOperational(data.venues);

export const metadata = buildMetadata({
  title: "Live Music in Lafayette & Acadiana — Cajun, Zydeco & Blues | GeauxFind",
  description:
    "Find live music every night of the week in Lafayette, Breaux Bridge, Eunice, and Opelousas — Cajun jams, zydeco breakfasts, blues, and more. Updated regularly from local venues.",
  path: "/live-music",
});

export default function LiveMusicPage() {
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Live Music Venues in Acadiana",
    itemListElement: operationalVenues.slice(0, 30).map((v, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: v.name,
      url: `${SITE_URL}/live-music#${v.slug}`,
    })),
  };

  return (
    <main className="mx-auto max-w-4xl space-y-6 px-4 pb-16 pt-10">
      <JsonLd data={itemList} />
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-3xl" aria-hidden="true">🎵</span>
          <h1 className="text-4xl text-[var(--cajun-red)] text-pretty">Live Music in Acadiana</h1>
          <FreshnessBadge file="live-music.json" label="Refreshed" />
        </div>
        <p className="text-lg text-[var(--warm-gray)]">
          Cajun, zydeco, blues, and beyond — find live music across Acadiana every night of the week.
        </p>
      </div>

      <div className="flex gap-3 rounded-[12px] border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
        <span className="mt-0.5 shrink-0 text-base" aria-hidden="true">🎶</span>
        <p>
          <strong>Heads up:</strong> {data.disclaimer}
        </p>
      </div>

      <CulturalTraditionsCallout />

      <LiveMusicDirectory venues={operationalVenues} lastUpdated={data.lastUpdated} />

      <RelatedLinks
        title="More Acadiana music + nightlife"
        links={[
          { href: "/live-music/tonight", label: "Live Music Tonight", description: "Who's playing today" },
          { href: "/live-music/this-weekend", label: "Weekend Music Lineup", description: "Fri / Sat / Sun shows" },
          { href: "/tonight", label: "Tonight in Acadiana", description: "Music + events + deals" },
          { href: "/this-weekend", label: "This Weekend Roundup", description: "Fri-Sun plan" },
          { href: "/events", label: "Events & Festivals", description: "Full Acadiana calendar" },
          { href: "/cajun-connection", label: "Cajun Connection", description: "Louisiana creators + culture" },
        ]}
      />
    </main>
  );
}
