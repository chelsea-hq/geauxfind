import { notFound } from "next/navigation";
import { EventCard } from "@/components/cards/EventCard";
import { MapWrapper } from "@/components/MapWrapper";
import { events, places } from "@/data/mock-data";
import type { Metadata } from "next";
import { buildMetadata, SITE_URL } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { RelatedLinks } from "@/components/RelatedLinks";

export async function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const event = events.find((e) => e.slug === slug);
  if (!event) return buildMetadata({ title: "Event | GeauxFind", description: "Discover events in Acadiana.", path: `/event/${slug}` });
  return buildMetadata({
    title: `${event.title} — ${event.date} at ${event.venue} | GeauxFind`,
    description: event.description,
    path: `/event/${event.slug}`,
    // If the event has a scraped image, use it directly (keeps Eventbrite
    // artwork). Otherwise generate a dynamic card with the event title.
    ...(event.image
      ? { ogImage: event.image }
      : {
          ogTitle: event.title,
          ogSubtitle: `${event.date}${event.venue ? ` · ${event.venue}` : ""}${event.city ? ` · ${event.city}, LA` : ""}`,
          ogKicker: "GEAUXFIND · EVENT",
        }),
  });
}

function toIsoStart(date: string, time?: string): string {
  if (!date) return new Date().toISOString();
  if (!time || /tba/i.test(time)) return `${date}T12:00:00-05:00`;
  // Best-effort parse "7:30 PM", "19:30", etc.
  const m = time.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/i);
  if (!m) return `${date}T12:00:00-05:00`;
  let hour = Number(m[1]);
  const minute = m[2] ? Number(m[2]) : 0;
  const ampm = (m[3] || "").toLowerCase();
  if (ampm === "pm" && hour < 12) hour += 12;
  if (ampm === "am" && hour === 12) hour = 0;
  const hh = String(hour).padStart(2, "0");
  const mm = String(minute).padStart(2, "0");
  return `${date}T${hh}:${mm}:00-05:00`;
}

export default async function EventDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = events.find((e) => e.slug === slug);
  if (!event) return notFound();

  const startDate = toIsoStart(event.date, event.time);
  const endDate = event.endDate ? toIsoStart(event.endDate, event.time) : startDate;

  const eventSchema = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    startDate,
    endDate,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: event.venue || event.city,
      address: {
        "@type": "PostalAddress",
        streetAddress: event.address || undefined,
        addressLocality: event.city || "Lafayette",
        addressRegion: "LA",
        addressCountry: "US",
      },
    },
    description: event.description,
    image: event.image || `${SITE_URL}/og-image.png`,
    url: `${SITE_URL}/event/${event.slug}`,
    offers: {
      "@type": "Offers",
      url: event.link || `${SITE_URL}/event/${event.slug}`,
      price: event.free ? "0" : event.price || "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      validFrom: startDate,
    },
    organizer: {
      "@type": "Organization",
      name: event.venue || "GeauxFind",
      url: event.link || SITE_URL,
    },
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <JsonLd data={eventSchema} />
      <div className="h-80 overflow-hidden rounded-3xl">
        <img
          src={event.image || "/placeholder.svg"}
          alt={`${event.title} — ${event.venue || event.city}, Acadiana`}
          width={1200}
          height={640}
          className="h-full w-full object-cover"
        />
      </div>
      <h1 className="mt-6 font-serif text-4xl text-[var(--cajun-red)] text-pretty">{event.title}</h1>
      <p className="text-lg font-semibold">
        <time dateTime={event.date}>{event.date}</time> · {event.time}
      </p>
      <p className="mt-3 text-[var(--warm-gray)]">{event.description}</p>
      <p className="mt-2">
        📍 {event.venue}, {event.city} · 🎟️ {event.price || (event.free ? "Free" : "See listing")}
      </p>
      {event.link ? <a href={event.link} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block rounded-full bg-[var(--cajun-red)] px-5 py-2 text-white">
        Event Details
      </a> : null}
      <div className="mt-6">
        <MapWrapper places={[{ slug: event.slug, name: event.venue, category: "events", city: event.city, rating: 0, price: "$", address: event.address || "", phone: "", website: "", hours: [], description: "", image: "", gallery: [], tags: [], reviews: [] }]} />
      </div>
      <h2 className="mb-4 mt-10 font-serif text-2xl">Related Events</h2>
      <div className="grid gap-4 md:grid-cols-2">{events.filter((e) => e.slug !== slug).slice(0, 4).map((e) => <EventCard key={e.slug} event={e} />)}</div>

      <RelatedLinks
        links={[
          ...events.filter((e) => e.slug !== slug && e.city === event.city).slice(0, 3).map((e) => ({ href: `/event/${e.slug}`, label: e.title, description: `${e.city} • ${e.date}` })),
          ...places.filter((p) => p.city === event.city).slice(0, 3).map((p) => ({ href: `/place/${p.slug}`, label: p.name, description: `${p.category} in ${p.city}` })),
        ]}
      />
    </main>
  );
}
