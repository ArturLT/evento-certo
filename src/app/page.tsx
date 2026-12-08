import { projectIntro } from "@/lib/content";
import { getHomeStackImages } from "@/lib/stores";
import { CardStack } from "./_components/home/CardStack";

export default function HomePage() {
  const images = getHomeStackImages();

  return (
    <div className="app-content--home">
      <h2 className="script-heading section-heading">Destaques</h2>
      <section className="home-hero">
        <CardStack images={images} />
      </section>
      <section className="home-text">
        <p className="body-text">{projectIntro.presentation}</p>
      </section>
    </div>
  );
}
