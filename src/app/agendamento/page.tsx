import { Suspense } from "react";
import { agendamentoIntro } from "@/lib/content";
import { getAllStores } from "@/lib/store-repository";
import { AgendamentoForm } from "./_components/AgendamentoForm";

export default function AgendamentoPage({
  searchParams,
}: PageProps<"/agendamento">) {
  return (
    <Suspense fallback={<p className="body-text">{agendamentoIntro}</p>}>
      <AgendamentoBody searchParams={searchParams} />
    </Suspense>
  );
}

async function AgendamentoBody({
  searchParams,
}: {
  searchParams: PageProps<"/agendamento">["searchParams"];
}) {
  const query = await searchParams;
  const lojaSlug = typeof query.loja === "string" ? query.loja : "";
  const stores = getAllStores();
  const selected = stores.find((store) => store.slug === lojaSlug);

  return (
    <>
      <p className="body-text">{agendamentoIntro}</p>
      {selected ? (
        <p className="body-text agendamento-selected">
          Loja selecionada:{" "}
          <span className="script-heading">{selected.name}</span>
        </p>
      ) : null}
      <AgendamentoForm selectedSlug={lojaSlug} stores={stores} />
    </>
  );
}
