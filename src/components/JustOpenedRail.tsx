import Link from "next/link";
import { promises as fs } from "node:fs";
import path from "node:path";

type WhatsNewItem = {
  id: string;
  title: string;
  source: string;
  sourceBadge?: string;
  url: string;
  date: string;
  category: string;
  tags?: string[];
  imageUrl?: string;
  summary?: string;
};

const OPEN_NOW_CATEGORIES = new Set(["New Restaurant", "Business Opening"]);
const COMING_SOON_CATEGORIES = new Set(["Coming Soon"]);

async function loadWhatsNew(): Promise<WhatsNewItem[]> {
  try {
    const raw = await fs.readFile(path.join(process.cwd(), "data", "whats-new.json"), "utf8");
    const data = JSON.parse(raw);
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function formatDate(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(d);
}

export async function JustOpenedRail() {
  const all = await loadWhatsNew();
  const justOpened = all.filter((i) => OPEN_NOW_CATEGORIES.has(i.category)).slice(0, 4);
  const comingSoon = all.filter((i) => COMING_SOON_CATEGORIES.has(i.category)).slice(0, 4);

  if (justOpened.length === 0 && comingSoon.length === 0) return null;

  return (
    <section className="mx-auto mt-16 max-w-6xl px-4 reveal">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs tracking-[0.2em] text-[var(--moss)]">🚪 NOW OPEN • COMING SOON</p>
          <h2 className="mt-1 text-3xl text-[var(--cajun-red)]">Just Opened in Acadiana</h2>
        </div>
        <Link href="/whats-new" className="gf-link text-sm">See all openings</Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {justOpened.length > 0 ? (
          <div className="rounded-[12px] border border-[var(--spanish-moss)]/30 bg-white p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-[var(--cast-iron)]">
                <span aria-hidden="true">🎉</span> Now Open
              </h3>
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-200">
                {justOpened.length} recent
              </span>
            </div>
            <ul className="mt-3 space-y-3">
              {justOpened.map((item) => (
                <li key={`open-${item.id}`}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-[10px] border border-transparent p-2 transition hover:border-[var(--sunset-gold)]/40 hover:bg-[var(--cream-bg)]"
                  >
                    <p className="text-sm font-semibold text-[var(--cast-iron)]">{item.title}</p>
                    <p className="mt-1 text-xs text-[var(--warm-gray)]">
                      {item.source} · {formatDate(item.date)}
                    </p>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {comingSoon.length > 0 ? (
          <div className="rounded-[12px] border border-[var(--spanish-moss)]/30 bg-white p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-[var(--cast-iron)]">
                <span aria-hidden="true">🔜</span> Coming Soon
              </h3>
              <span className="rounded-full bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-900 ring-1 ring-amber-200">
                {comingSoon.length} on deck
              </span>
            </div>
            <ul className="mt-3 space-y-3">
              {comingSoon.map((item) => (
                <li key={`soon-${item.id}`}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-[10px] border border-transparent p-2 transition hover:border-[var(--sunset-gold)]/40 hover:bg-[var(--cream-bg)]"
                  >
                    <p className="text-sm font-semibold text-[var(--cast-iron)]">{item.title}</p>
                    <p className="mt-1 text-xs text-[var(--warm-gray)]">
                      {item.source} · {formatDate(item.date)}
                    </p>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
