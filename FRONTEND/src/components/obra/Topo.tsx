"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Logo } from "../layout";
import { BellIcon, BookOpenIcon, ChevronLeftIcon, ShareIcon, StarIcon } from "../icons";
import type { ObraDetalhe } from "./data";

/* ---------- Header próprio da página da obra ---------- */

export function ObraHeader({ obra }: { obra: ObraDetalhe }) {
  async function compartilhar() {
    const dados = { title: `${obra.titulo} · Nexo`, url: window.location.href };
    if (navigator.share) {
      await navigator.share(dados).catch(() => {});
    } else {
      await navigator.clipboard?.writeText(dados.url);
    }
  }

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center px-6 md:h-[72px] md:px-16">
        <Link
          href="/"
          aria-label="Voltar para Descobrir"
          className="-ml-2 grid size-9 place-items-center rounded-full text-ink hover:bg-surface"
        >
          <ChevronLeftIcon className="size-5" />
        </Link>

        <span className="ml-1 text-[15px] text-ink-soft md:hidden">Voltar</span>

        <nav aria-label="Trilha" className="ml-2 hidden text-[13px] text-ink-soft md:block">
          <ol className="flex items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-ink">Descobrir</Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href="/explorar" className="hover:text-ink">{obra.genero}</Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-ink">{obra.titulo}</li>
          </ol>
        </nav>

        <button
          type="button"
          onClick={compartilhar}
          aria-label="Compartilhar"
          className="-mr-2 ml-auto grid size-10 place-items-center rounded-full text-ink hover:bg-surface md:hidden"
        >
          <ShareIcon className="size-[22px]" />
        </button>
        <div className="ml-auto hidden md:block">
          <Logo className="!text-[24px] [&_svg]:text-ink" />
        </div>
      </div>
    </header>
  );
}

/* ---------- Hero ---------- */

export function ObraHero({ obra }: { obra: ObraDetalhe }) {
  const [avisar, setAvisar] = useState(true);
  const lendo = obra.capitulos.find((c) => typeof c.status === "object");
  const proximo = lendo ?? obra.capitulos.find((c) => !c.status) ?? obra.capitulos[0];
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section className="relative isolate overflow-hidden bg-night text-white">
      <div className="absolute inset-x-0 top-0 -z-10 h-[260px] md:inset-y-0 md:left-auto md:h-auto md:w-[56%]">
        <Image
          src={obra.imagem}
          alt=""
          fill
          fetchPriority="high"
          sizes="56vw"
          className="hidden object-cover md:block"
        />
        <Image
          src={obra.imagemMobile}
          alt=""
          fill
          fetchPriority="high"
          sizes="100vw"
          className="object-cover md:hidden"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-night/30 to-night md:hidden" />
        <div className="absolute inset-y-0 left-0 hidden w-1/2 bg-gradient-to-r from-night to-transparent md:block" />
      </div>

      <button
        type="button"
        onClick={() => setAvisar((v) => !v)}
        aria-pressed={avisar}
        aria-label={avisar ? "Desativar aviso de novos capítulos" : "Avisar novos capítulos"}
        className={`absolute right-4 top-3 grid size-8 place-items-center rounded-lg transition-colors md:right-6 ${
          avisar ? "bg-white text-brand" : "bg-white/15 text-white backdrop-blur hover:bg-white/25"
        }`}
      >
        <BellIcon className="size-4" />
      </button>

      <div className="mx-auto max-w-[1440px] px-6 pb-11 pt-[190px] md:px-16 md:pb-14 md:pt-10">
        <div className="max-w-[560px]">
          <ul className="flex flex-wrap gap-2">
            {obra.etiquetas.map((e) => (
              <li
                key={e}
                className="rounded-md bg-white/10 px-4 py-1.5 text-[9px] font-bold uppercase backdrop-blur md:px-5"
              >
                {e}
              </li>
            ))}
          </ul>

          <h1 className="mt-3 text-[38px] font-black uppercase leading-none tracking-[-0.02em] md:mt-6 md:text-[60px]">
            {obra.titulo}
          </h1>
          <p className="mt-3 text-xl md:mt-5 md:text-[22px]">{obra.subtitulo}</p>
          <p className="mt-3 text-[11px] text-white/75">por {obra.autor}</p>

          <p className="mt-3 flex items-center gap-2 text-[11px] text-white/75">
            <span className="flex items-center gap-1 text-base font-semibold text-white">
              <StarIcon className="size-3.5 text-brand-soft" /> {obra.nota}
            </span>
            <span className="ml-1">{obra.avaliacoes}</span>
            <span aria-hidden>·</span>
            <span>{obra.capitulos.length} capítulos</span>
          </p>

          <p className="mt-3 text-[13px] leading-[1.55] text-white/85 md:text-[15px]">{obra.sinopse}</p>

          <div className="mt-3 flex gap-2.5 md:mt-4">
            <Link
              href={`/leitura/${obra.slug}/${proximo.numero}`}
              className="flex h-[46px] flex-1 items-center justify-center gap-2.5 rounded-lg bg-brand px-8 text-[13px] font-semibold transition-colors hover:bg-brand-dark md:w-[295px] md:flex-none"
            >
              <BookOpenIcon className="size-[18px]" />
              {lendo ? "Continuar" : "Começar"} · Capítulo {pad(proximo.numero)}
            </Link>
            <Link
              href={`/leitura/${obra.slug}/1`}
              className="hidden h-[46px] w-[193px] items-center justify-center rounded-lg bg-white/10 text-[13px] font-semibold transition-colors hover:bg-white/20 md:flex"
            >
              Ler desde o início
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
