import Image from "next/image";
import Link from "next/link";
import type { Store } from "@/lib/stores";
import { StoreTags } from "./StoreTags";

type StoreListCardProps = {
  store: Store;
};

export function StoreListCard({ store }: StoreListCardProps) {
  return (
    <Link href={`/lojas/${store.slug}`} className="store-list-card">
      <StoreTags tags={store.tags} />
      {store.images[0] ? (
        <div className="store-list-thumb">
          <Image
            src={store.images[0].src}
            alt={store.name}
            fill
            unoptimized
            className="stack-image"
            sizes="120px"
          />
        </div>
      ) : null}
      <span className="script-heading store-list-name">{store.name}</span>
      <span className="body-text store-list-blurb">
        {store.presentation.length > 88
          ? `${store.presentation.slice(0, 88)}…`
          : store.presentation}
      </span>
    </Link>
  );
}
