import type { MetadataRoute } from "next";
import { events, places, recipes } from "@/data/mock-data";
import { getFileUpdatedAt, getGeneratedAt } from "@/lib/freshness";
import { SITE_URL } from "@/lib/seo";

const base = SITE_URL;

const DAYS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];

const CITY_HUBS = [
  "lafayette",
  "broussard",
  "youngsville",
  "scott",
  "carencro",
  "breaux-bridge",
  "opelousas",
  "new-iberia",
  "abbeville",
];

const DISH_HUBS = ["boudin", "gumbo", "po-boy", "crawfish-etouffee", "beignet", "king-cake", "cracklins"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const generated = getGeneratedAt() ?? now;
  const eventsUpdated = getFileUpdatedAt("events.json") ?? generated;
  const whatsNewUpdated = getFileUpdatedAt("whats-new.json") ?? generated;
  const crawfishUpdated = getFileUpdatedAt("crawfish-prices.json") ?? generated;
  const liveMusicUpdated = getFileUpdatedAt("live-music.json") ?? generated;
  const kidsUpdated = getFileUpdatedAt("kids-eat-free.json") ?? generated;
  const brunchUpdated = getFileUpdatedAt("weekend-brunch.json") ?? generated;
  const cajunUpdated = getFileUpdatedAt("cajun-connection.json") ?? generated;

  const todayMs = Date.now();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: generated, changeFrequency: "daily", priority: 1 },
    { url: `${base}/explore`, lastModified: generated, changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/plan`, lastModified: generated, changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/ask`, lastModified: generated, changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/crawfish`, lastModified: crawfishUpdated, changeFrequency: "daily", priority: 0.95 },
    { url: `${base}/crawfish/prices`, lastModified: crawfishUpdated, changeFrequency: "hourly", priority: 0.95 },
    { url: `${base}/community`, lastModified: generated, changeFrequency: "daily", priority: 0.8 },
    { url: `${base}/whos-got-it`, lastModified: generated, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/trending`, lastModified: generated, changeFrequency: "daily", priority: 0.75 },
    { url: `${base}/whats-new`, lastModified: whatsNewUpdated, changeFrequency: "hourly", priority: 0.9 },
    { url: `${base}/this-weekend`, lastModified: eventsUpdated, changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/tonight`, lastModified: eventsUpdated, changeFrequency: "hourly", priority: 0.95 },
    { url: `${base}/events`, lastModified: eventsUpdated, changeFrequency: "hourly", priority: 0.9 },
    { url: `${base}/food`, lastModified: generated, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/music`, lastModified: liveMusicUpdated, changeFrequency: "weekly", priority: 0.75 },
    { url: `${base}/live-music`, lastModified: liveMusicUpdated, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/kids-eat-free`, lastModified: kidsUpdated, changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/weekend-brunch`, lastModified: brunchUpdated, changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/cajun-connection`, lastModified: cajunUpdated, changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/cajun-connection/businesses`, lastModified: cajunUpdated, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/cajun-connection/fluencers`, lastModified: cajunUpdated, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/cajun-connection/submit`, lastModified: cajunUpdated, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/recipes`, lastModified: generated, changeFrequency: "weekly", priority: 0.75 },
    { url: `${base}/recipes/submit`, lastModified: generated, changeFrequency: "monthly", priority: 0.4 },
    { url: `${base}/finds`, lastModified: generated, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/vibe`, lastModified: generated, changeFrequency: "weekly", priority: 0.5 },
    { url: `${base}/about`, lastModified: generated, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/search`, lastModified: generated, changeFrequency: "daily", priority: 0.5 },
    { url: `${base}/claim`, lastModified: generated, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/alerts`, lastModified: generated, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/coming-soon`, lastModified: generated, changeFrequency: "monthly", priority: 0.4 },
    { url: `${base}/city`, lastModified: generated, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/best`, lastModified: generated, changeFrequency: "weekly", priority: 0.7 },
  ];

  const dayOfWeekRoutes: MetadataRoute.Sitemap = [
    ...DAYS.map((day) => ({
      url: `${base}/kids-eat-free/${day}`,
      lastModified: kidsUpdated,
      changeFrequency: "weekly" as const,
      priority: 0.75,
    })),
    ...["saturday", "sunday"].map((day) => ({
      url: `${base}/weekend-brunch/${day}`,
      lastModified: brunchUpdated,
      changeFrequency: "weekly" as const,
      priority: 0.75,
    })),
    {
      url: `${base}/live-music/tonight`,
      lastModified: liveMusicUpdated,
      changeFrequency: "daily" as const,
      priority: 0.9,
    },
    {
      url: `${base}/live-music/this-weekend`,
      lastModified: liveMusicUpdated,
      changeFrequency: "daily" as const,
      priority: 0.85,
    },
  ];

  const cityRoutes: MetadataRoute.Sitemap = CITY_HUBS.map((city) => ({
    url: `${base}/city/${city}`,
    lastModified: generated,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const dishRoutes: MetadataRoute.Sitemap = DISH_HUBS.map((dish) => ({
    url: `${base}/best/${dish}-lafayette`,
    lastModified: generated,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const placeRoutes: MetadataRoute.Sitemap = places.map((place) => ({
    url: `${base}/place/${place.slug}`,
    lastModified: generated,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  // Filter past events, cap future ones
  const eventRoutes: MetadataRoute.Sitemap = events
    .filter((e) => {
      const t = new Date(`${e.endDate || e.date}T23:59:59`).getTime();
      return Number.isFinite(t) && t >= todayMs;
    })
    .map((event) => ({
      url: `${base}/event/${event.slug}`,
      lastModified: eventsUpdated,
      changeFrequency: "daily" as const,
      priority: 0.7,
    }));

  const recipeRoutes: MetadataRoute.Sitemap = recipes.map((recipe) => ({
    url: `${base}/recipe/${recipe.slug}`,
    lastModified: generated,
    changeFrequency: "monthly",
    priority: 0.65,
  }));

  return [
    ...staticRoutes,
    ...dayOfWeekRoutes,
    ...cityRoutes,
    ...dishRoutes,
    ...placeRoutes,
    ...eventRoutes,
    ...recipeRoutes,
  ];
}
