import Link from "next/link";
import { getAllStores } from "@/lib/store-repository";
import { StoreListCard } from "./_components/StoreListCard";

export default function LojasPage() {
  const stores = getAllStores();

  return (
    <>
      <p className="body-text lojas-intro">
        Lojas parceiras para explorar o layout do app. Toque em uma para ver a
        página detalhada, ou cadastre uma nova loja pelo formulário do
        desenvolvedor.
      </p>
      <p className="lojas-dev-link-wrap">
        <Link href="/lojas/nova" className="lojas-dev-link">
          Cadastrar loja
        </Link>
      </p>
      <ul className="store-list">
        {stores.map((store) => (
          <li key={store.id}>
            <StoreListCard store={store} />
          </li>
        ))}
      </ul>
    </>
  );
}
