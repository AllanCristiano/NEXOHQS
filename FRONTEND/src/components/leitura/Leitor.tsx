"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import {
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ExpandIcon,
  ListIcon,
  ShrinkIcon,
  SlidersIcon,
  XIcon,
} from "../icons";
import { urlDaPagina, type Capitulo } from "../obra/data";

type Modo = "pagina" | "rolagem";
type Ajuste = "tela" | "largura";

const pad = (n: number) => String(n).padStart(2, "0");
const MODO_KEY = "nexo:leitura:modo";
const AJUSTE_KEY = "nexo:leitura:ajuste";

type Props = {
  slug: string;
  titulo: string;
  autor: string;
  capitulo: Capitulo;
  capitulos: Capitulo[];
  paginaInicial: number;
};

/* ---------- Painel lateral (Capítulos / Ajustes) ---------- */

function Painel({
  titulo,
  aberto,
  onFechar,
  children,
}: {
  titulo: string;
  aberto: boolean;
  onFechar: () => void;
  children: ReactNode;
}) {
  if (!aberto) return null;
  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label={titulo}>
      <button
        type="button"
        aria-label="Fechar"
        onClick={onFechar}
        className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"
      />
      <div className="relative flex h-full w-full max-w-[380px] flex-col bg-[#1a1523] text-white shadow-2xl">
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-white/10 px-5">
          <h2 className="text-base font-semibold">{titulo}</h2>
          <button
            type="button"
            onClick={onFechar}
            aria-label="Fechar"
            className="grid size-9 place-items-center rounded-full hover:bg-white/10"
          >
            <XIcon className="size-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">{children}</div>
      </div>
    </div>
  );
}

