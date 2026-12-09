import { notFound } from "next/navigation";
import { Suspense } from "react";
import { findStoreBySlug } from "@/lib/store-repository";
import { stores } from "@/lib/stores";
import { StoreDetail } from "../_components/StoreDetail";

export function generateStaticParams() {
  return stores.map((store) => ({ slug: store.slug }));
}

export default function StorePage({
  params,
}: PageProps<"/lojas/[slug]">) {
  return (
    <Suspense fallback={<p className="body-text lojas-intro">Carregando loja…</p>}>
      <StorePageBody params={params} />
    </Suspense>
  );
}

async function StorePageBody({
  params,
}: {
  params: PageProps<"/lojas/[slug]">["params"];
}) {
  const { slug } = await params;
  const store = findStoreBySlug(slug);

  if (!store) {
    notFound();
  }

  return <StoreDetail store={store} />;
}
