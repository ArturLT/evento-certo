import { Suspense } from "react";
import { AppShell } from "@/components/AppShell";
import { AgendamentoView } from "./AgendamentoView";

export default function AgendamentoPage() {
  return (
    <Suspense
      fallback={
        <AppShell>
          <p className="body-text">Carregando…</p>
        </AppShell>
      }
    >
      <AgendamentoView />
    </Suspense>
  );
}