"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRightIcon,
  BookOpenIcon,
  CheckIcon,
  ChevronDownIcon,
  HeartIcon,
  SearchIcon,
} from "../icons";
import {
  biblioteca,
  filtros,
  ordens,
  type Filtro,
  type ItemBiblioteca,
  type Ordem,
} from "./data";

const pad = (n: number) => String(n).padStart(2, "0");

function progresso(i: ItemBiblioteca) {
  if (i.status === "concluida") return 100;
  if (!i.capitulo) return 0;
  // capítulos completos + fração do capítulo atual
  const lidos = i.capitulosLidos + i.capitulo.pagina / i.capitulo.paginas;
  return Math.round((lidos / i.totalCapitulos) * 100);
}

function acao(i: ItemBiblioteca) {
  if (i.status === "lendo" && i.capitulo)
    return { rotulo: "Continuar", href: `/leitura/${i.obra.slug}/${i.capitulo.numero}` };
  if (i.status === "concluida") return { rotulo: "Ler novamente", href: `/leitura/${i.obra.slug}/1` };
  return { rotulo: "Começar a ler", href: `/leitura/${i.obra.slug}/1` };
}

function Barra({ pct, className = "" }: { pct: number; className?: string }) {
  return (
    <div
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      className={`h-[3px] rounded-full bg-brand-soft/40 ${className}`}
    >
      <div className="h-full rounded-full bg-brand" style={{ width: `${pct}%` }} />
    </div>
  );
}

/* ---------- Destaque: continue de onde parou ---------- */

function Destaque({ i }: { i: ItemBiblioteca }) {
  const c = i.capitulo!;
  const pctCap = Math.round((c.pagina / c.paginas) * 100);
  return (
    <section className="relative isolate mt-6 overflow-hidden rounded-2xl bg-[#1b1424] text-white md:mt-8 md:rounded-[18px]">
      <Image
        src={i.obra.capa}
        alt=""
        fill
        sizes="(min-width: 768px) 1312px, 100vw"
        className="-z-10 object-cover opacity-35 blur-[2px]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#1b1424] via-[#1b1424]/90 to-[#1b1424]/40" />

      <div className="flex items-center gap-4 p-4 md:gap-7 md:p-7">
        <Link
          href={`/obra/${i.obra.slug}`}
          className="relative h-[120px] w-[84px] shrink-0 overflow-hidden rounded-lg ring-1 ring-white/10 md:h-[164px] md:w-[116px]"
        >
          <Image src={i.obra.capa} alt={i.obra.titulo} fill sizes="116px" className="object-cover" />
        </Link>

        <div className="min-w-0 flex-1">
          <p className="text-[9px] font-bold uppercase tracking-[0.02em] text-brand-soft md:text-[10px]">
            Continue de onde parou · {i.quando}
          </p>
          <h2 className="mt-1.5 text-[22px] font-black uppercase leading-none tracking-[-0.01em] md:mt-2 md:text-[34px]">
            {i.obra.titulo}
          </h2>
          <p className="mt-2 truncate text-[11px] text-white/75 md:text-sm">
            Cap. {pad(c.numero)} · {c.titulo}
          </p>

          <div className="mt-3 max-w-[460px] md:mt-4">
            <div className="flex justify-between text-[10px] text-white/70 md:text-xs">
              <span>
                Página {c.pagina} de {c.paginas}
              </span>
              <span>{pctCap}% do capítulo</span>
            </div>
            <div className="mt-2 h-1 rounded-full bg-white/10">
              <div className="h-full rounded-full bg-brand-soft" style={{ width: `${pctCap}%` }} />
            </div>
          </div>
        </div>

        <Link
          href={acao(i).href}
          className="hidden h-[46px] shrink-0 items-center gap-2.5 rounded-lg bg-brand px-7 text-[15px] font-semibold transition-colors hover:bg-brand-dark md:flex"
        >
          <BookOpenIcon className="size-5" />
          Continuar lendo
        </Link>
      </div>
      <div className="px-4 pb-4 md:hidden">
        <Link
          href={acao(i).href}
          className="flex h-11 items-center justify-center gap-2.5 rounded-lg bg-brand text-sm font-semibold"
        >
          <BookOpenIcon className="size-[18px]" />
          Continuar lendo
        </Link>
      </div>
    </section>
  );
}

/* ---------- Card da obra ---------- */

