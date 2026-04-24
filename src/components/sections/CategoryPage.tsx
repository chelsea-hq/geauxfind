"use client";

import Image from "next/image";
import { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { EventCard } from "@/components/cards/EventCard";
import { PlaceCard } from "@/components/cards/PlaceCard";
import { RecipeCard } from "@/components/cards/RecipeCard";
import { FilterBar } from "@/components/FilterBar";
import { Pagination } from "@/components/Pagination";
import { events, places, recipes } from "@/data/mock-data";
import { CategoryType } from "@/types";
import FreshnessBadge from "@/components/FreshnessBadge";
import { FaqSection } from "@/components/FaqSection";
import { RelatedLinks } from "@/components/RelatedLinks";
import { JsonLd } from "@/components/JsonLd";
import { CATEGORY_INTROS } from "@/lib/category-intros";
import { SITE_URL } from "@/lib/seo";
import { isOpenNow } from "@/lib/hours";

const CROSS_LINKS: Record<CategoryType, Array<{ href: string; label: string; description: string }>> = {
  food: [
    { href: "/tonight", label: "Tonight in Acadiana", description: "Events + live music + kids deals today" },
    { href: "/kids-eat-free", label: "Kids Eat Free", description: "By day of the week across Acadiana" },
    { href: "/weekend-brunch", label: "Weekend Brunch", description: "Saturday + Sunday picks" },
    { href: "/crawfish", label: "Crawfish Season", description: "Live prices and the best boils" },
    { href: "/best/boudin-lafayette", label: "Best Boudin", description: "Scott, LA and beyond" },
    { href: "/best/gumbo-lafayette", label: "Best Gumbo", description: "Cajun vs Creole — Acadiana's finest" },
  ],
  music: [
    { href: "/live-music", label: "All Live Music Venues", description: "Every night of the week" },
    { href: "/live-music/tonight", label: "Live Music Tonight", description: "Who's playing today" },
    { href: "/live-music/this-weekend", label: "Weekend Music", description: "Fri / Sat / Sun lineups" },
    { href: "/tonight", label: "Tonight in Acadiana", description: "The full one-page guide" },
    { href: "/events", label: "Events Calendar", description: "Festivals + ticketed shows" },
    { href: "/this-weekend", label: "This Weekend", description: "Fri-Sun roundup" },
  ],
  events: [
    { href: "/this-weekend", label: "This Weekend", description: "Friday-Sunday roundup" },
    { href: "/tonight", label: "Tonight in Acadiana", description: "What's happening today" },
    { href: "/live-music", label: "Live Music Venues", description: "Cajun, zydeco, and more" },
    { href: "/whats-new", label: "What's New in Acadiana", description: "Openings + local news" },
    { href: "/crawfish", label: "Crawfish Season", description: "Boils + festivals" },
  ],
  recipes: [
    { href: "/food", label: "Where to Eat", description: "Taste it around town" },
    { href: "/cajun-connection", label: "Cajun Pantry", description: "Louisiana-made seasonings + vendors" },
    { href: "/best/gumbo-lafayette", label: "Best Gumbo in Lafayette", description: "Where locals actually go" },
    { href: "/best/boudin-lafayette", label: "Best Boudin", description: "Scott LA and beyond" },
  ],
  finds: [
    { href: "/explore", label: "Explore All of Acadiana", description: "Filter by city + vibe" },
    { href: "/cajun-connection", label: "Cajun Connection", description: "Louisiana-made vendors + creators" },
    { href: "/whos-got-it", label: "Who's Got It?", description: "Community recs from local groups" },
    { href: "/whats-new", label: "What's New", description: "Recent openings + news" },
  ],
  outdoors: [
    { href: "/explore", label: "Explore Acadiana", description: "Parks + outdoor spots" },
    { href: "/this-weekend", label: "This Weekend", description: "Festivals + outdoor events" },
  ],
  shopping: [
    { href: "/cajun-connection", label: "Cajun Connection", description: "Louisiana-made shopping" },
    { href: "/explore", label: "Explore Acadiana", description: "All shops + finds" },
  ],
};

const PAGE_SIZE = 24;

export function CategoryPage({ type, title }: { type: CategoryType; title: string }) {
  const pathname = usePathname();
  const params = useSearchParams();
  const router = useRouter();

  const page = Number(params.get("page") ?? "1");
  const city = params.get("city") ?? "all";
  const rating = Number(params.get("rating") ?? "0");
  const sort = params.get("sort") ?? "rated";
  const tag = params.get("tag") ?? "all";
  const openNow = params.get("open") === "now";
  const selectedPrices = (params.get("price") ?? "").split(",").filter(Boolean) as Array<"$" | "$$" | "$$$">;

  const setParam = (key: string, value?: string) => {
    const next = new URLSearchParams(params.toString());
    if (!value || value === "all" || value === "0") next.delete(key); else next.set(key, value);
    if (key !== "page") next.set("page", "1");
    router.push(`${pathname}?${next.toString()}`);
  };

  const cityList = useMemo(() => Array.from(new Set(places.map((p) => p.city))).sort(), []);
  const tagList = useMemo(() => Array.from(new Set(places.flatMap((p) => p.smartTags ?? []))).sort().slice(0, 20), []);

  const placeBase = useMemo(() => places.filter((p) => p.category === type), [type]);

  const placeFiltered = useMemo(() => {
    let list = [...placeBase];
    list = list.filter((p) => (city === "all" ? true : p.city === city));
    list = list.filter((p) => (selectedPrices.length ? selectedPrices.includes(p.price) : true));
    list = list.filter((p) => (rating ? p.rating >= rating : true));
    list = list.filter((p) => (tag === "all" ? true : (p.smartTags ?? []).includes(tag)));
    if (openNow) list = list.filter((p) => isOpenNow(p.hours));
    if (sort === "reviews") list.sort((a, b) => (b.reviews?.length ?? 0) - (a.reviews?.length ?? 0));
    else if (sort === "az") list.sort((a, b) => a.name.localeCompare(b.name));
    else list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [placeBase, city, selectedPrices, rating, tag, sort, openNow]);

  const eventFiltered = useMemo(() => {
    let list = [...events].filter((e) => new Date(`${e.endDate || e.date}T23:59:59`).getTime() >= Date.now());
    if (city !== "all") list = list.filter((e) => e.city === city);
    if (sort === "az") list.sort((a, b) => a.title.localeCompare(b.title));
    else list.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    return list;
  }, [city, sort]);

  const recipeFiltered = useMemo(() => {
    const list = [...recipes];
    if (sort === "az") list.sort((a, b) => a.title.localeCompare(b.title));
    else list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [sort]);

  const activeList = type === "events" ? eventFiltered : type === "recipes" ? recipeFiltered : placeFiltered;
  const start = (Math.max(1, page) - 1) * PAGE_SIZE;
  const pagedEvents = eventFiltered.slice(start, start + PAGE_SIZE);
  const pagedRecipes = recipeFiltered.slice(start, start + PAGE_SIZE);
  const pagedPlaces = placeFiltered.slice(start, start + PAGE_SIZE);

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${title} in Acadiana, Louisiana`,
    url: `${SITE_URL}${pathname}`,
    itemListElement: (type === "events"
      ? eventFiltered.slice(0, 20).map((e, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Event",
            name: e.title,
            startDate: e.date,
            location: { "@type": "Place", name: e.venue, address: { "@type": "PostalAddress", addressLocality: e.city, addressRegion: "LA", addressCountry: "US" } },
            url: `${SITE_URL}/event/${e.slug}`,
          },
        }))
      : type === "recipes"
      ? recipeFiltered.slice(0, 20).map((r, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: { "@type": "Recipe", name: r.title, url: `${SITE_URL}/recipe/${r.slug}` },
        }))
      : placeFiltered.slice(0, 20).map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": p.category === "food" ? "Restaurant" : "LocalBusiness",
            name: p.name,
            address: { "@type": "PostalAddress", streetAddress: p.address, addressLocality: p.city, addressRegion: "LA", addressCountry: "US" },
            url: `${SITE_URL}/place/${p.slug}`,
          },
        }))),
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <JsonLd data={itemListSchema} />
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-balance font-serif text-4xl text-[var(--cajun-red)]">{title} in Acadiana</h1>
        {type === "events" ? <FreshnessBadge file="events.json" label="Refreshed" /> : null}
      </div>
      {CATEGORY_INTROS[type]?.intro ? (
        <p className="mt-3 max-w-3xl text-[var(--cast-iron)]/90">{CATEGORY_INTROS[type].intro}</p>
      ) : null}
      <p className="mt-3 text-sm text-[var(--warm-gray)]">Showing {activeList.length ? start + 1 : 0}-{Math.min(start + PAGE_SIZE, activeList.length)} of {activeList.length} {type}</p>
      {type === "food" ? (
        <div className="mt-4 inline-flex items-center gap-3 rounded-2xl border border-[var(--bayou-gold)]/40 bg-[var(--cream-bg)] px-4 py-3">
          <Image src="/mascot/gator-chef.svg" alt="Geaux the chef" width={64} height={64} className="h-14 w-14" />
          <p className="text-sm text-[var(--cast-iron)]">Geaux says: pull up hungry — these are the local favorites.</p>
        </div>
      ) : null}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <select value={sort} onChange={(e) => setParam("sort", e.target.value)} className="min-h-11 rounded-lg border bg-white px-3 text-sm" aria-label="Sort order">
          <option value="rated">Highest Rated</option><option value="reviews">Most Reviewed</option><option value="az">A-Z</option>
        </select>
        {(type === "food" || type === "music" || type === "finds") && (
          <button
            type="button"
            onClick={() => setParam("open", openNow ? undefined : "now")}
            aria-pressed={openNow}
            className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cajun-red)] ${
              openNow
                ? "border-emerald-600 bg-emerald-50 text-emerald-900"
                : "border-[var(--warm-gray)]/30 bg-white text-[var(--cast-iron)] hover:border-[var(--cajun-red)]"
            }`}
          >
            <span aria-hidden="true" className={openNow ? "h-2 w-2 rounded-full bg-emerald-600" : "h-2 w-2 rounded-full bg-[var(--warm-gray)]/50"} />
            Open now
          </button>
        )}
      </div>

      {(type === "food" || type === "music" || type === "finds") && (
        <div className="mt-4">
          <FilterBar
            cities={cityList}
            city={city}
            setCity={(v) => setParam("city", v)}
            prices={["$", "$$", "$$$"]}
            selectedPrices={selectedPrices}
            togglePrice={(p) => {
              const next = selectedPrices.includes(p) ? selectedPrices.filter((x) => x !== p) : [...selectedPrices, p];
              setParam("price", next.join(","));
            }}
            rating={rating}
            setRating={(v) => setParam("rating", String(v))}
            tags={tagList}
            selectedTag={tag}
            setSelectedTag={(v) => setParam("tag", v)}
            clear={() => router.push(pathname)}
          />
        </div>
      )}

      <section className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {type === "events" && pagedEvents.map((item) => <EventCard key={item.slug} event={item} />)}
        {type === "recipes" && pagedRecipes.map((item) => <RecipeCard key={item.slug} recipe={item} />)}
        {(type === "food" || type === "music" || type === "finds") && pagedPlaces.map((item) => <PlaceCard key={item.slug} place={item} />)}
      </section>

      <Pagination page={Math.max(1, page)} pageSize={PAGE_SIZE} total={activeList.length} pathname={pathname} params={new URLSearchParams(params.toString())} />

      {CATEGORY_INTROS[type]?.faq?.length ? (
        <FaqSection
          title={`About ${title.toLowerCase()} in Acadiana`}
          items={CATEGORY_INTROS[type].faq}
        />
      ) : null}

      <RelatedLinks title="More Acadiana guides" links={CROSS_LINKS[type] ?? []} />
    </main>
  );
}
