import { buildMetadata } from "@/lib/seo";
import CommunityClient from "./CommunityClient";

export const metadata = buildMetadata({
  title: "Share Your Acadiana Find — Community Tips & Photos | GeauxFind",
  description:
    "Submit a Lafayette food tip, a hidden gem, a photo from the weekend, or a recommendation the rest of Acadiana should know about.",
  path: "/community",
});

export default function CommunityPage() {
  return <CommunityClient />;
}
