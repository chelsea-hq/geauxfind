// Acadiana runs on seasons, not months. This file encodes the big recurring
// cultural beats so the site's hero + feeds can swap themselves throughout the year.

export type Season = {
  id: string;
  label: string;
  headline: string;
  subhead: string;
  cta: { label: string; href: string };
  accent: "red" | "gold" | "moss" | "bayou" | "cast-iron";
  priority: number;
  // Either a date range (MM-DD) or a predicate; only one is needed.
  range?: { from: string; to: string };
};

// Lafayette-area seasonal windows. Dates are approximate but tuned for 2026.
export const SEASONS: Season[] = [
  {
    id: "mardi-gras",
    label: "Mardi Gras Season",
    headline: "Laissez les bons temps rouler — Mardi Gras is rolling through Acadiana",
    subhead: "Parade routes, king cakes, masked balls, and the courir traditions nobody outside Louisiana knows about.",
    cta: { label: "See Mardi Gras events", href: "/events?q=mardi+gras" },
    accent: "gold",
    priority: 95,
    range: { from: "01-06", to: "02-17" }, // Epiphany to Fat Tuesday (~)
  },
  {
    id: "cinema-on-the-bayou",
    label: "Cinema on the Bayou",
    headline: "Cinema on the Bayou — Acadiana's film festival is in session",
    subhead: "Indie shorts, regional docs, and late-night screenings across downtown Lafayette.",
    cta: { label: "Festival lineup", href: "/events?q=cinema+on+the+bayou" },
    accent: "cast-iron",
    priority: 70,
    range: { from: "01-22", to: "01-31" },
  },
  {
    id: "crawfish-season",
    label: "Crawfish Season",
    headline: "It's Crawfish Season — live prices, best boils, spicy intel",
    subhead: "Track live prices across Acadiana, find tonight's boil, and follow the spice trail.",
    cta: { label: "Live crawfish prices", href: "/crawfish" },
    accent: "red",
    priority: 100,
    range: { from: "02-01", to: "06-20" },
  },
  {
    id: "festival-international",
    label: "Festival International",
    headline: "Festival International — five days of global music in downtown Lafayette",
    subhead: "Free outdoor stages, artists from 50+ countries, and the best people-watching of the year.",
    cta: { label: "Festival schedule", href: "/events?q=festival+international" },
    accent: "gold",
    priority: 98,
    range: { from: "04-22", to: "04-27" },
  },
  {
    id: "eat-lafayette",
    label: "Eat Lafayette",
    headline: "Eat Lafayette — summer tour of locally-owned restaurants",
    subhead: "Specials, prizes, and community love for the independent kitchens that make Lafayette, Lafayette.",
    cta: { label: "Local restaurants", href: "/food" },
    accent: "moss",
    priority: 80,
    range: { from: "06-20", to: "09-15" },
  },
  {
    id: "festivals-acadiens",
    label: "Festivals Acadiens et Créoles",
    headline: "Festivals Acadiens et Créoles — three days of Cajun + Creole culture",
    subhead: "Girard Park weekends of music, food, crafts, and the cultural heartbeat of Acadiana.",
    cta: { label: "Festival events", href: "/events?q=festivals+acadiens" },
    accent: "bayou",
    priority: 95,
    range: { from: "10-09", to: "10-12" },
  },
  {
    id: "fall-festival-season",
    label: "Fall Festival Season",
    headline: "Fall in Acadiana — harvest festivals, gumbo cook-offs, and Cajun country markets",
    subhead: "From Rayne to Opelousas, it's cook-off season across the prairies and bayous.",
    cta: { label: "Fall events", href: "/events" },
    accent: "gold",
    priority: 60,
    range: { from: "09-15", to: "11-30" },
  },
  {
    id: "holiday-downtown",
    label: "Holiday Lafayette",
    headline: "Noel Acadien — Christmas lights, Réveillon dinners, and downtown markets",
    subhead: "The Acadiana take on the holidays — bonfires on the levee, Santa at the festival, and king cake kickoff.",
    cta: { label: "Holiday events", href: "/events?q=christmas" },
    accent: "red",
    priority: 70,
    range: { from: "11-25", to: "12-31" },
  },
];

export const DEFAULT_SEASON: Season = {
  id: "default",
  label: "Acadiana",
  headline: "Discover the Heart of Acadiana",
  subhead: "Your AI-powered guide to restaurants, events, hidden gems, and everything Cajun Country has to offer.",
  cta: { label: "Start exploring", href: "/explore" },
  accent: "red",
  priority: 0,
};

function inRange(date: Date, range: Season["range"]): boolean {
  if (!range) return false;
  const [fm, fd] = range.from.split("-").map(Number);
  const [tm, td] = range.to.split("-").map(Number);
  const m = date.getMonth() + 1;
  const d = date.getDate();
  const today = m * 100 + d;
  const from = fm * 100 + fd;
  const to = tm * 100 + td;
  if (from <= to) return today >= from && today <= to;
  // wraps year-end
  return today >= from || today <= to;
}

export function getActiveSeason(now: Date = new Date()): Season {
  const active = SEASONS.filter((s) => inRange(now, s.range)).sort((a, b) => b.priority - a.priority);
  return active[0] ?? DEFAULT_SEASON;
}

export function getSecondarySeasons(now: Date = new Date()): Season[] {
  const [, ...rest] = SEASONS.filter((s) => inRange(now, s.range)).sort((a, b) => b.priority - a.priority);
  return rest;
}
