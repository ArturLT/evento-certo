import { AppShell } from "@/components/AppShell";
import { festasIntro } from "@/data/content";

export default function FestasPage() {
  return (
    <AppShell>
      <p className="body-text">{festasIntro}</p>
    </AppShell>
  );
}