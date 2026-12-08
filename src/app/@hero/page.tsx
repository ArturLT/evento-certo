import { projectIntro } from "@/lib/content";
import { FabricHero } from "../_components/home/FabricHero";

export default function HomeHero() {
  return <FabricHero title={projectIntro.title} />;
}
