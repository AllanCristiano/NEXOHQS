import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ComponentType, SVGProps } from "react";
import { BottomNav, Footer, Header } from "@/components/layout";
import {
  ArrowRightIcon,
  BookOpenIcon,
  FlameIcon,
  HeartIcon,
  MessageIcon,
  SearchIcon,
  ShieldIcon,
  TrophyIcon,
} from "@/components/icons";

export const metadata: Metadata = {
  title: "Sobre a Nexo",
  description: "A Nexo é o lugar para ler HQs, acompanhar séries e evoluir a cada página.",
};

type Icone = ComponentType<SVGProps<SVGSVGElement>>;

// TODO: revisar os textos com o time da Nexo
const passos: { Icon: Icone; titulo: string; texto: string }[] = [
  {
    Icon: SearchIcon,
    titulo: "Descubra",
    texto: "Explore histórias por gênero, veja o que está em alta e ache a sua próxima obsessão.",
  },
  {
    Icon: BookOpenIcon,
    titulo: "Leia do seu jeito",
    texto: "Página única ou rolagem contínua, no celular ou no computador. Seu progresso vai junto.",
  },
  {
    Icon: TrophyIcon,
    titulo: "Evolua",
    texto: "Ganhe XP a cada capítulo, suba de nível e desbloqueie conquistas enquanto lê.",
  },
];

const valores: { Icon: Icone; titulo: string; texto: string }[] = [
  {
    Icon: HeartIcon,
    titulo: "Feito para quem ama HQ",
    texto: "Arte em destaque, leitor sem distrações e capítulos novos toda semana.",
  },
  {
    Icon: MessageIcon,
    titulo: "Comunidade de verdade",
    texto: "Comente, curta e converse sobre cada obra — com proteção contra spoilers.",
  },
  {
    Icon: FlameIcon,
    titulo: "Hábito que dá gosto",
    texto: "Sequências de leitura e metas leves para você ler um pouco todo dia.",
  },
  {
    Icon: ShieldIcon,
    titulo: "Você no controle",
    texto: "Escolha o que é público, quais avisos receber e como prefere ler.",
  },
];

export default function SobrePage() {
  return (
    <>
      <Header ativo="" />
      <main className="flex-1 pb-[120px] md:pb-[60px]">
        {/* Hero */}
        <section className="relative isolate overflow-hidden bg-night text-white">
          <div className="absolute inset-0 -z-10 md:left-auto md:w-[62%]">
            <Image
              src="/obras/eclipse-hero.jpg"
              alt=""
              fill
              fetchPriority="high"
              sizes="(min-width: 768px) 62vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-night/30 via-night/70 to-night md:hidden" />
            <div className="absolute inset-y-0 left-0 hidden w-1/2 bg-gradient-to-r from-night to-transparent md:block" />
          </div>
          <div className="mx-auto max-w-[1440px] px-6 pb-12 pt-40 md:px-16 md:py-24">
            <p className="text-[11px] font-bold uppercase tracking-[0.04em] text-brand-soft">Sobre a Nexo</p>
            <h1 className="mt-3 max-w-[560px] text-[40px] font-black leading-[1.02] tracking-[-0.03em] md:text-[64px]">
              Um universo em cada página.
            </h1>
            <p className="mt-5 max-w-[460px] text-[15px] leading-6 text-white/85 md:text-base md:leading-7">
              A Nexo nasceu para quem não consegue parar no último quadrinho. Reunimos histórias
              incríveis, um leitor feito para a arte e um jeito divertido de acompanhar sua jornada.
            </p>
            <Link
              href="/explorar"
              className="mt-7 inline-flex h-[46px] items-center gap-2.5 rounded-lg bg-brand px-7 text-sm font-semibold transition-colors hover:bg-brand-dark"
            >
              Explorar histórias <ArrowRightIcon className="size-4" />
            </Link>
          </div>
        </section>

        <div className="mx-auto max-w-[1440px] px-6 md:px-16">
          {/* Como funciona */}
          <section className="mt-14 md:mt-20" aria-labelledby="como">
            <p className="text-[10px] font-bold uppercase tracking-[0.02em] text-brand">Como funciona</p>
            <h2 id="como" className="mt-2 text-[26px] font-bold tracking-[-0.02em] text-ink md:text-[32px]">
              Três passos, infinitas histórias
            </h2>
            <ol className="mt-7 grid gap-4 md:grid-cols-3 md:gap-6">
              {passos.map(({ Icon, titulo, texto }, i) => (
                <li key={titulo} className="relative rounded-2xl border border-line bg-white p-6">
                  <span className="absolute right-5 top-4 text-[44px] font-black leading-none text-surface">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="grid size-11 place-items-center rounded-full bg-brand/10 text-brand">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-5 text-base font-semibold text-ink">{titulo}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">{texto}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Valores */}
          <section className="mt-14 md:mt-20" aria-labelledby="valores">
            <p className="text-[10px] font-bold uppercase tracking-[0.02em] text-brand">No que acreditamos</p>
            <h2 id="valores" className="mt-2 text-[26px] font-bold tracking-[-0.02em] text-ink md:text-[32px]">
              Ler é melhor quando é do seu jeito
            </h2>
            <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {valores.map(({ Icon, titulo, texto }) => (
                <li key={titulo} className="rounded-2xl border border-line bg-white p-6">
                  <Icon className="size-6 text-brand" />
                  <h3 className="mt-4 text-[15px] font-semibold text-ink">{titulo}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">{texto}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* CTA */}
          <section className="mt-14 flex flex-col items-start gap-6 rounded-[18px] bg-[#1b1424] p-7 text-white md:mt-20 md:flex-row md:items-center md:justify-between md:p-10">
            <div>
              <h2 className="text-[24px] font-bold tracking-[-0.02em] md:text-[30px]">
                Sua próxima obsessão está a um clique.
              </h2>
              <p className="mt-2 text-sm text-white/75">Crie sua conta grátis e comece a ganhar XP hoje.</p>
            </div>
            <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
              <Link
                href="/login"
                className="flex h-[46px] items-center justify-center rounded-lg bg-brand px-7 text-sm font-semibold transition-colors hover:bg-brand-dark"
              >
                Criar conta
              </Link>
              <Link
                href="/ajuda"
                className="flex h-[46px] items-center justify-center rounded-lg bg-white/10 px-7 text-sm font-semibold transition-colors hover:bg-white/20"
              >
                Falar com a gente
              </Link>
            </div>
          </section>
        </div>
      </main>
      <Footer />
      <BottomNav ativo="" />
    </>
  );
}
