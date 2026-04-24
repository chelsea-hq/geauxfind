import { buildMetadata } from "@/lib/seo";
import PlanClient from "./PlanClient";

export const metadata = buildMetadata({
  title: "Plan Your Day in Lafayette — AI Weekend & Trip Builder | GeauxFind",
  description:
    "Tell us your vibe, crew, and budget — we'll build you a personalized day or weekend plan across Acadiana with restaurants, live music, activities, and tips from locals.",
  path: "/plan",
});

export default function PlanPage() {
  return <PlanClient />;
}
