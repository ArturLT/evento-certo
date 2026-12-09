import { specializationOffers, type StoreCatalog } from "@/lib/store-catalogs";

type StoreCatalogViewProps = {
  catalog: StoreCatalog;
};

export function StoreCatalogView({ catalog }: StoreCatalogViewProps) {
  const guide = specializationOffers[catalog.kind];

  return (
    <div className="store-topics store-catalog">
      <p className="body-text store-topics-label">{guide.registerTitle}</p>
      {catalog.offeredKinds.length > 0 ? (
        <>
          <p className="body-text store-catalog-kicker">{guide.offeredLabel}</p>
          <ul className="store-catalog-chips">
            {catalog.offeredKinds.map((kind) => (
              <li key={kind} className="store-catalog-chip">
                {kind}
              </li>
            ))}
          </ul>
        </>
      ) : null}

      {catalog.kind === "Tecidos" ? (
        <>
          {catalog.colors.length > 0 ? (
            <ul className="store-color-list">
              {catalog.colors.map((color) => (
                <li key={color.id} className="store-color-item">
                  <span
                    className="store-color-swatch"
                    style={{ background: color.hex }}
                    aria-hidden
                  />
                  <span className="body-text">{color.name}</span>
                </li>
              ))}
            </ul>
          ) : null}
          {catalog.prints.length > 0 ? (
            <ul className="body-text store-topics-list">
              {catalog.prints.map((print) => (
                <li key={print.id}>
                  {print.name} — {print.motif}
                </li>
              ))}
            </ul>
          ) : null}
        </>
      ) : null}

      {catalog.kind === "Ornamentação" || catalog.kind === "Brinquedos" ? (
        catalog.rentals.length > 0 ? (
          <ul className="body-text store-topics-list">
            {catalog.rentals.map((item) => (
              <li key={item.id}>
                {item.name}
                {item.category ? ` · ${item.category}` : ""}
                {` · ${item.quantity} un.`}
                {item.notes ? ` (${item.notes})` : ""}
              </li>
            ))}
          </ul>
        ) : (
          <p className="body-text store-form-hint">Nenhum objeto cadastrado.</p>
        )
      ) : null}

      {catalog.kind !== "Tecidos" &&
      catalog.kind !== "Ornamentação" &&
      catalog.kind !== "Brinquedos" ? (
        catalog.items.length > 0 ? (
          <ul className="body-text store-topics-list">
            {catalog.items.map((item) => (
              <li key={item.id}>
                {item.name}
                {item.detail ? ` — ${item.detail}` : ""}
              </li>
            ))}
          </ul>
        ) : (
          <p className="body-text store-form-hint">Nenhum item no registro.</p>
        )
      ) : null}
    </div>
  );
}
