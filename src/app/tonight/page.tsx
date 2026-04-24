import Link from "next/link";
import { events } from "@/data/mock-data";
import { buildMetadata, SITE_URL } from "@/lib/seo";
import FreshnessBadge from "@/components/FreshnessBadge";
import { JsonLd } from "@/components/JsonLd";
import { EventCard } from "@/components/cards/EventCard";
import liveMusic from "../../../data/live-music.json";
import kidsData from "../../../data/kids-eat-free.json";
import { filterOperational } from "@/lib/place-status";

const operationalVenues = filterOperational(liveMusic.venues);
const operationalKidsDeals = filterOperational(kidsData.deals);

export const metadata = buildMetadata({
  title: "Tonight in Lafayette — Live Music, Events & Kids Eat Free | GeauxFind",
  description:
    "What's happening in Lafayette and Acadiana tonight: live music venues, events by the hour, kids-eat-free deals, and crawfish spots. Updated every few hours.",
  path: "/tonight",
  ogTitle: "Tonight in Lafayette",
  ogSubtitle: "Live music, events, and kids-eat-free deals — refreshed every few hours.",
  ogKicker: "GEAUXFIND · TONIGHT",
});

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function startOfDayCT(d = new Date()): Date {
  // approximate CT by subtracting offset; acceptable for "is today" bucketing
  const copy = new Date(d);
  copy.setHours(0, 0, 0, 0);
  return copy;
}

export const revalidate = 1800;

