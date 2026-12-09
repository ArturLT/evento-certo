import { stores } from "@/lib/stores";
import { StoreListCard } from "./_components/StoreListCard";

export default function LojasPage() {
  return (
    <>
      <p className="body-text lojas-intro">
        Cinco lojas parceiras fictícias para você explorar o layout do app.
        Toque em uma para ver a página detalhada.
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
