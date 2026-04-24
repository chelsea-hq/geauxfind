import { buildMetadata, SITE_URL } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import CrawfishClient from "./CrawfishClient";
import crawfishData from "../../../data/crawfish-season.json";

export const metadata = buildMetadata({
  title: "Crawfish in Lafayette — Live Prices, Best Boils & Mudbug Events | GeauxFind",
  description:
    "Live crawfish prices across Acadiana, the best places to buy boiled mudbugs in Lafayette, Broussard, Youngsville, and Breaux Bridge, plus upcoming crawfish festivals and events.",
  path: "/crawfish",
});

export const revalidate = 1800;

export default function CrawfishPage() {
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Acadiana Crawfish Boil Spots",
    url: `${SITE_URL}/crawfish`,
    itemListElement: crawfishData.spots.slice(0, 30).map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "LocalBusiness",
        name: s.name,
        address: {
          "@type": "PostalAddress",
          addressLocality: s.city,
          addressRegion: "LA",
          addressCountry: "US",
        },
      },
    })),
  };

  return (
    <>
      <JsonLd data={itemList} />
      <CrawfishClient />
    </>
  );
}
