import { buildMetadata } from "@/lib/seo";
import AskClient from "./AskClient";

export const metadata = buildMetadata({
  title: "Ask Geaux — AI Local Guide for Lafayette & Acadiana | GeauxFind",
  description:
    "Ask our Cajun-trained AI anything about Lafayette and Acadiana — where to eat tonight, what's happening this weekend, best boudin, live music, or a custom plan for visiting family.",
  path: "/ask",
});

export default function AskPage() {
  return <AskClient />;
}
