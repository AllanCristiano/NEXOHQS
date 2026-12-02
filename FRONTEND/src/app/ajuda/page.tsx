import type { Metadata } from "next";
import { ContaShell } from "@/components/conta/ContaShell";
import { CentralDeAjuda, FaleConosco } from "@/components/ajuda/Ajuda";

export const metadata: Metadata = {
  title: "Ajuda e suporte · Nexo",
};

export default function AjudaPage() {
  return (
    <ContaShell
      rota="/ajuda"
      sobretitulo="Estamos aqui"
      titulo="Ajuda e suporte"
      subtitulo="Respostas rápidas e um jeito fácil de falar com a gente."
    >
      <CentralDeAjuda />
      <FaleConosco />
    </ContaShell>
  );
}
