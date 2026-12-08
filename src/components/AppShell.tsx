import { DrapedHeader } from "@/components/DrapedHeader";
import { FabricHero } from "@/components/FabricHero";
import { NavTabs } from "@/components/NavTabs";

const APP_NAME = "Decoração";

type AppShellProps = {
  children: React.ReactNode;
  contentClassName?: string;
  variant?: "home" | "page";
};

export function AppShell({
  children,
  contentClassName = "",
  variant = "page",
}: AppShellProps) {
  return (
    <div className="app-shell">
      {variant === "home" && <FabricHero title={APP_NAME} />}
      <div className="app-top">
        <DrapedHeader title={APP_NAME} variant={variant} />
        <NavTabs />
      </div>
      <div className={`app-content ${contentClassName}`.trim()}>{children}</div>
    </div>
  );
}
