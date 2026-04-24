import type { Metadata } from "next";

export const SITE_URL = "https://geauxfind.vercel.app";
export const SITE_NAME = "GeauxFind";

// Bump this whenever the OG renderer changes visually. Appended as ?v=N
// so Facebook/Twitter/iMessage caches invalidate and re-fetch the image.
export const OG_CACHE_VERSION = 3;

export function absoluteUrl(path = "/") {
  return `${SITE_URL}${path === "/" ? "" : path}`;
}

type OgOptions =
  | { ogTitle?: string; ogSubtitle?: string; ogKicker?: string; ogImage?: never }
  | { ogImage: string; ogTitle?: never; ogSubtitle?: never; ogKicker?: never };

export function dynamicOgUrl(opts: {
  title?: string;
  subtitle?: string;
  kicker?: string;
}): string {
  const params = new URLSearchParams();
  if (opts.title) params.set("title", opts.title);
  if (opts.subtitle) params.set("subtitle", opts.subtitle);
  if (opts.kicker) params.set("kicker", opts.kicker);
  params.set("v", String(OG_CACHE_VERSION));
  return `${SITE_URL}/api/og?${params.toString()}`;
}

type BuildMetaOptions = {
  title: string;
  description: string;
  path: string;
  images?: string[]; // static override
} & Partial<OgOptions>;

export function buildMetadata(opts: BuildMetaOptions): Metadata {
  const { title, description, path } = opts;
  const canonical = absoluteUrl(path);

  // Image strategy: caller may pin a specific static image, otherwise we
  // generate a dynamic OG card with page-specific text + always include
  // the static /og-image.png as a second OG image so that any scraper
  // that fails to fetch the dynamic endpoint still gets a valid preview.
  const staticFallback = absoluteUrl("/og-image.png");
  let primary: string;
  if (opts.images && opts.images.length > 0) {
    primary = opts.images[0].startsWith("http") ? opts.images[0] : absoluteUrl(opts.images[0]);
  } else if ("ogImage" in opts && opts.ogImage) {
    primary = opts.ogImage;
  } else {
    primary = dynamicOgUrl({
      title: opts.ogTitle ?? title.replace(/\s*\|\s*GeauxFind.*$/i, "").slice(0, 110),
      subtitle: opts.ogSubtitle ?? description.slice(0, 180),
      kicker: opts.ogKicker ?? "LAFAYETTE · LOUISIANA",
    });
  }

  const images = [
    { url: primary, width: 1200, height: 630, alt: title, type: "image/png" as const },
    { url: staticFallback, width: 1200, height: 630, alt: "GeauxFind — Discover Acadiana", type: "image/png" as const },
  ];

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
      siteName: SITE_NAME,
      locale: "en_US",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: images.map((i) => i.url),
    },
  };
}
