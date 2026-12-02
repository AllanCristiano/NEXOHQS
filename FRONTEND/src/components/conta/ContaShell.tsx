import type { ReactNode } from "react";
import { BottomNav, Footer, Header } from "../layout";
import { ContaMaisMobile, ContaSidebar, ContaTabs } from "./Sidebar";

/** Estrutura comum das páginas da área "Minha conta". */
export function ContaShell({
  rota,
  sobretitulo,
  titulo,
  subtitulo,
  voltar = { href: "/", label: "Minha conta" },
  children,
}: {
  rota: string;
  sobretitulo: string;
  titulo: string;
  subtitulo: string;
  /** Barra de voltar do mobile (padrão: "Minha conta" → início) */
  voltar?: { href: string; label: string };
  children: ReactNode;
}) {
  return (
    <>
      <Header ativo={rota} voltar={voltar} />
      <main className="flex-1 pb-[120px] md:pb-10">
        <div className="mx-auto flex max-w-[1440px] gap-10 px-6 pt-6 md:px-16 md:pt-10">
          <ContaSidebar ativo={rota} />

          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-bold uppercase tracking-[0.02em] text-brand">
              {sobretitulo}
            </p>
            <h1 className="mt-1 text-[28px] font-bold tracking-[-0.02em] text-ink md:mt-2 md:text-[36px]">
              {titulo}
            </h1>
            <p className="mt-1 text-[13px] text-ink-soft md:text-sm">{subtitulo}</p>
            <ContaTabs ativo={rota} />
            {children}
            <ContaMaisMobile ativo={rota} />
          </div>
        </div>
      </main>
      <Footer />
      <BottomNav ativo="/configuracoes" />
    </>
  );
}
