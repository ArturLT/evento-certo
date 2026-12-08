import { agendamentoIntro } from "@/lib/content";
import { stores } from "@/lib/stores";
import { AgendamentoForm } from "./_components/AgendamentoForm";

export default async function AgendamentoPage({
  searchParams,
}: PageProps<"/agendamento">) {
  const query = await searchParams;
  const lojaSlug = typeof query.loja === "string" ? query.loja : "";
  const selected = lojaSlug
    ? stores.find((store) => store.slug === lojaSlug)
    : undefined;

  return (
    <>
      <p className="body-text">{agendamentoIntro}</p>
      {selected && (
        <p className="body-text agendamento-selected">
          Loja selecionada:{" "}
          <span className="script-heading">{selected.name}</span>
        </p>
      )}
      <AgendamentoForm selectedSlug={lojaSlug} />
    </>
  );
}
