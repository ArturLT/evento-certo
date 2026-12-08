import { stores } from "@/lib/stores";

type AgendamentoFormProps = {
  selectedSlug: string;
};

export function AgendamentoForm({ selectedSlug }: AgendamentoFormProps) {
  return (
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
          defaultValue={selectedSlug}
        >
          <option value="">Escolha uma loja</option>
          {stores.map((store) => (
            <option key={store.id} value={store.slug}>
              {store.name}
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
  );
}
