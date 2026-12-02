import type { Metadata } from "next";
import { ContaShell } from "@/components/conta/ContaShell";
import {
  Conquistas,
  Estatisticas,
  GanheXp,
  Jornada,
  NivelAtual,
} from "@/components/conta/Evolucao";

export const metadata: Metadata = {
  title: "Minha evolução · Nexo",
};

export default function MinhaEvolucao() {
  return (
    <ContaShell
      rota="/evolucao"
      sobretitulo="Cada página conta"
      titulo="Minha evolução"
      subtitulo="Grandes jornadas começam com uma página."
    >
      <NivelAtual />
      <Estatisticas />
      <GanheXp />
      <Jornada />
      <Conquistas />
    </ContaShell>
  );
}
