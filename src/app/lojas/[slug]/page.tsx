import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { StoreGallery } from "@/components/StoreGallery";
import { getStoreBySlug, stores } from "@/data/stores";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return stores.map((s) => ({ slug: s.slug }));
}

export default async function StorePage({ params }: PageProps) {
  const { slug } = await params;
  const store = getStoreBySlug(slug);

  if (!store) {
    notFound();
  }

  return (
    <AppShell contentClassName="app-content--store">
      <StoreGallery store={store} />
      <h2 className="script-heading store-name">{store.name}</h2>
      <p className="body-text store-presentation">{store.presentation}</p>
      <div className="store-topics">
        <p className="body-text store-topics-label">Tópicos da loja</p>
        <ul className="body-text store-topics-list">
          {store.topics.map((topic) => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>
      </div>
      <Link
        href={`/agendamento?loja=${store.slug}`}
        className="btn-agendamento"
      >
        Agendamento
      </Link>
    </AppShell>
  );
}