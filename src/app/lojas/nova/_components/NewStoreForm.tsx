import {
  fabricPrintMotifs,
  specializationOffers,
  storeTagLabels,
  type StoreTag,
} from "@/lib/store-catalogs";
import { createStore } from "../actions";

const extraKinds: StoreTag[] = [
  "Doces",
  "Arranjos",
  "Estruturas",
  "Pintura",
  "Sons",
  "Fotos",
];

export function NewStoreForm() {
  return (
    <form className="agendamento-form store-form" action={createStore}>
      <p className="body-text store-form-note">
        Cadastro gravado em <code>data/custom-stores.json</code>, para o
        desenvolvedor incluir uma loja na vitrine.
      </p>

      <label className="body-text">
        Nome da loja
        <input name="nome" type="text" className="agendamento-input" required />
      </label>
      <label className="body-text">
        Endereço
        <input name="endereco" type="text" className="agendamento-input" required />
      </label>
      <label className="body-text">
        Telefone de contato
        <input
          name="telefone"
          type="tel"
          className="agendamento-input"
          placeholder="(19) 99999-0000"
          required
        />
      </label>
      <label className="body-text">
        Apresentação
        <textarea
          name="apresentacao"
          className="agendamento-input store-form-textarea"
          rows={3}
        />
      </label>

      <fieldset className="store-form-fieldset">
        <legend className="body-text store-form-legend">Especialização</legend>
        <p className="body-text store-form-hint">
          O catálogo abaixo muda conforme o tipo da loja.
        </p>
        <div className="store-form-tags">
          {storeTagLabels.map((tag) => (
            <label key={tag} className="store-form-tag">
              <input type="radio" name="especializacao" value={tag} required />
              <span>{tag}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <OrnamentacaoCatalog />
      <BrinquedosCatalog />
      <TecidosCatalog />
      {extraKinds.map((kind) => (
        <EntryCatalog key={kind} kind={kind} />
      ))}

      <button type="submit" className="btn-agendamento">
        Criar loja
      </button>
    </form>
  );
}

function OfferedChecks({ kind }: { kind: StoreTag }) {
  const guide = specializationOffers[kind];
  return (
    <fieldset className="store-form-fieldset">
      <legend className="body-text store-form-legend">{guide.offeredLabel}</legend>
      <p className="body-text store-form-hint">{guide.offeredHint}</p>
      <div className="store-form-checks">
        {guide.options.map((option) => (
          <label key={option} className="store-form-check">
            <input type="checkbox" name={`offered-${kind}`} value={option} />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function OrnamentacaoCatalog() {
  const guide = specializationOffers.Ornamentação;
  return (
    <section
      className="store-form-catalog-block"
      data-kind="Ornamentação"
      aria-label={guide.registerTitle}
    >
      <OfferedChecks kind="Ornamentação" />
      <div className="store-form-register">
        <h3 className="body-text store-form-legend">{guide.registerTitle}</h3>
        <p className="body-text store-form-hint">{guide.registerHint}</p>
        <RentalRows kind="Ornamentação" categories={guide.options} />
      </div>
    </section>
  );
}

function BrinquedosCatalog() {
  const guide = specializationOffers.Brinquedos;
  return (
    <section
      className="store-form-catalog-block"
      data-kind="Brinquedos"
      aria-label={guide.registerTitle}
    >
      <OfferedChecks kind="Brinquedos" />
      <div className="store-form-register">
        <h3 className="body-text store-form-legend">{guide.registerTitle}</h3>
        <p className="body-text store-form-hint">{guide.registerHint}</p>
        <RentalRows kind="Brinquedos" categories={guide.options} />
      </div>
    </section>
  );
}

function TecidosCatalog() {
  const guide = specializationOffers.Tecidos;
  return (
    <section
      className="store-form-catalog-block"
      data-kind="Tecidos"
      aria-label={guide.registerTitle}
    >
      <OfferedChecks kind="Tecidos" />
      <div className="store-form-register">
        <h3 className="body-text store-form-legend">{guide.registerTitle}</h3>
        <p className="body-text store-form-hint">{guide.registerHint}</p>
        <p className="body-text store-form-sub">Cores</p>
        {Array.from({ length: 3 }, (_, index) => (
          <div key={`c-${index}`} className="store-form-row store-form-row--color">
            <label className="body-text">
              Nome
              <input name="Tecidos-color-name" className="agendamento-input" />
            </label>
            <label className="body-text">
              Cor
              <input
                name="Tecidos-color-hex"
                className="agendamento-input store-form-swatch"
                type="color"
                defaultValue="#c4a3d4"
              />
            </label>
          </div>
        ))}
        <p className="body-text store-form-sub">Estampas</p>
        {Array.from({ length: 3 }, (_, index) => (
          <div key={`p-${index}`} className="store-form-row">
            <label className="body-text">
              Nome da estampa
              <input name="Tecidos-print-name" className="agendamento-input" />
            </label>
            <label className="body-text">
              Motivo
              <select name="Tecidos-print-motif" className="agendamento-input">
                {fabricPrintMotifs.map((motif) => (
                  <option key={motif} value={motif}>
                    {motif}
                  </option>
                ))}
              </select>
            </label>
          </div>
        ))}
      </div>
    </section>
  );
}

function EntryCatalog({ kind }: { kind: StoreTag }) {
  const guide = specializationOffers[kind];
  return (
    <section
      className="store-form-catalog-block"
      data-kind={kind}
      aria-label={guide.registerTitle}
    >
      <OfferedChecks kind={kind} />
      <div className="store-form-register">
        <h3 className="body-text store-form-legend">{guide.registerTitle}</h3>
        <p className="body-text store-form-hint">{guide.registerHint}</p>
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className="store-form-row">
            <label className="body-text">
              Nome
              <input name={`${kind}-item-name`} className="agendamento-input" />
            </label>
            <label className="body-text">
              Detalhe
              <input name={`${kind}-item-detail`} className="agendamento-input" />
            </label>
          </div>
        ))}
      </div>
    </section>
  );
}

function RentalRows({
  kind,
  categories,
}: {
  kind: StoreTag;
  categories: string[];
}) {
  return (
    <div className="store-form-stack">
      {Array.from({ length: 3 }, (_, index) => (
        <div key={index} className="store-form-row">
          <label className="body-text">
            Objeto
            <input name={`${kind}-rental-name`} className="agendamento-input" />
          </label>
          <label className="body-text">
            Categoria
            <select name={`${kind}-rental-category`} className="agendamento-input">
              <option value="">Escolha</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>
          <label className="body-text">
            Quantidade
            <input
              name={`${kind}-rental-quantity`}
              className="agendamento-input"
              type="number"
              min={1}
              defaultValue={1}
            />
          </label>
          <label className="body-text">
            Observação
            <input name={`${kind}-rental-notes`} className="agendamento-input" />
          </label>
        </div>
      ))}
    </div>
  );
}
