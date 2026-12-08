"use client";

import { useSearchParams } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { agendamentoIntro } from "@/data/content";
import { stores } from "@/data/stores";

export function AgendamentoView() {
  const searchParams = useSearchParams();
  const lojaSlug = searchParams.get("loja") ?? "";
  const selected = lojaSlug
    ? stores.find((s) => s.slug === lojaSlug)
    : undefined;

  return (
    <AppShell>
      <p className="body-text">{agendamentoIntro}</p>
      {selected && (
        <p className="body-text agendamento-selected">
          Loja selecionada:{" "}
          <span className="script-heading">{selected.name}</span>
        </p>
      )}
      <form className="agendamento-form" action="#" method="get">
        <label className="body-text">
          Nome
          <input name="nome" type="text" className="agendamento-input" />
        </label>
        <label className="body-text">
          Loja
          <select
            name="loja"
            className="agendamento-input"
            defaultValue={lojaSlug}
          >
            <option value="">Escolha uma loja</option>
            {stores.map((s) => (
              <option key={s.id} value={s.slug}>
                {s.name}
              </option>
            ))}
          </select>
        </label>
        <label className="body-text">
          Data desejada
          <input name="data" type="date" className="agendamento-input" />
        </label>
        <button type="submit" className="btn-agendamento">
          Agendamento
        </button>
      </form>
    </AppShell>
  );
}