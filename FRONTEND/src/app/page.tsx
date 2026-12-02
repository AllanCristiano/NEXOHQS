import type { Metadata } from "next";
import { BottomNav, Footer, Header } from "@/components/layout";
import { Hero } from "@/components/descobrir/Hero";
import { Categorias } from "@/components/descobrir/Categorias";
import { ContinueLendo, ProximaObsessao } from "@/components/descobrir/Secoes";

export const metadata: Metadata = {
  title: "Descobrir · Nexo",
};

export default function Descobrir() {
  return (
    <>
      <Header ativo="/" />
      <main className="flex-1 pb-[110px] md:pb-[60px]">
        <Hero />
        <div className="mx-auto max-w-[1440px] px-6 pt-5 md:px-16 md:pt-7">
          <Categorias />
          <ContinueLendo />
          <ProximaObsessao />
        </div>
      </main>
      <Footer />
      <BottomNav ativo="/" />
    </>
  );
}
