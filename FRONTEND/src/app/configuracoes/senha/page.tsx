import type { Metadata } from "next";
import { ContaShell } from "@/components/conta/ContaShell";
import { AlterarSenhaForm } from "@/components/conta/AlterarSenhaForm";

export const metadata: Metadata = {
  title: "Alterar senha · Nexo",
};

export default function AlterarSenhaPage() {
  return (
    <ContaShell
      rota="/configuracoes"
      sobretitulo="Segurança"
      titulo="Alterar senha"
      subtitulo="Escolha uma senha nova e difícil de adivinhar."
      voltar={{ href: "/configuracoes", label: "Configurações" }}
    >
      <AlterarSenhaForm />
    </ContaShell>
  );
}
