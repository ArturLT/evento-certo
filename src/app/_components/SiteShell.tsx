import { projectIntro } from "@/lib/content";
import { DrapedHeader } from "./DrapedHeader";
import { HomeHeroSlot } from "./HomeHeroSlot";
import { NavTabs } from "./NavTabs";

type SiteShellProps = {
  hero: React.ReactNode;
  children: React.ReactNode;
};

export function SiteShell({ hero, children }: SiteShellProps) {
  return (
    <div className="app-shell">
      <HomeHeroSlot>{hero}</HomeHeroSlot>
      <div className="app-top">
        <DrapedHeader title={projectIntro.title} />
        <NavTabs />
      </div>
      <div className="app-content">{children}</div>
    </div>
  );
}
