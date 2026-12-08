import { AppShell } from "@/components/AppShell";
import { CardStack } from "@/components/CardStack";
import { projectIntro } from "@/data/content";
import { getHomeStackImages } from "@/data/stores";

export default function HomePage() {
  const images = getHomeStackImages();

  return (
    <AppShell variant="home" contentClassName="app-content--home">
      <h2 className="script-heading section-heading">Destaques</h2>
      <section className="home-hero">
        <CardStack images={images} />
      </section>
      <section className="home-text">
        <p className="body-text">{projectIntro.presentation}</p>
      </section>
    </AppShell>
  );
}
