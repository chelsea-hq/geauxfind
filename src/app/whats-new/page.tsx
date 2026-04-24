import { buildMetadata } from "@/lib/seo";
import FreshnessBadge from "@/components/FreshnessBadge";
import WhatsNewClient from "./WhatsNewClient";

export const metadata = buildMetadata({
  title: "What's New in Acadiana — Local Food, News & Openings | GeauxFind",
  description:
    "Fresh openings, food news, festivals, and community signals from Lafayette and Acadiana — aggregated from trusted local media and updated every few hours.",
  path: "/whats-new",
});

export default function WhatsNewPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-6">
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--bayou-green)]">Fresh from local sources</p>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="font-serif text-4xl text-[var(--cajun-red)] text-pretty">What&apos;s New in Acadiana</h1>
          <FreshnessBadge file="whats-new.json" label="Feed refreshed" />
        </div>
        <p className="mt-2 text-[var(--warm-gray)]">
          Openings, food news, events, and community signals from trusted local media and public Facebook sources.
        </p>
      </div>
      <WhatsNewClient />
    </main>
  );
}
