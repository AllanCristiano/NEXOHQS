import type { Metadata } from "next";
import { BottomNav, Footer, Header } from "@/components/layout";
import { ContaSidebar, ContaTabs } from "@/components/conta/Sidebar";
import { ConfiguracoesForm } from "@/components/conta/ConfiguracoesForm";

export const metadata: Metadata = {
  title: "Configurações · Nexo",
};

export default function Configuracoes() {
  return (
    <>
      <Header ativo="/configuracoes" voltar={{ href: "/", label: "Minha conta" }} />
      <main className="flex-1 pb-[120px] md:pb-10">
        <div className="mx-auto flex max-w-[1440px] gap-10 px-6 pt-6 md:px-16 md:pt-10">
          <ContaSidebar ativo="/configuracoes" />

          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-bold uppercase tracking-[0.02em] text-brand">
              Do seu jeito
            </p>
            <h1 className="mt-1 text-[28px] font-bold tracking-[-0.02em] text-ink md:mt-2 md:text-[36px]">
              Configurações
            </h1>
            <p className="mt-1 text-[13px] text-ink-soft md:text-sm">
              Sua conta, suas preferências, sua leitura.
            </p>
            <ContaTabs ativo="/configuracoes" />
            <ConfiguracoesForm />
          </div>
        </div>
      </main>
      <Footer />
      <BottomNav ativo="/configuracoes" />
    </>
  );
}
