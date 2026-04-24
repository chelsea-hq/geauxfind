import { events, weekendHighlights } from "@/data/mock-data";
import { EventCard } from "@/components/cards/EventCard";
import { buildMetadata } from "@/lib/seo";
import FreshnessBadge from "@/components/FreshnessBadge";

export const metadata = buildMetadata({
  title: "This Weekend in Acadiana — Events, Eats & Plans | GeauxFind",
  description: "See your weekend roundup for Acadiana with local events, food specials, music, and weather highlights.",
  path: "/this-weekend",
});

export default function ThisWeekend() {
  const now = new Date();
  const day = now.getDay();
  const daysToFriday = (5 - day + 7) % 7;
  const friday = new Date(now);
  friday.setDate(now.getDate() + daysToFriday);
  friday.setHours(0, 0, 0, 0);
  const sunday = new Date(friday);
  sunday.setDate(friday.getDate() + 2);
  sunday.setHours(23, 59, 59, 999);

  const weekendEvents = events
    .filter((event) => {
      const date = new Date(`${event.date}T12:00:00`);
      return date >= friday && date <= sunday;
    })
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const grouped = weekendEvents.reduce<Record<string, typeof events>>((acc, event) => {
    const label = new Date(`${event.date}T12:00:00`).toLocaleDateString("en-US", {
      weekday: "long",
      month: "short",
      day: "numeric"
    });
    if (!acc[label]) acc[label] = [];
    acc[label].push(event);
    return acc;
  }, {});

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="font-serif text-4xl text-[var(--cajun-red)] text-pretty">This Weekend in Acadiana</h1>
        <FreshnessBadge file="events.json" label="Events updated" />
      </div>
      <p className="mt-3 max-w-3xl text-[var(--warm-gray)]">{weekendHighlights.intro}</p>
      {weekendEvents.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <strong>No events yet for this weekend.</strong> Our scrapers refresh every 6 hours — check back soon, or explore the{" "}
          <a className="underline" href="/events">full events calendar</a>.
        </div>
      ) : null}

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-[var(--warm-gray)]/20 bg-white p-4">
          <h2 className="font-semibold">Weather Outlook</h2>
          <p className="mt-2 text-sm text-[var(--warm-gray)]">{weekendHighlights.weather}</p>
          <p className="mt-2 text-xs text-[var(--warm-gray)]/80">Forecast snapshot for now — live weather integration planned next phase.</p>
        </div>
        <div className="rounded-2xl border border-[var(--warm-gray)]/20 bg-white p-4 md:col-span-2">
          <h2 className="font-semibold">Food Specials</h2>
          <ul className="mt-2 list-disc pl-5 text-sm text-[var(--warm-gray)]">
            {weekendHighlights.foodSpecials.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </div>

      <h2 className="mb-4 mt-8 font-serif text-2xl">Weekend Roundup by Day</h2>
      <div className="space-y-8">
        {Object.entries(grouped).map(([day, dayEvents]) => (
          <section key={day}>
            <h3 className="mb-3 inline-flex rounded-full bg-[var(--bayou-gold)]/20 px-4 py-1 font-semibold text-[var(--cast-iron)]">{day}</h3>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {dayEvents.map((e) => (
                <EventCard key={e.slug} event={e} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <h2 className="mb-2 mt-8 font-serif text-2xl">Music Listings</h2>
      <ul className="list-disc pl-5 text-sm text-[var(--warm-gray)]">
        {weekendHighlights.music.map((m) => (
          <li key={m}>{m}</li>
        ))}
      </ul>
    </main>
  );
}
