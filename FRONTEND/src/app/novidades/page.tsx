import type { Metadata } from "next";
import { BottomNav, Footer, Header } from "@/components/layout";
import { Novidades } from "@/components/novidades/Novidades";

export const metadata: Metadata = {
  title: "Novidades · Nexo",
};

export default function NovidadesPage() {
  return (
    <>
      <Header ativo="/novidades" />
      <main className="flex-1 pb-[120px] md:pb-[60px]">
        <div className="mx-auto max-w-[1440px] px-6 pt-6 md:px-16 md:pt-10">
          <p className="text-[10px] font-bold uppercase tracking-[0.02em] text-brand">Acabou de sair</p>
          <h1 className="mt-1 text-[28px] font-bold tracking-[-0.02em] text-ink md:mt-2 md:text-[36px]">
            Novidades
          </h1>
          <p className="mt-1 text-[13px] text-ink-soft md:text-sm">
            Capítulos novos, estreias e o que vem por aí.
          </p>
          <Novidades />
        </div>
      </main>
      <Footer />
      <BottomNav ativo="/novidades" />
    </>
  );
}
