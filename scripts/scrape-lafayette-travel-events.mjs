#!/usr/bin/env node
import { fetchHtml, extractJsonLdEvents, writeJson, cleanText, normalizeUrl, isLikelyEventLink } from "./lib/source-utils.mjs";

/**
 * Lafayette Travel events scraper
 * Source: https://www.lafayettetravel.com/events/
 * Suggested cadence: daily.
 */

function extractCards(html, base) {
  const out = [];
  const seen = new Set();
  const re = /<a[^>]+href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  let m;
  while ((m = re.exec(html))) {
    const url = normalizeUrl(m[1], base);
    const text = cleanText(m[2]);
    if (!isLikelyEventLink(url, text)) continue;
    if (!/lafayettetravel\.com\/events\/[^/?#]+/i.test(url)) continue;
    if (seen.has(url)) continue;
    seen.add(url);
    out.push({ title: text, link: url, source: "lafayette_travel" });
    if (out.length >= 200) break;
  }
  return out;
}

async function main() {
  const candidates = [
    "https://www.lafayettetravel.com/events/",
    "https://www.lafayettetravel.com/events/annual-events-festivals/",
  ];

  let html = "";
  let base = "";
  for (const url of candidates) {
    try {
      html = await fetchHtml(url);
      base = url;
      break;
    } catch {}
  }

  if (!html) {
    await writeJson("data/lafayette-travel-events.json", {
      generatedAt: new Date().toISOString(),
      sourceUsed: null,
      count: 0,
      records: [],
      error: "All Lafayette Travel URLs unreachable",
    });
    console.log("Lafayette Travel: no source reachable; wrote empty result");
    return;
  }

  const ld = extractJsonLdEvents(html, base).map((e) => ({ ...e, source: "lafayette_travel" }));
  const cards = extractCards(html, base);

  const map = new Map();
  for (const r of [...ld, ...cards]) {
    const k = r.link || `${r.title}|${r.date || ""}`;
    if (!map.has(k)) map.set(k, r);
  }

  const records = Array.from(map.values());
  await writeJson("data/lafayette-travel-events.json", {
    generatedAt: new Date().toISOString(),
    sourceUsed: base,
    count: records.length,
    records,
  });
  console.log(`Wrote ${records.length} Lafayette Travel records`);
}

main().catch(async (e) => {
  console.error(e);
  await writeJson("data/lafayette-travel-events.json", {
    generatedAt: new Date().toISOString(),
    sourceUsed: null,
    count: 0,
    records: [],
    error: String(e?.message || e),
  });
  process.exit(0);
});