function CardBiblioteca({
  i,
  onFavoritar,
}: {
  i: ItemBiblioteca;
  onFavoritar: () => void;
}) {
  const pct = progresso(i);
  const a = acao(i);

  return (
    <article className="group flex flex-col">
      <div className="relative">
        <Link href={`/obra/${i.obra.slug}`} className="block">
          <div className="relative aspect-[164/218] overflow-hidden rounded-lg md:aspect-[310/292]">
            <Image
              src={i.obra.capa}
              alt=""
              fill
              sizes="(min-width: 768px) 25vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent from-40% to-black/80" />
            {i.status === "concluida" && (
              <span className="absolute left-2.5 top-2.5 flex items-center gap-1 rounded bg-white px-2.5 py-1 text-[8px] font-bold uppercase text-ink">
                <CheckIcon className="size-2.5" /> Concluída
              </span>
            )}
            {i.status === "quero-ler" && (
              <span className="absolute left-2.5 top-2.5 rounded bg-brand px-2.5 py-1 text-[8px] font-bold uppercase text-white">
                Quero ler
              </span>
            )}
            <div className="absolute inset-x-3 bottom-2 md:inset-x-[18px]">
              <h3 className="text-xl font-black uppercase leading-[1.1] tracking-[-0.01em] text-white md:text-[31px]">
                {i.obra.titulo}
              </h3>
              <p className="mt-1 text-[9px] text-white/90">{i.obra.autor}</p>
            </div>
          </div>
        </Link>

        <button
          type="button"
          onClick={onFavoritar}
          aria-pressed={i.favorito}
          aria-label={i.favorito ? `Remover ${i.obra.titulo} dos favoritos` : `Favoritar ${i.obra.titulo}`}
          className={`absolute right-2 top-2 grid size-8 place-items-center rounded-full backdrop-blur transition-colors ${
            i.favorito ? "bg-white text-brand" : "bg-black/30 text-white hover:bg-black/50"
          }`}
        >
          <HeartIcon className={`size-4 ${i.favorito ? "fill-brand" : ""}`} />
        </button>
      </div>

      <div className="mt-2.5 md:mt-4">
        {i.status === "lendo" && i.capitulo ? (
          <>
            <div className="flex items-center justify-between text-[10px] text-ink-soft md:text-xs">
              <span>Cap. {pad(i.capitulo.numero)} de {pad(i.totalCapitulos)}</span>
              <span className="font-semibold text-brand">{pct}%</span>
            </div>
            <Barra pct={pct} className="mt-2" />
          </>
        ) : i.status === "concluida" ? (
          <p className="text-[10px] text-ink-soft md:text-xs">
            {i.totalCapitulos} capítulos lidos · {i.quando}
          </p>
        ) : (
          <p className="text-[10px] text-ink-soft md:text-xs">
            {i.obra.generos} · {i.totalCapitulos} capítulos
          </p>
        )}
      </div>

      <Link
        href={a.href}
        className="mt-3 inline-flex items-center gap-1.5 self-start text-[11px] font-semibold text-ink hover:text-brand md:mt-3.5 md:text-[13px]"
      >
        {a.rotulo} <ArrowRightIcon className="size-3.5" />
      </Link>
    </article>
  );
}

/* ---------- Página ---------- */

