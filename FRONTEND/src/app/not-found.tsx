import type { Metadata } from "next";
import Link from "next/link";
import { BottomNav, Footer, Header } from "@/components/layout";
import { ArrowRightIcon, SearchIcon, SparkIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Página não encontrada · Nexo",
};

export default function NaoEncontrada() {
  return (
    <>
      <Header ativo="" />
      <main className="flex flex-1 items-center justify-center px-6 pb-[120px] pt-12 md:pb-20 md:pt-16">
        <div className="relative isolate w-full max-w-[640px] overflow-hidden rounded-3xl bg-night px-6 py-12 text-center text-white md:px-12 md:py-16">
          <SparkIcon
            aria-hidden
            className="absolute -right-10 -top-10 -z-10 size-56 text-brand/25 md:size-72"
          />
          <SparkIcon aria-hidden className="absolute -bottom-8 -left-8 -z-10 size-32 text-brand/15" />

          <p className="text-[11px] font-bold uppercase tracking-[0.04em] text-brand-soft">Erro 404</p>
          <h1 className="mt-3 text-[64px] font-black leading-none tracking-[-0.03em] md:text-[96px]">
            Fim da página
          </h1>
          <p className="mx-auto mt-5 max-w-[420px] text-[15px] leading-6 text-white/80">
            Esta história ainda não foi escrita — ou o link levou você para outro universo. Que tal
            voltar para um lugar conhecido?
          </p>

          <div className="mt-8 flex flex-col justify-center gap-2.5 sm:flex-row">
            <Link
              href="/"
              className="flex h-[46px] items-center justify-center gap-2 rounded-lg bg-brand px-7 text-sm font-semibold transition-colors hover:bg-brand-dark"
            >
              Voltar para Descobrir <ArrowRightIcon className="size-4" />
            </Link>
            <Link
              href="/explorar"
              className="flex h-[46px] items-center justify-center gap-2 rounded-lg bg-white/10 px-7 text-sm font-semibold transition-colors hover:bg-white/20"
            >
              <SearchIcon className="size-4" /> Explorar o catálogo
            </Link>
          </div>
        </div>
      </main>
      <Footer />
      <BottomNav ativo="" />
    </>
  );
}
