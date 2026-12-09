import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { stores, type Store } from "@/lib/stores";

const customStoresPath = path.join(process.cwd(), "data/custom-stores.json");

function parseStores(raw: string): Store[] {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is Store => {
      if (!item || typeof item !== "object") return false;
      const store = item as Partial<Store>;
      return (
        typeof store.id === "string" &&
        typeof store.slug === "string" &&
        typeof store.name === "string" &&
        typeof store.catalog === "object"
      );
    });
  } catch {
    return [];
  }
}

export function readCustomStores(): Store[] {
  try {
    return parseStores(readFileSync(customStoresPath, "utf8"));
  } catch {
    return [];
  }
}

export function writeCustomStores(next: Store[]): void {
  writeFileSync(customStoresPath, `${JSON.stringify(next, null, 2)}\n`, "utf8");
}

export function getAllStores(): Store[] {
  return [...readCustomStores(), ...stores];
}

export function findStoreBySlug(slug: string): Store | undefined {
  return getAllStores().find((store) => store.slug === slug);
}
