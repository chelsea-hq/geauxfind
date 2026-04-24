import { JustOpenedRail } from "@/components/JustOpenedRail";
import HomeClient from "./HomeClient";

export { metadata } from "./metadata";

export default async function Home() {
  const rail = await JustOpenedRail();
  return <HomeClient openingsSlot={rail} />;
}