function Opcoes<T extends string>({
  rotulo,
  valor,
  opcoes,
  onChange,
}: {
  rotulo: string;
  valor: T;
  opcoes: { valor: T; rotulo: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <fieldset>
      <legend className="text-[13px] text-white/70">{rotulo}</legend>
      <div className="mt-2.5 grid grid-cols-2 gap-1 rounded-lg bg-white/5 p-1">
        {opcoes.map((o) => (
          <button
            key={o.valor}
            type="button"
            aria-pressed={valor === o.valor}
            onClick={() => onChange(o.valor)}
            className={`h-9 rounded-md text-xs transition ${
              valor === o.valor ? "bg-brand font-semibold text-white" : "text-white/70 hover:text-white"
            }`}
          >
            {o.rotulo}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/* ---------- Leitor ---------- */

export function Leitor({ slug, titulo, autor, capitulo, capitulos, paginaInicial }: Props) {
  const total = capitulo.paginas;
  const [pagina, setPagina] = useState(paginaInicial);
  const [modo, setModo] = useState<Modo>("pagina");
  const [ajuste, setAjuste] = useState<Ajuste>("largura");
  const [painel, setPainel] = useState<"capitulos" | "ajustes" | null>(null);
  const [telaCheia, setTelaCheia] = useState(false);
  const paginasRef = useRef<(HTMLDivElement | null)[]>([]);

  const anterior = capitulos.find((c) => c.numero === capitulo.numero - 1);
  const proximo = capitulos.find((c) => c.numero === capitulo.numero + 1);
  const pct = Math.round((pagina / total) * 100);
  const base = `/leitura/${slug}`;

  // Preferências salvas no aparelho
  useEffect(() => {
    const m = localStorage.getItem(MODO_KEY);
    const a = localStorage.getItem(AJUSTE_KEY);
    /* eslint-disable react-hooks/set-state-in-effect -- leitura única do localStorage após montar */
    if (m === "pagina" || m === "rolagem") setModo(m);
    if (a === "tela" || a === "largura") setAjuste(a);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);
  useEffect(() => localStorage.setItem(MODO_KEY, modo), [modo]);
  useEffect(() => localStorage.setItem(AJUSTE_KEY, ajuste), [ajuste]);

  const irPara = useCallback(
    (n: number) => {
      const alvo = Math.min(total, Math.max(1, n));
      setPagina(alvo);
      if (modo === "rolagem") {
        paginasRef.current[alvo - 1]?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        window.scrollTo({ top: 0 });
      }
      // TODO: salvar progresso no BACKEND
    },
    [modo, total],
  );

  // Teclado: ← → para virar, F para tela cheia
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (painel || e.target instanceof HTMLInputElement) return;
      if (e.key === "ArrowRight") irPara(pagina + 1);
      if (e.key === "ArrowLeft") irPara(pagina - 1);
      if (e.key.toLowerCase() === "f") alternarTelaCheia();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [irPara, pagina, painel]);

  // Na rolagem contínua, a página atual acompanha o scroll
  useEffect(() => {
    if (modo !== "rolagem") return;
    const obs = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) setPagina(Number((e.target as HTMLElement).dataset.pagina));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    paginasRef.current.forEach((el) => el && obs.observe(el));
    paginasRef.current[pagina - 1]?.scrollIntoView({ block: "start" });
    return () => obs.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- só ao trocar de modo
  }, [modo]);

  useEffect(() => {
    const onChange = () => setTelaCheia(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  function alternarTelaCheia() {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen?.();
  }

  const largura = ajuste === "largura" ? "max-w-[600px]" : "max-w-[min(600px,calc((100dvh-260px)*0.667))]";

  return (
    <div className="flex min-h-dvh flex-col bg-[#100d16] text-white">
      {/* Topo */}
      <header className="sticky top-0 z-30 bg-[#1a1523]/95 backdrop-blur">
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center gap-3 px-4 md:h-[88px] md:px-12">
          <Link
            href={`/obra/${slug}`}
            aria-label={`Voltar para ${titulo}`}
            className="grid size-10 shrink-0 place-items-center rounded-full hover:bg-white/10"
          >
            <ChevronLeftIcon className="size-5" />
          </Link>
          <div className="min-w-0">
            <p className="text-lg font-semibold leading-tight">{titulo}</p>
            <p className="mt-1 truncate text-[11px] text-white/60 md:text-[13px]">
              <span className="md:hidden">Cap. {pad(capitulo.numero)} · </span>
              <span className="hidden md:inline">Capítulo {pad(capitulo.numero)} — </span>
              {capitulo.titulo}
            </p>
          </div>

          <div className="ml-auto flex items-center gap-1 md:gap-9">
            <button
              type="button"
              onClick={() => setPainel("capitulos")}
              aria-label="Capítulos"
              className="grid size-10 place-items-center rounded-lg hover:bg-white/10 md:flex md:h-10 md:w-auto md:gap-2.5 md:bg-white/5 md:px-6 md:text-[13px] md:font-semibold"
            >
              <ListIcon className="size-5" />
              <span className="hidden md:inline">Capítulos</span>
            </button>
            <button
              type="button"
              onClick={() => setPainel("ajustes")}
              aria-label="Ajustes"
              className="grid size-10 place-items-center rounded-lg hover:bg-white/10 md:flex md:h-10 md:w-auto md:gap-2.5 md:bg-white/5 md:px-6 md:text-[13px] md:font-semibold"
            >
              <SlidersIcon className="size-5" />
              <span className="hidden md:inline">Ajustes</span>
            </button>
            <button
              type="button"
              onClick={alternarTelaCheia}
              aria-label={telaCheia ? "Sair da tela cheia" : "Tela cheia"}
              className="hidden size-10 place-items-center rounded-lg hover:bg-white/10 md:grid"
            >
              {telaCheia ? <ShrinkIcon className="size-5" /> : <ExpandIcon className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Página(s) */}
      <main className="flex-1 px-4 pt-5 md:pt-6">
        {modo === "pagina" ? (
          <div className={`relative mx-auto w-full ${largura}`}>
            <div className="relative aspect-[2/3] w-full overflow-hidden bg-white p-1 md:p-[5px]">
              <Image
                key={pagina}
                src={urlDaPagina(slug, capitulo.numero, pagina)}
                alt={`${titulo}, capítulo ${capitulo.numero}, página ${pagina}`}
                width={600}
                height={900}
                fetchPriority="high"
                className="size-full object-contain"
              />
              {/* Toque nas laterais para virar */}
              <button
                type="button"
                aria-label="Página anterior"
                onClick={() => irPara(pagina - 1)}
                className="absolute inset-y-0 left-0 w-1/3 cursor-w-resize"
              />
              <button
                type="button"
                aria-label="Próxima página"
                onClick={() => irPara(pagina + 1)}
                className="absolute inset-y-0 right-0 w-1/3 cursor-e-resize"
              />
            </div>
            <div className="mt-4 flex justify-between text-[11px] text-white/60 md:mt-5">
              <span>
                {autor} · {titulo}
              </span>
              <span className="text-xs text-white/80">
                {pagina} / {total}
              </span>
            </div>
          </div>
        ) : (
          <div className={`mx-auto flex w-full flex-col gap-3 ${largura}`}>
            {Array.from({ length: total }, (_, i) => i + 1).map((n) => (
              <div
                key={n}
                data-pagina={n}
                ref={(el) => {
                  paginasRef.current[n - 1] = el;
                }}
                className="scroll-mt-[100px] bg-white p-1 md:p-[5px]"
              >
                <Image
                  src={urlDaPagina(slug, capitulo.numero, n)}
                  alt={`${titulo}, capítulo ${capitulo.numero}, página ${n}`}
                  width={600}
                  height={900}
                  className="h-auto w-full"
                />
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Rodapé de navegação */}
      <footer className="sticky bottom-0 z-20 mt-6 bg-[#1a1523]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:mt-[22px]">
        <div className="mx-auto max-w-[600px] px-6 py-5 md:px-0 md:pb-6 md:pt-[18px]">
          <div className="flex justify-between text-[13px] text-white/75 md:text-xs">
            <span>
              Página {pagina} de {total}
            </span>
            <span>{pct}% do capítulo</span>
          </div>
          <input
            type="range"
            min={1}
            max={total}
            value={pagina}
            onChange={(e) => irPara(Number(e.target.value))}
            aria-label="Ir para a página"
            style={{ ["--pct" as string]: `${pct}%` }}
            className="leitor-progresso mt-3 w-full md:mt-4"
          />

          <div className="mt-4 flex items-center justify-between gap-3 md:mt-3.5">
            <button
              type="button"
              onClick={() => irPara(pagina - 1)}
              disabled={pagina === 1}
              className="flex h-10 w-[104px] items-center justify-center gap-3 rounded-lg bg-white/5 text-[13px] font-semibold transition hover:bg-white/10 disabled:opacity-40 md:w-[140px]"
            >
              <ChevronLeftIcon className="size-4" /> Anterior
            </button>
            <button
              type="button"
              onClick={() => setModo((m) => (m === "pagina" ? "rolagem" : "pagina"))}
              className="text-xs text-white/70 hover:text-white md:text-[13px]"
              title="Alternar modo de leitura"
            >
              {modo === "pagina" ? "Página única" : "Rolagem contínua"}
            </button>
            {pagina < total || !proximo ? (
              <button
                type="button"
                onClick={() => irPara(pagina + 1)}
                disabled={pagina === total}
                className="flex h-10 w-[104px] items-center justify-center gap-3 rounded-lg bg-brand text-[13px] font-semibold transition hover:bg-brand-dark disabled:opacity-40 md:w-[140px]"
              >
                <ChevronRightIcon className="size-4" /> Próxima
              </button>
            ) : (
              <Link
                href={`${base}/${proximo.numero}`}
                className="flex h-10 w-[104px] items-center justify-center gap-2 rounded-lg bg-brand text-[13px] font-semibold transition hover:bg-brand-dark md:w-[140px]"
              >
                Cap. {pad(proximo.numero)} <ChevronRightIcon className="size-4" />
              </Link>
            )}
          </div>

          <div className="mt-4 flex justify-between text-xs md:mt-[22px] md:text-[11px]">
            {anterior ? (
              <Link href={`${base}/${anterior.numero}`} className="text-white/75 hover:text-white">
                ‹ Capítulo {pad(anterior.numero)}
              </Link>
            ) : (
              <span />
            )}
            {proximo && (
              <Link href={`${base}/${proximo.numero}`} className="font-semibold text-brand-soft hover:text-white">
                Capítulo {pad(proximo.numero)} ›
              </Link>
            )}
          </div>
        </div>
      </footer>

      {/* Painéis */}
      <Painel titulo="Capítulos" aberto={painel === "capitulos"} onFechar={() => setPainel(null)}>
        <ol className="flex flex-col gap-1">
          {capitulos.map((c) => {
            const atual = c.numero === capitulo.numero;
            return (
              <li key={c.numero}>
                <Link
                  href={`${base}/${c.numero}`}
                  onClick={() => setPainel(null)}
                  aria-current={atual ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors ${
                    atual ? "bg-brand/25" : "hover:bg-white/5"
                  }`}
                >
                  <span
                    className={`grid size-8 shrink-0 place-items-center rounded-md text-xs font-semibold ${
                      atual ? "bg-brand" : "bg-white/10 text-white/70"
                    }`}
                  >
                    {pad(c.numero)}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-[13px]">{c.titulo}</span>
                  {c.status === "lido" && <CheckIcon className="size-4 text-white/50" aria-label="Lido" />}
                </Link>
              </li>
            );
          })}
        </ol>
      </Painel>

      <Painel titulo="Ajustes" aberto={painel === "ajustes"} onFechar={() => setPainel(null)}>
        <div className="flex flex-col gap-6">
          <Opcoes
            rotulo="Modo de leitura"
            valor={modo}
            onChange={setModo}
            opcoes={[
              { valor: "pagina", rotulo: "Página única" },
              { valor: "rolagem", rotulo: "Rolagem contínua" },
            ]}
          />
          <Opcoes
            rotulo="Tamanho da página"
            valor={ajuste}
            onChange={setAjuste}
            opcoes={[
              { valor: "largura", rotulo: "Largura total" },
              { valor: "tela", rotulo: "Caber na tela" },
            ]}
          />
          <p className="text-[11px] leading-relaxed text-white/50">
            Dica: use as setas ← → do teclado ou toque nas laterais da página para virar. Tecla F
            alterna a tela cheia.
          </p>
        </div>
      </Painel>
    </div>
  );
}
