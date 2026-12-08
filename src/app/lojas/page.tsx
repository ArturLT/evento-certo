import Link from "next/link";
import Image from "next/image";
import { AppShell } from "@/components/AppShell";
import { stores } from "@/data/stores";

export default function LojasPage() {
  return (
    <AppShell>
      <p className="body-text lojas-intro">
        Três lojas parceiras fictícias para você explorar o layout do app. Toque
        em uma para ver a página detalhada.
      </p>
      <ul className="store-list">
        {stores.map((store) => (
          <li key={store.id}>
            <Link href={`/lojas/${store.slug}`} className="store-list-card">
              <StoreListThumb src={store.images[0].src} name={store.name} />
              <span className="script-heading store-list-name">{store.name}</span>
              <span className="body-text store-list-blurb">
                {store.presentation.slice(0, 88)}…
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </AppShell>
  );
}

function StoreListThumb({ src, name }: { src: string; name: string }) {
  return (
    <div className="store-list-thumb">
      <Image
        src={src}
        alt={name}
        fill
        unoptimized
        className="stack-image"
        sizes="120px"
      />
    </div>
  );
}