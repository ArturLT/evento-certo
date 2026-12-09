import Link from "next/link";
import type { Store } from "@/lib/stores";
import { StoreGallery } from "../[slug]/_components/StoreGallery";
import { StoreCatalogView } from "./StoreCatalogView";
import { StoreTags } from "./StoreTags";

type StoreDetailProps = {
  store: Store;
};

export function StoreDetail({ store }: StoreDetailProps) {
  return (
    <div className="app-content--store">
      {store.images.length > 0 ? <StoreGallery store={store} /> : null}
      <h2 className="script-heading store-name">{store.name}</h2>
      <StoreTags tags={store.tags} className="store-tags--detail" />
      <p className="body-text store-contact">
        {store.address}
        <br />
        {store.phone}
      </p>
      <p className="body-text store-presentation">{store.presentation}</p>
      {store.topics.length > 0 ? (
        <div className="store-topics">
          <p className="body-text store-topics-label">Tópicos da loja</p>
          <ul className="body-text store-topics-list">
            {store.topics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
        </div>
      ) : null}
      <StoreCatalogView catalog={store.catalog} />
      <Link
        href={`/agendamento?loja=${store.slug}`}
        className="btn-agendamento"
      >
        Agendamento
      </Link>
    </div>
  );
}
