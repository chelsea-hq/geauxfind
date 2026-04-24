#!/usr/bin/env node
import { fetchHtml, extractJsonLdEvents, writeJson, cleanText, normalizeUrl, isLikelyEventLink } from "./lib/source-utils.mjs";

/**
 * DO337 events scrape
 * Source: https://do337.com/events
 * Suggested cadence: 2-4x/day.
 */

function extractAnchorEvents(html, base) {
  const out = [];
  const seen = new Set();
  const re = /<a[^>]+href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  let m;
  while ((m = re.exec(html))) {
    const url = normalizeUrl(m[1], base);
    const text = cleanText(m[2]);
    if (!isLikelyEventLink(url, text)) continue;
    // Only keep links on do337's own event detail paths
    if (!/do337\.com\/events\/[^/?#]+/i.test(url)) continue;
    if (seen.has(url)) continue;
    seen.add(url);
    out.push({ title: text, link: url, source: "do337" });
    if (out.length >= 250) break;
  }
  return out;
}

async function main() {
  const candidates = [
    "https://do337.com/events",
    "https://www.do337.com/events",
    "https://do337.com/calendar",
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
    await writeJson("data/do337-events.json", {
      generatedAt: new Date().toISOString(),
      sourceUsed: null,
      count: 0,
      records: [],
      error: "Unable to fetch do337 or fallback source",
    });
    console.log("DO337: no source reachable; wrote empty result");
    return;
  }

  const ld = extractJsonLdEvents(html, base).map((e) => ({ ...e, source: "do337" }));
  const anchors = extractAnchorEvents(html, base);

  const byUrl = new Map();
  for (const r of [...ld, ...anchors]) {
    const k = r.link || `${r.title}|${r.date || ""}`;
    if (!byUrl.has(k)) byUrl.set(k, r);
  }

  const records = Array.from(byUrl.values());
  await writeJson("data/do337-events.json", {
    generatedAt: new Date().toISOString(),
    sourceUsed: base,
    count: records.length,
    records,
  });
  console.log(`Wrote ${records.length} DO337 records`);
}

main().catch(async (e) => {
  console.error(e);
  await writeJson("data/do337-events.json", {
    generatedAt: new Date().toISOString(),
    sourceUsed: null,
    count: 0,
    records: [],
    error: String(e?.message || e),
  });
  process.exit(0);
});
