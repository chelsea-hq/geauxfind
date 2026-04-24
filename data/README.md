# data/

Source of truth for every piece of content GeauxFind renders. Most of these are written by `scripts/scrape-*` and read at runtime.

## Load-bearing (render on the site)

| File | Used by | Refresh cadence | Command |
| --- | --- | --- | --- |
| `events.json` | /events, /this-weekend, /tonight, home | every 6h | `npm run scrape:events` |
| `whats-new.json` | /whats-new, home, /api/whats-new | every 6h | `npm run scrape:whats-new` |
| `crawfish-prices.json` | /crawfish/prices | every 6h | `npm run scrape:crawfish-prices` |
| `crawfish-season.json` | /crawfish | manual | hand-curated |
| `live-music.json` | /live-music, /live-music/tonight, /live-music/this-weekend, /tonight | manual | hand-curated |
| `kids-eat-free.json` | /kids-eat-free, /kids-eat-free/[day], /tonight | manual | hand-curated |
| `weekend-brunch.json` | /weekend-brunch, /weekend-brunch/[day] | manual | hand-curated |
| `whos-got-it.json` | /whos-got-it | manual | hand-curated |
| `community-recs.json` | /whos-got-it | FB dump pipeline | see memory/project_fb_pipeline.md |
| `cajun-connection.json` | /cajun-connection/* | manual | merged from dumps |
| `search-trends.json` | /api/trending, home | auto (write-on-search) | `/api/track-search` |
| `last-updated.json` | every FreshnessBadge | stamped after scrape | `npm run stamp:updated` |

## Merge inputs (feed `npm run merge:sources`)

Not rendered directly, but merged into the seed places dataset:

- `yelp.json` — requires `YELP_API_KEY`
- `foursquare.json` — requires `FOURSQUARE_API_KEY`
- `google-places-enrichment.json` — requires `GOOGLE_PLACES_API_KEY`

## Submission sinks (write-only)

Populated by the community forms; read by `/admin/submissions`:

- `alert-subscriptions.json`
- `business-claims.json`
- `business-profiles.json`
- `cajun-connection-submissions.json`
- `community-submissions.json`
- `newsletter-subscribers.json`
- `photo-submissions.json`
- `recipe-submissions.json`

## Reports / diagnostics

- `qa-report.json` — written by `npm run qa`
- `merge-report.json` — written by `npm run merge:sources`
- `events-scrape-report.json` — written by `npm run scrape:events`
- `event-image-parse-report.json` — written by `npm run parse:event-images`

## Dormant (scraper writes, nothing reads)

Running these costs nothing but also ships nothing to users. Decide per-file: either wire the output into `merge-sources.mjs` or drop the script from `package.json`.

- `reddit.json` (`scrape:reddit`)
- `food-signals.json` (`scrape:food-signals`)
- `local-blogs.json` (`scrape:local-blogs`)
- `google-trends.json` (`scrape:google-trends`)
- `tripadvisor.json` (`scrape:tripadvisor`) — requires key, currently gated
- `instagram-feasibility.json` (`scrape:instagram-feasibility`)
- `predicthq-events.json` (`scrape:predicthq`) — requires key
- `ticketmaster-events.json` (`scrape:ticketmaster`) — requires key
- `facebook-events-graph.json` (`scrape:facebook-events-graph`) — requires token
- `facebook-feed.json` (`scrape:facebook`) — requires Apify key
- `do337-events.json` (`scrape:do337`) — runs, writes, but the merger doesn't pull its records into `events.json` yet
- `lafayette-travel-events.json` (`scrape:lafayette-travel-events`) — ditto
- `developing-lafayette-events.json` (`scrape:developinglafayette-events`) — ditto
- `008-magazine-data.json` — reference data from a one-time scrape
- `cajun-connection-expansion.json` — merged into `cajun-connection.json`, kept as reference
