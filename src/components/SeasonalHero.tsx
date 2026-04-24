import Link from "next/link";
import { getActiveSeason, getSecondarySeasons } from "@/lib/seasons";

const accentBg: Record<string, string> = {
  red: "bg-[linear-gradient(120deg,#bf1f34,#d46a2a,#e59d39)]",
  gold: "bg-[linear-gradient(120deg,#b8860b,#d4a017,#e59d39)]",
  moss: "bg-[linear-gradient(120deg,#2f4e3b,#466f52,#7a9a6f)]",
  bayou: "bg-[linear-gradient(120deg,#0e2a2a,#1f4a47,#3a6f65)]",
  "cast-iron": "bg-[linear-gradient(120deg,#1a1a1a,#2b2b2b,#3d3d3d)]",
};

export function SeasonalHero() {
  const season = getActiveSeason();
  const secondary = getSecondarySeasons();

  return (
    <section className="mx-auto mt-10 max-w-6xl px-4 reveal">
      <Link
        href={season.cta.href}
        className={`block rounded-[12px] p-6 text-white shadow-lg card-lift ${accentBg[season.accent] ?? accentBg.red}`}
      >
        <p className="text-xs tracking-[0.18em] text-white/80">{season.label.toUpperCase()}</p>
        <h2 className="mt-2 text-3xl md:text-4xl text-pretty">{season.headline}</h2>
        <p className="mt-2 max-w-2xl text-white/90">{season.subhead}</p>
        <p className="mt-4 inline-flex items-center gap-2 text-lg font-semibold">
          {season.cta.label} <span aria-hidden="true">→</span>
        </p>
      </Link>
      {secondary.length > 0 ? (
        <p className="mt-3 text-sm text-[var(--warm-gray)]">
          Also happening now:{" "}
          {secondary.map((s, i) => (
            <span key={s.id}>
              {i > 0 ? ", " : ""}
              <Link href={s.cta.href} className="underline decoration-[var(--sunset-gold)] underline-offset-2">
                {s.label}
              </Link>
            </span>
          ))}
        </p>
      ) : null}
    </section>
  );
}
