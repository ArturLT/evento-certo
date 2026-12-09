import Link from "next/link";
import { notFound } from "next/navigation";
import { getStoreBySlug, stores } from "@/lib/stores";
import { StoreTags } from "../_components/StoreTags";
import { StoreGallery } from "./_components/StoreGallery";

export function generateStaticParams() {
  return stores.map((store) => ({ slug: store.slug }));
}

export default async function StorePage({
  params,
}: PageProps<"/lojas/[slug]">) {
  const { slug } = await params;
  const store = getStoreBySlug(slug);

  if (!store) {
    notFound();
  }

  return (
    <div className="app-content--store">
      <StoreGallery store={store} />
      <h2 className="script-heading store-name">{store.name}</h2>
      <StoreTags tags={store.tags} className="store-tags--detail" />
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
    </div>
  );
}
