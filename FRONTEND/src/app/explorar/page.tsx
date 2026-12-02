import type { Metadata } from "next";
import { BottomNav, Footer, Header } from "@/components/layout";
import { Explorar } from "@/components/explorar/Explorar";
import { catalogo } from "@/components/explorar/data";

export const metadata: Metadata = {
  title: "Explorar catálogo · Nexo",
};

export default function ExplorarPage() {
  return (
    <>
      <Header ativo="/explorar" />
      <main className="flex-1 pb-[120px] md:pb-[60px]">
        <div className="mx-auto max-w-[1440px] px-6 pt-6 md:px-16 md:pt-10">
          <p className="text-[10px] font-bold uppercase tracking-[0.02em] text-brand">Catálogo</p>
          <h1 className="mt-1 text-[28px] font-bold tracking-[-0.02em] text-ink md:mt-2 md:text-[36px]">
            Explorar
          </h1>
          <p className="mt-1 text-[13px] text-ink-soft md:text-sm">
            {catalogo.length} histórias para você mergulhar. Ache a sua próxima obsessão.
          </p>
          <Explorar />
        </div>
      </main>
      <Footer />
      <BottomNav ativo="/explorar" />
    </>
  );
}
