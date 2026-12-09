"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  defaultStoreImages,
  type CatalogEntry,
  type FabricColor,
  type FabricPrint,
  type RentalObject,
  type StoreCatalog,
} from "@/lib/store-catalogs";
import {
  findStoreBySlug,
  readCustomStores,
  writeCustomStores,
} from "@/lib/store-repository";
import { slugifyStoreName, storeTagLabels, type Store, type StoreTag } from "@/lib/stores";

function isStoreTag(value: string): value is StoreTag {
  return (storeTagLabels as readonly string[]).includes(value);
}

function uniqueSlug(name: string): string {
  const base = slugifyStoreName(name);
  if (base !== "nova" && !findStoreBySlug(base)) return base;
  let index = 2;
  while (findStoreBySlug(`${base}-${index}`)) index += 1;
  return `${base}-${index}`;
}

function strings(formData: FormData, name: string) {
  return formData
    .getAll(name)
    .map((value) => (typeof value === "string" ? value.trim() : ""))
    .filter(Boolean);
}

function zipFields(formData: FormData, names: string[]) {
  const columns = names.map((name) =>
    formData.getAll(name).map((value) => (typeof value === "string" ? value.trim() : "")),
  );
  const length = Math.max(0, ...columns.map((column) => column.length));
  return Array.from({ length }, (_, index) =>
    Object.fromEntries(names.map((name, column) => [name, columns[column][index] ?? ""])),
  );
}

function catalogFromForm(kind: StoreTag, formData: FormData): StoreCatalog {
  const offeredKinds = strings(formData, `offered-${kind}`);

  if (kind === "Ornamentação" || kind === "Brinquedos") {
    const rentals: RentalObject[] = zipFields(formData, [
      `${kind}-rental-name`,
      `${kind}-rental-category`,
      `${kind}-rental-quantity`,
      `${kind}-rental-notes`,
    ])
      .filter((row) => row[`${kind}-rental-name`])
      .map((row) => ({
        id: crypto.randomUUID(),
        name: row[`${kind}-rental-name`],
        category: row[`${kind}-rental-category`],
        quantity: Math.max(1, Number(row[`${kind}-rental-quantity`]) || 1),
        notes: row[`${kind}-rental-notes`],
      }));
    return { kind, offeredKinds, rentals };
  }

  if (kind === "Tecidos") {
    const colors: FabricColor[] = zipFields(formData, [
      "Tecidos-color-name",
      "Tecidos-color-hex",
    ])
      .filter((row) => row["Tecidos-color-name"])
      .map((row) => ({
        id: crypto.randomUUID(),
        name: row["Tecidos-color-name"],
        hex: row["Tecidos-color-hex"] || "#c4a3d4",
      }));
    const prints: FabricPrint[] = zipFields(formData, [
      "Tecidos-print-name",
      "Tecidos-print-motif",
    ])
      .filter((row) => row["Tecidos-print-name"])
      .map((row) => ({
        id: crypto.randomUUID(),
        name: row["Tecidos-print-name"],
        motif: row["Tecidos-print-motif"] || "Lisa",
      }));
    return { kind, offeredKinds, colors, prints };
  }

  const items: CatalogEntry[] = zipFields(formData, [
    `${kind}-item-name`,
    `${kind}-item-detail`,
  ])
    .filter((row) => row[`${kind}-item-name`])
    .map((row) => ({
      id: crypto.randomUUID(),
      name: row[`${kind}-item-name`],
      detail: row[`${kind}-item-detail`],
    }));
  return { kind, offeredKinds, items };
}

export async function createStore(formData: FormData) {
  const name = String(formData.get("nome") ?? "").trim();
  const address = String(formData.get("endereco") ?? "").trim();
  const phone = String(formData.get("telefone") ?? "").trim();
  const presentation = String(formData.get("apresentacao") ?? "").trim();
  const specialization = String(formData.get("especializacao") ?? "");

  if (!name || !address || !phone || !isStoreTag(specialization)) {
    throw new Error("Preencha nome, endereço, telefone e especialização.");
  }

  const slug = uniqueSlug(name);
  const store: Store = {
    id: crypto.randomUUID(),
    slug,
    name,
    address,
    phone,
    presentation:
      presentation || `Loja especializada em ${specialization.toLowerCase()}.`,
    tags: [specialization],
    topics: [],
    images: defaultStoreImages[specialization],
    catalog: catalogFromForm(specialization, formData),
  };

  writeCustomStores([store, ...readCustomStores()]);
  revalidatePath("/lojas");
  revalidatePath(`/lojas/${slug}`);
  revalidatePath("/agendamento");
  redirect(`/lojas/${slug}`);
}
