import { buildMetadata } from "@/lib/seo";
import WhosGotItClient from "./WhosGotItClient";

export const metadata = buildMetadata({
  title: "Who's Got It? — Acadiana Community Recommendations | GeauxFind",
  description:
    "Tapped into the Lafayette hive mind: where locals are actually getting boudin, cracklins, crawfish, king cake, and whatever else Acadiana is talking about this week.",
  path: "/whos-got-it",
});

export default function WhosGotItPage() {
  return <WhosGotItClient />;
}
