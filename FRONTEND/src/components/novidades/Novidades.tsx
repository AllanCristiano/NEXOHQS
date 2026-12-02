"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRightIcon, BellIcon, BookOpenIcon, CheckIcon, SparkIcon } from "../icons";
import {
  destaqueNovidades,
  emBreve,
  filtrosNovidades,
  novidades,
  type EmBreve,
  type FiltroNovidade,
  type Novidade,
} from "./data";

const rotuloTipo: Record<Novidade["tipo"], string> = {
  capitulo: "Novo capítulo",
  lancamento: "Lançamento",
  anuncio: "Da Nexo",
};

/* ---------- Destaque ---------- */

function Destaque() {
  const d = destaqueNovidades;
  return (
    <section className="relative isolate mt-6 overflow-hidden rounded-2xl bg-night text-white md:mt-8 md:rounded-[18px]">
      <div className="absolute inset-0 -z-10 md:left-auto md:w-[55%]">
        <Image
          src={d.obra.capa}
          alt=""
          fill
          sizes="(min-width: 768px) 55vw, 100vw"
          fetchPriority="high"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-night/20 via-night/70 to-night md:hidden" />
        <div className="absolute inset-y-0 left-0 hidden w-2/3 bg-gradient-to-r from-night to-transparent md:block" />
      </div>

      <div className="flex min-h-[340px] flex-col justify-end p-5 md:min-h-[320px] md:max-w-[560px] md:justify-center md:p-10">
        <span className="w-fit rounded-md bg-brand px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.02em]">
          {d.selo}
        </span>
        <h2 className="mt-3 text-[34px] font-black uppercase leading-none tracking-[-0.02em] md:mt-5 md:text-[52px]">
          {d.obra.titulo}
        </h2>
        <p className="mt-3 text-base md:text-xl">{d.subtitulo}</p>
        <p className="mt-2 text-[11px] text-white/70 md:text-[13px]">
          por {d.obra.autor} · {d.obra.generos} · {d.capitulos} capítulos
        </p>
        <p className="mt-3 hidden text-sm leading-6 text-white/85 md:block">{d.descricao}</p>
        <div className="mt-4 flex gap-2.5 md:mt-6">
          <Link
            href={`/obra/${d.obra.slug}`}
            className="flex h-[46px] flex-1 items-center justify-center gap-2.5 rounded-lg bg-brand px-7 text-sm font-semibold transition-colors hover:bg-brand-dark md:flex-none"
          >
            <BookOpenIcon className="size-5" />
            Começar a ler
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------- Item do feed ---------- */

function ItemFeed({ n, onLer }: { n: Novidade; onLer: () => void }) {
  return (
    <li
      className={`relative flex gap-4 rounded-2xl border bg-white p-3 transition-colors md:gap-5 md:p-4 ${
        n.lida ? "border-line" : "border-brand/30"
      }`}
    >
      {!n.lida && (
        <span className="absolute right-3 top-3 size-2 rounded-full bg-brand" aria-label="Não lida" />
      )}

      {n.obra ? (
        <Link
          href={`/obra/${n.obra.slug}`}
          className="relative h-[102px] w-[70px] shrink-0 overflow-hidden rounded-md md:h-[116px] md:w-[80px]"
        >
          <Image src={n.obra.capa} alt={n.obra.titulo} fill sizes="80px" className="object-cover" />
        </Link>
      ) : (
        <span className="grid h-[102px] w-[70px] shrink-0 place-items-center rounded-md bg-brand/10 text-brand md:h-[116px] md:w-[80px]">
          <SparkIcon className="size-7" />
        </span>
      )}

      <div className="flex min-w-0 flex-1 flex-col pr-4">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] md:text-[11px]">
          <span className="font-bold uppercase tracking-[0.02em] text-brand">{rotuloTipo[n.tipo]}</span>
          {n.acompanhando && (
            <span className="rounded bg-surface px-1.5 py-0.5 font-medium text-ink-soft">Você acompanha</span>
          )}
          <span className="text-ink-soft">· {n.quando}</span>
        </div>
        {n.obra && <p className="mt-1.5 text-[15px] font-semibold text-ink md:text-base">{n.obra.titulo}</p>}
        <p className={`text-[13px] text-ink ${n.obra ? "mt-0.5" : "mt-1.5 text-[15px] font-semibold md:text-base"}`}>
          {n.titulo}
        </p>
        <p className="mt-1 line-clamp-2 text-[11px] text-ink-soft md:text-xs">{n.descricao}</p>
        <Link
          href={n.cta.href}
          onClick={onLer}
          className="mt-auto inline-flex items-center gap-1.5 self-start pt-2 text-xs font-semibold text-brand hover:underline"
        >
          {n.cta.rotulo} <ArrowRightIcon className="size-3.5" />
        </Link>
      </div>
    </li>
  );
}

/* ---------- Em breve ---------- */

function ItemEmBreve({ b, onToggle }: { b: EmBreve; onToggle: () => void }) {
  return (
    <li className="flex items-center gap-3 py-3">
      <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-surface text-center leading-none">
        <div>
          <p className="text-[9px] font-bold uppercase text-brand">{b.dia}</p>
          <p className="mt-1 text-[11px] font-semibold text-ink">{b.data}</p>
        </div>
      </div>
      <div className="min-w-0 flex-1">
        <Link href={`/obra/${b.obra.slug}`} className="block truncate text-[13px] font-semibold text-ink hover:text-brand">
          {b.obra.titulo}
        </Link>
        <p className="mt-0.5 text-[11px] text-ink-soft">{b.capitulo}</p>
      </div>
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={b.lembrete}
        aria-label={b.lembrete ? `Cancelar lembrete de ${b.obra.titulo}` : `Lembrar de ${b.obra.titulo}`}
        className={`grid size-9 shrink-0 place-items-center rounded-full transition-colors ${
          b.lembrete ? "bg-brand text-white" : "bg-surface text-ink-soft hover:text-ink"
        }`}
      >
        <BellIcon className="size-4" />
      </button>
    </li>
  );
}

/* ---------- Página ---------- */

export function Novidades() {
  const [itens, setItens] = useState(novidades);
  const [agenda, setAgenda] = useState(emBreve);
  const [filtro, setFiltro] = useState<FiltroNovidade>("tudo");

  const naoLidas = itens.filter((n) => !n.lida).length;

  const grupos = useMemo(() => {
    const lista = itens.filter((n) =>
      filtro === "tudo" ? true : filtro === "acompanhando" ? n.acompanhando : n.tipo === filtro,
    );
    const mapa = new Map<string, Novidade[]>();
    for (const n of lista) mapa.set(n.grupo, [...(mapa.get(n.grupo) ?? []), n]);
    return [...mapa.entries()];
  }, [itens, filtro]);

  const marcarLida = (id: string) =>
    setItens((l) => l.map((n) => (n.id === id ? { ...n, lida: true } : n)));

  return (
    <>
      <Destaque />

      <div className="mt-10 flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-8">
        {/* Feed */}
        <section className="min-w-0 flex-1" aria-labelledby="feed-titulo">
          <div className="flex items-center justify-between gap-4">
            <h2 id="feed-titulo" className="text-[22px] font-semibold tracking-[-0.01em] text-ink md:text-2xl">
              Atualizações
              {naoLidas > 0 && (
                <span className="ml-2 rounded-full bg-brand px-2 py-0.5 align-middle text-[11px] font-semibold text-white">
                  {naoLidas}
                </span>
              )}
            </h2>
            <button
              type="button"
              disabled={naoLidas === 0}
              onClick={() => setItens((l) => l.map((n) => ({ ...n, lida: true })))}
              className="flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline disabled:text-ink-soft disabled:no-underline"
            >
              <CheckIcon className="size-3.5" />
              Marcar tudo como lido
            </button>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar novidades"
            className="-mx-6 mt-4 flex gap-2 overflow-x-auto px-6 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0"
          >
            {filtrosNovidades.map((f) => {
              const on = f.valor === filtro;
              return (
                <button
                  key={f.valor}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setFiltro(f.valor)}
                  className={`h-9 shrink-0 rounded-full border px-5 text-[13px] transition-colors ${
                    on
                      ? "border-ink bg-ink font-semibold text-white"
                      : "border-line bg-white text-ink-soft hover:border-ink-soft"
                  }`}
                >
                  {f.rotulo}
                </button>
              );
            })}
          </div>

          {grupos.length > 0 ? (
            grupos.map(([grupo, lista]) => (
              <div key={grupo} className="mt-7">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.04em] text-ink-soft">{grupo}</h3>
                <ul className="mt-3 flex flex-col gap-3">
                  {lista.map((n) => (
                    <ItemFeed key={n.id} n={n} onLer={() => marcarLida(n.id)} />
                  ))}
                </ul>
              </div>
            ))
          ) : (
            <div className="mt-7 rounded-2xl border border-dashed border-line bg-white px-6 py-12 text-center">
              <p className="text-[15px] font-semibold text-ink">Nada por aqui ainda</p>
              <p className="mt-1.5 text-xs text-ink-soft">Quando houver novidades deste tipo, elas aparecem aqui.</p>
            </div>
          )}
        </section>

        {/* Em breve */}
        <aside className="lg:sticky lg:top-[104px] lg:w-[340px] lg:shrink-0" aria-labelledby="breve-titulo">
          <div className="rounded-2xl border border-line bg-white p-5">
            <h2 id="breve-titulo" className="text-lg font-semibold tracking-[-0.01em] text-ink">
              Em breve
            </h2>
            <p className="mt-1 text-[11px] text-ink-soft">Ative o sino para ser avisado no lançamento.</p>
            <ul className="mt-2 divide-y divide-line">
              {agenda.map((b) => (
                <ItemEmBreve
                  key={b.id}
                  b={b}
                  onToggle={() =>
                    // TODO: salvar lembrete no BACKEND
                    setAgenda((l) => l.map((x) => (x.id === b.id ? { ...x, lembrete: !x.lembrete } : x)))
                  }
                />
              ))}
            </ul>
          </div>

          <Link
            href="/configuracoes"
            className="mt-3 flex items-center justify-between rounded-2xl bg-brand/10 px-5 py-4 text-xs font-medium text-brand transition-colors hover:bg-brand/15"
          >
            <span>Escolha como quer ser avisado</span>
            <ArrowRightIcon className="size-4" />
          </Link>
        </aside>
      </div>
    </>
  );
}
