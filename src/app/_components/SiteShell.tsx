import { projectIntro } from "@/lib/content";
import { DrapedHeader } from "./DrapedHeader";
import { NavTabs } from "./NavTabs";

type SiteShellProps = {
  hero: React.ReactNode;
  children: React.ReactNode;
};

export function SiteShell({ hero, children }: SiteShellProps) {
  return (
    <div className="app-shell">
      {hero}
      <div className="app-top">
        <DrapedHeader title={projectIntro.title} />
        <NavTabs />
      </div>
      <div className="app-content">{children}</div>
    </div>
  );
}
