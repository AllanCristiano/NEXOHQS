import type { Metadata } from "next";
import { BottomNav, Footer, Header } from "@/components/layout";
import { Biblioteca } from "@/components/biblioteca/Biblioteca";

export const metadata: Metadata = {
  title: "Minha biblioteca · Nexo",
};

export default function BibliotecaPage() {
  return (
    <>
      <Header ativo="/biblioteca" />
      <main className="flex-1 pb-[120px] md:pb-[60px]">
        <div className="mx-auto max-w-[1440px] px-6 pt-6 md:px-16 md:pt-10">
          <p className="text-[10px] font-bold uppercase tracking-[0.02em] text-brand">Sua coleção</p>
          <h1 className="mt-1 text-[28px] font-bold tracking-[-0.02em] text-ink md:mt-2 md:text-[36px]">
            Minha biblioteca
          </h1>
          <p className="mt-1 text-[13px] text-ink-soft md:text-sm">
            Tudo o que você lê, acompanha e ainda quer ler.
          </p>
          <Biblioteca />
        </div>
      </main>
      <Footer />
      <BottomNav ativo="/biblioteca" />
    </>
  );
}
