import { states, fighters } from "@/lib/data";
import HomeExperience from "@/components/HomeExperience";

export default function HomePage() {
  return <HomeExperience states={states} fighters={fighters} />;
}