export function Biblioteca() {
  const [itens, setItens] = useState(biblioteca);
  const [filtro, setFiltro] = useState<Filtro>("todas");
  const [ordem, setOrdem] = useState<Ordem>("recentes");
  const [busca, setBusca] = useState("");

  const contagem = useMemo(() => {
    const c: Record<Filtro, number> = { todas: itens.length, lendo: 0, favoritas: 0, concluida: 0, "quero-ler": 0 };
    for (const i of itens) {
      c[i.status]++;
      if (i.favorito) c.favoritas++;
    }
    return c;
  }, [itens]);

  const visiveis = useMemo(() => {
    const termo = busca.trim().toLocaleLowerCase("pt-BR");
    const lista = itens.filter((i) => {
      if (filtro === "favoritas" && !i.favorito) return false;
      if (filtro !== "todas" && filtro !== "favoritas" && i.status !== filtro) return false;
      if (!termo) return true;
      return `${i.obra.titulo} ${i.obra.autor} ${i.obra.generos}`.toLocaleLowerCase("pt-BR").includes(termo);
    });
    return [...lista].sort((a, b) => {
      if (ordem === "titulo") return a.obra.titulo.localeCompare(b.obra.titulo, "pt-BR");
      if (ordem === "progresso") return progresso(b) - progresso(a);
      return (b.ultimaLeitura ?? "").localeCompare(a.ultimaLeitura ?? "");
    });
  }, [itens, filtro, ordem, busca]);

  const destaque = useMemo(
    () =>
      itens
        .filter((i) => i.status === "lendo")
        .sort((a, b) => (b.ultimaLeitura ?? "").localeCompare(a.ultimaLeitura ?? ""))[0],
    [itens],
  );
  const mostrarDestaque = destaque && !busca && (filtro === "todas" || filtro === "lendo");

  function favoritar(slug: string) {
    // TODO: salvar no BACKEND
    setItens((l) => l.map((i) => (i.obra.slug === slug ? { ...i, favorito: !i.favorito } : i)));
  }

  return (
    <>
      {mostrarDestaque && <Destaque i={destaque} />}

      {/* Filtros + busca + ordenação */}
      <div className="mt-8 flex flex-col gap-4 md:mt-10 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Filtrar biblioteca"
          className="-mx-6 flex gap-2 overflow-x-auto px-6 [scrollbar-width:none] md:mx-0 md:px-0"
        >
          {filtros.map((f) => {
            const on = f.valor === filtro;
            return (
              <button
                key={f.valor}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setFiltro(f.valor)}
                className={`flex h-9 shrink-0 items-center gap-2 rounded-full border px-5 text-[13px] transition-colors ${
                  on
                    ? "border-ink bg-ink font-semibold text-white"
                    : "border-line bg-white text-ink-soft hover:border-ink-soft"
                }`}
              >
                {f.rotulo}
                <span
                  className={`min-w-5 rounded-full px-1.5 text-[10px] font-semibold ${
                    on ? "bg-white/15 text-white" : "bg-surface text-ink-soft"
                  }`}
                >
                  {contagem[f.valor]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex gap-2">
          <label className="flex h-10 flex-1 items-center gap-2.5 rounded-full border border-line bg-white px-4 transition focus-within:border-brand/40 focus-within:ring-4 focus-within:ring-brand/10 lg:w-[240px] lg:flex-none">
            <SearchIcon className="size-4 shrink-0 text-ink-soft" />
            <input
              type="search"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar obra"
              aria-label="Buscar na biblioteca"
              className="w-full bg-transparent text-[13px] text-ink outline-none placeholder:text-ink-soft"
            />
          </label>
          <div className="relative">
            <select
              value={ordem}
              onChange={(e) => setOrdem(e.target.value as Ordem)}
              aria-label="Ordenar por"
              className="h-10 cursor-pointer appearance-none rounded-full border border-line bg-white pl-4 pr-9 text-[13px] text-ink outline-none focus:border-brand/40 focus:ring-4 focus:ring-brand/10"
            >
              {ordens.map((o) => (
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
      {visiveis.length > 0 ? (
        <div className="mt-6 grid grid-cols-2 gap-x-3.5 gap-y-10 md:mt-8 md:grid-cols-4 md:gap-6 md:gap-y-12">
          {visiveis.map((i) => (
            <CardBiblioteca key={i.obra.slug} i={i} onFavoritar={() => favoritar(i.obra.slug)} />
          ))}
        </div>
      ) : (
        <div className="mt-6 flex flex-col items-center rounded-2xl border border-dashed border-line bg-white px-6 py-14 text-center md:mt-8">
          <span className="grid size-12 place-items-center rounded-full bg-brand/10 text-brand">
            <BookOpenIcon className="size-5" />
          </span>
          <p className="mt-4 text-[15px] font-semibold text-ink">
            {busca ? "Nada encontrado" : "Nenhuma obra por aqui ainda"}
          </p>
          <p className="mt-1.5 max-w-[320px] text-xs text-ink-soft">
            {busca
              ? `Nenhuma obra da sua biblioteca corresponde a “${busca}”.`
              : "Explore o catálogo e salve histórias para ler quando quiser."}
          </p>
          <Link
            href="/"
            className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg bg-brand px-5 text-[13px] font-semibold text-white hover:bg-brand-dark"
          >
            Descobrir histórias <ArrowRightIcon className="size-4" />
          </Link>
        </div>
      )}
    </>
  );
}
