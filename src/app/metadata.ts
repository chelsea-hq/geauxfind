import { buildMetadata } from "@/lib/seo";

// Home page uses the root layout's default metadata, but we expose an
// explicit buildMetadata here so that updates track in one place.
export const metadata = buildMetadata({
  title: "GeauxFind — Discover the Best of Acadiana | Lafayette, Louisiana",
  description:
    "AI-curated local discovery for Acadiana — Lafayette's best restaurants, live music, festivals, crawfish spots, kids-eat-free deals, and hidden Cajun gems. Updated every few hours.",
  path: "/",
});