export default function TonightPage() {
  const now = new Date();
  const today = startOfDayCT(now);
  const tomorrow = new Date(today.getTime() + 24 * 60 * 60 * 1000);
  const dayIndex = now.getDay();
  const dayName = DAY_NAMES[dayIndex];

  const todaysEvents = events
    .filter((e) => {
      const start = new Date(`${e.date}T00:00:00`);
      const end = new Date(`${e.endDate || e.date}T23:59:59`);
      return end.getTime() >= today.getTime() && start.getTime() < tomorrow.getTime();
    })
    .sort((a, b) => a.time.localeCompare(b.time));

  const tonightVenues = operationalVenues
    .map((v) => ({
      ...v,
      tonight: v.musicNights.find((n) => n.dayIndex === dayIndex),
    }))
    .filter((v) => v.tonight);

  const kidsTonight = operationalKidsDeals.filter((d) => d.dayIndex === dayIndex);

  const formattedDate = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(now);

  return (
    <main className="mx-auto max-w-6xl space-y-10 px-4 pb-16 pt-8">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `Tonight in Lafayette — ${formattedDate}`,
          url: `${SITE_URL}/tonight`,
          description: "Live music, events, and kids-eat-free deals in Acadiana tonight.",
        }}
      />
      <section className="rounded-[16px] bg-[linear-gradient(130deg,#0e2a2a,#1f4a47)] px-6 py-8 text-white">
        <p className="text-xs tracking-[0.25em] text-[var(--sunset-gold)]">TONIGHT</p>
        <h1 className="mt-2 text-4xl md:text-5xl text-pretty">{dayName} in Acadiana — <span className="text-[var(--sunset-gold)]">{formattedDate}</span></h1>
        <p className="mt-3 max-w-2xl text-white/85">
          Your one-page snapshot of what&apos;s happening tonight across Lafayette, Broussard, Youngsville, and the rest of Cajun Country. Live music, events, kids&apos;&nbsp;deals, all in one place.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <FreshnessBadge file="events.json" label="Events" className="!bg-white/10 !text-white !ring-white/25" />
          <FreshnessBadge file="live-music.json" label="Music" className="!bg-white/10 !text-white !ring-white/25" />
          <FreshnessBadge file="kids-eat-free.json" label="Kids deals" className="!bg-white/10 !text-white !ring-white/25" />
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-3xl text-[var(--cajun-red)] text-pretty">🎶 Live Music Tonight</h2>
          <Link href="/live-music" className="gf-link text-sm">All venues</Link>
        </div>
        {tonightVenues.length === 0 ? (
          <p className="rounded-xl border border-dashed border-[var(--warm-gray)]/30 bg-white/60 p-4 text-sm text-[var(--warm-gray)]">
            Nothing confirmed at our regulars for {dayName.toLowerCase()} night. Many venues add weekend shows last-minute — check{" "}
            <Link href="/live-music" className="underline">the venue list</Link> for social links.
          </p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {tonightVenues.map((v) => (
              <article key={v.slug} className="rounded-[12px] border border-[var(--spanish-moss)]/30 bg-white p-4">
                <h3 className="text-xl font-semibold text-[var(--cast-iron)]">{v.name}</h3>
                <p className="mt-1 text-sm text-[var(--warm-gray)]">{v.locations.join(", ")}</p>
                <p className="mt-3 font-medium">{v.tonight?.description}</p>
                <p className="text-sm text-[var(--warm-gray)]">
                  {v.tonight?.hours} • {v.tonight?.genre}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-3xl text-[var(--cajun-red)] text-pretty">🎟️ Events Happening Today</h2>
          <Link href="/events" className="gf-link text-sm">Full calendar</Link>
        </div>
        {todaysEvents.length === 0 ? (
          <p className="rounded-xl border border-dashed border-[var(--warm-gray)]/30 bg-white/60 p-4 text-sm text-[var(--warm-gray)]">
            No ticketed events on the calendar for today. Our scrapers refresh every 6 hours — or try{" "}
            <Link href="/this-weekend" className="underline">the weekend roundup</Link>.
          </p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {todaysEvents.map((e) => (
              <EventCard key={e.slug} event={e} />
            ))}
          </div>
        )}
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-3xl text-[var(--cajun-red)] text-pretty">🍽️ Kids Eat Free Tonight</h2>
          <Link href="/kids-eat-free" className="gf-link text-sm">Full weekly list</Link>
        </div>
        {kidsTonight.length === 0 ? (
          <p className="rounded-xl border border-dashed border-[var(--warm-gray)]/30 bg-white/60 p-4 text-sm text-[var(--warm-gray)]">
            No kids-eat-free deals on file for {dayName.toLowerCase()}. Browse the <Link href="/kids-eat-free" className="underline">weekly schedule</Link> by day.
          </p>
        ) : (
          <ul className="grid gap-3 md:grid-cols-2">
            {kidsTonight.map((deal) => (
              <li key={deal.slug} className="rounded-[12px] border border-[var(--spanish-moss)]/30 bg-white p-4">
                <p className="text-sm text-[var(--warm-gray)]">{deal.locations.join(", ")} • {deal.hours}</p>
                <h3 className="mt-1 text-lg font-semibold text-[var(--cast-iron)]">{deal.name}</h3>
                <p className="mt-1 text-sm text-[var(--cast-iron)]/85">{deal.offer}</p>
                {deal.notes ? <p className="mt-1 text-xs text-[var(--warm-gray)]">{deal.notes}</p> : null}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="rounded-[12px] border border-[var(--spanish-moss)]/30 bg-white p-5">
        <h2 className="text-2xl text-[var(--cajun-red)]">Want more?</h2>
        <p className="mt-1 text-sm text-[var(--cast-iron)]/85">
          Jump into the full weekend plan, latest openings, or ask our AI guide for a night-out itinerary.
        </p>
        <div className="mt-3 flex flex-wrap gap-3 text-sm">
          <Link href="/this-weekend" className="rounded-full bg-[var(--cajun-red)] px-4 py-2 font-semibold text-white">This weekend</Link>
          <Link href="/whats-new" className="rounded-full border border-[var(--spanish-moss)]/40 px-4 py-2 font-semibold text-[var(--cast-iron)]">What&apos;s new</Link>
          <Link href="/ask" className="rounded-full border border-[var(--spanish-moss)]/40 px-4 py-2 font-semibold text-[var(--cast-iron)]">Ask Geaux</Link>
        </div>
      </section>
    </main>
  );
}
