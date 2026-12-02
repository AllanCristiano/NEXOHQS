"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowRightIcon, ChevronDownIcon, SearchIcon, SparkIcon, StarIcon, XIcon } from "../icons";
import {
  catalogo,
  generos,
  ordensCatalogo,
  type ItemCatalogo,
  type OrdemCatalogo,
  type StatusObra,
} from "./data";

const normalizar = (s: string) =>
  s.toLocaleLowerCase("pt-BR").normalize("NFD").replace(/[̀-ͯ]/g, "");

const fmtNota = (n: number) => n.toLocaleString("pt-BR", { minimumFractionDigits: 1 });
const fmtLeitores = (n: number) =>
  n >= 1000 ? `${(n / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mil` : String(n);

/* ---------- Card ---------- */

function CardCatalogo({ o }: { o: ItemCatalogo }) {
  return (
    <article className="group">
      <Link href={`/obra/${o.slug}`} className="block">
        <div
          className="relative aspect-[164/218] overflow-hidden rounded-lg md:aspect-[310/292]"
          style={
            o.capa ? undefined : { background: `linear-gradient(135deg, ${o.cor![0]}, ${o.cor![1]})` }
          }
        >
          {o.capa ? (
            <Image
              src={o.capa}
              alt=""
              fill
              sizes="(min-width: 768px) 25vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            // Capa tipográfica provisória
            <SparkIcon
              aria-hidden
              className="absolute -right-6 -top-6 size-40 text-white/10 transition-transform duration-700 group-hover:rotate-45 md:size-56"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent from-40% to-black/80" />
          {o.selo && (
            <span
              className={`absolute left-2.5 top-2.5 min-w-[66px] rounded px-3 py-1 text-center text-[8px] font-bold uppercase md:min-w-[78px] ${
                o.selo.destaque ? "bg-brand text-white" : "bg-white text-ink"
              }`}
            >
              {o.selo.texto}
            </span>
          )}
          <div className="absolute inset-x-3 bottom-2 md:inset-x-[18px]">
            <h3 className="text-xl font-black uppercase leading-[1.1] tracking-[-0.01em] text-white md:text-[28px]">
              {o.titulo}
            </h3>
            <p className="mt-1 text-[9px] text-white/90">{o.autor}</p>
          </div>
        </div>
      </Link>
      <div className="mt-2.5 flex items-center justify-between gap-2 text-[10px] text-ink-soft md:mt-4 md:text-xs">
        <span className="truncate">{o.generos.join(" · ")}</span>
        <span className="flex shrink-0 items-center gap-1 font-semibold text-brand">
          <StarIcon className="size-3" /> {fmtNota(o.nota)}
        </span>
      </div>
      <p className="mt-1 text-[10px] text-ink-soft md:text-[11px]">
        {o.capitulos} capítulos · {o.status === "completa" ? "Completa" : "Em andamento"}
        <span className="hidden md:inline"> · {fmtLeitores(o.leitores)} leitores</span>
      </p>
    </article>
  );
}

/* ---------- Página ---------- */

export function Explorar() {
  const [busca, setBusca] = useState("");
  const [genero, setGenero] = useState<string | null>(null);
  const [pronto, setPronto] = useState(false);
  const [status, setStatus] = useState<StatusObra | "todas">("todas");
  const [ordem, setOrdem] = useState<OrdemCatalogo>("populares");

  // Lê ?q= e ?genero= depois de montar: a grade completa já vem pronta do servidor
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    /* eslint-disable react-hooks/set-state-in-effect -- leitura única da URL após montar */
    setBusca(p.get("q") ?? "");
    setGenero(generos.find((g) => g === p.get("genero")) ?? null);
    setPronto(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  // Mantém a URL compartilhável (?q=…&genero=…) sem recarregar a página
  useEffect(() => {
    if (!pronto) return;
    const p = new URLSearchParams();
    if (busca.trim()) p.set("q", busca.trim());
    if (genero) p.set("genero", genero);
    const qs = p.toString();
    window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
  }, [busca, genero, pronto]);

  const resultado = useMemo(() => {
    const termo = normalizar(busca.trim());
    const lista = catalogo.filter(
      (o) =>
        (!genero || o.generos.includes(genero)) &&
        (status === "todas" || o.status === status) &&
        (!termo || normalizar(`${o.titulo} ${o.autor} ${o.generos.join(" ")}`).includes(termo)),
    );
    return lista.sort((a, b) => {
      if (ordem === "nota") return b.nota - a.nota || b.leitores - a.leitores;
      if (ordem === "recentes") return b.estreia.localeCompare(a.estreia);
      if (ordem === "titulo") return a.titulo.localeCompare(b.titulo, "pt-BR");
      return b.leitores - a.leitores;
    });
  }, [busca, genero, status, ordem]);

  const filtrando = Boolean(busca.trim() || genero || status !== "todas");

  function limpar() {
    setBusca("");
    setGenero(null);
    setStatus("todas");
  }

  return (
    <>
      {/* Busca */}
      <label className="mt-6 flex h-12 items-center gap-3 rounded-2xl border border-line bg-white px-4 transition focus-within:border-brand/40 focus-within:ring-4 focus-within:ring-brand/10 md:mt-8 md:h-14 md:px-5">
        <SearchIcon className="size-5 shrink-0 text-ink-soft" />
        <input
          type="search"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Busque por título, autor ou gênero"
          aria-label="Buscar no catálogo"
          className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink-soft md:text-[15px]"
        />
      </label>

      {/* Gêneros */}
      <div
        role="tablist"
        aria-label="Gêneros"
        className="-mx-6 mt-5 flex gap-2 overflow-x-auto px-6 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0"
      >
        {[null, ...generos].map((g) => {
          const on = genero === g;
          return (
            <button
              key={g ?? "todos"}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setGenero(g)}
              className={`h-9 shrink-0 rounded-full border px-5 text-[13px] transition-colors ${
                on
                  ? "border-ink bg-ink font-semibold text-white"
                  : "border-line bg-white text-ink-soft hover:border-ink-soft"
              }`}
            >
              {g ?? "Todos"}
            </button>
          );
        })}
      </div>

      {/* Barra de resultados */}
      <div className="mt-6 flex flex-col gap-3 md:mt-8 md:flex-row md:items-center md:justify-between">
        <p className="text-[13px] text-ink-soft" aria-live="polite">
          <span className="font-semibold text-ink">{resultado.length}</span>{" "}
          {resultado.length === 1 ? "história encontrada" : "histórias encontradas"}
          {filtrando && (
            <button
              type="button"
              onClick={limpar}
              className="ml-3 inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline"
            >
              <XIcon className="size-3" /> Limpar filtros
            </button>
          )}
        </p>

        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="grid grid-cols-3 rounded-full border border-line bg-white p-1">
            {(
              [
                ["todas", "Todas"],
                ["andamento", "Em andamento"],
                ["completa", "Completas"],
              ] as const
            ).map(([v, r]) => (
              <button
                key={v}
                type="button"
                aria-pressed={status === v}
                onClick={() => setStatus(v)}
                className={`h-8 whitespace-nowrap rounded-full px-3 text-xs transition md:px-4 ${
                  status === v ? "bg-brand font-semibold text-white" : "text-ink-soft hover:text-ink"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
          <div className="relative">
            <select
              value={ordem}
              onChange={(e) => setOrdem(e.target.value as OrdemCatalogo)}
              aria-label="Ordenar por"
              className="h-10 w-full cursor-pointer appearance-none rounded-full border border-line bg-white pl-4 pr-9 text-xs text-ink outline-none focus:border-brand/40 focus:ring-4 focus:ring-brand/10 md:text-[13px]"
            >
              {ordensCatalogo.map((o) => (
                <option key={o.valor} value={o.valor}>
                  {o.rotulo}
                </option>
              ))}
            </select>
            <ChevronDownIcon className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-soft" />
          </div>
        </div>
      </div>

      {/* Grade */}
      {resultado.length > 0 ? (
        <div className="mt-6 grid grid-cols-2 gap-x-3.5 gap-y-10 md:grid-cols-3 md:gap-6 md:gap-y-12 lg:grid-cols-4">
          {resultado.map((o) => (
            <CardCatalogo key={o.slug} o={o} />
          ))}
        </div>
      ) : (
        <div className="mt-6 flex flex-col items-center rounded-2xl border border-dashed border-line bg-white px-6 py-14 text-center">
          <span className="grid size-12 place-items-center rounded-full bg-brand/10 text-brand">
            <SearchIcon className="size-5" />
          </span>
          <p className="mt-4 text-[15px] font-semibold text-ink">Nenhuma história encontrada</p>
          <p className="mt-1.5 max-w-[340px] text-xs text-ink-soft">
            Tente outras palavras ou tire alguns filtros. O catálogo cresce toda semana!
          </p>
          <button
            type="button"
            onClick={limpar}
            className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg bg-brand px-5 text-[13px] font-semibold text-white hover:bg-brand-dark"
          >
            Ver catálogo completo <ArrowRightIcon className="size-4" />
          </button>
        </div>
      )}
    </>
  );
}
