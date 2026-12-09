import Link from "next/link";
import { NewStoreForm } from "./_components/NewStoreForm";

export default function NovaLojaPage() {
  return (
    <div className="app-content--store">
      <p className="body-text lojas-intro">
        Cadastre uma loja parceira: dados de contato e o catálogo da
        especialização (locação, tecidos, cardápio e demais ofertas).
      </p>
      <NewStoreForm />
      <Link href="/lojas" className="body-text store-form-back">
        Voltar às lojas
      </Link>
    </div>
  );
}
