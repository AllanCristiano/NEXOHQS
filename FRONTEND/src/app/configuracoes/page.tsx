import type { Metadata } from "next";
import { ContaShell } from "@/components/conta/ContaShell";
import { ConfiguracoesForm } from "@/components/conta/ConfiguracoesForm";

export const metadata: Metadata = {
  title: "Configurações · Nexo",
};

export default function Configuracoes() {
  return (
    <ContaShell
      rota="/configuracoes"
      sobretitulo="Do seu jeito"
      titulo="Configurações"
      subtitulo="Sua conta, suas preferências, sua leitura."
    >
      <ConfiguracoesForm />
    </ContaShell>
  );
}
