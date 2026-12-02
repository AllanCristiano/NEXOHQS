"use client";

import Link from "next/link";
import { useId, useMemo, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowDownIcon,
  CheckIcon,
  ChevronRightIcon,
  HeartIcon,
  StarIcon,
  StarOutlineIcon,
} from "../icons";
import type { Capitulo, Comentario, ObraDetalhe } from "./data";

const pad = (n: number) => String(n).padStart(2, "0");

function CabecalhoSecao({
  titulo,
  descricao,
  acao,
}: {
  titulo: string;
  descricao: string;
  acao: ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-[22px] font-semibold tracking-[-0.01em] text-ink md:text-2xl">{titulo}</h2>
        {acao}
      </div>
      <p className="mt-3 text-[11px] text-ink-soft md:mt-5 md:text-xs">{descricao}</p>
    </div>
  );
}

function BotaoOrdem({ rotulo, onClick }: { rotulo: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-1 text-[11px] font-semibold text-brand hover:underline"
    >
      {rotulo} <ArrowDownIcon className="size-3" />
    </button>
  );
}

/* ---------- Favorito + avaliação ---------- */

export function Favorito({ inicial }: { inicial: boolean }) {
  const [fav, setFav] = useState(inicial);
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-start md:gap-3">
      <button
        type="button"
        aria-pressed={fav}
        onClick={() => setFav((v) => !v)}
        className={`flex h-[46px] items-center justify-center gap-2 rounded-lg text-[13px] font-semibold transition-colors md:w-[318px] ${
          fav ? "bg-brand/15 text-brand" : "border border-line bg-white text-ink hover:border-brand/40"
        }`}
      >
        <HeartIcon className={`size-[18px] ${fav ? "fill-brand/20" : ""}`} />
        {fav ? "Favoritado · acompanhando" : "Favoritar e acompanhar"}
      </button>
      <p className="hidden pt-1 text-[11px] text-ink-soft md:block" aria-live="polite">
        {fav ? "Você será avisado a cada novo capítulo." : "Favorite para receber avisos de novos capítulos."}
      </p>
    </div>
  );
}

export function Avaliacao({ inicial }: { inicial: number }) {
  const [nota, setNota] = useState(inicial);
  const [hover, setHover] = useState(0);
  const mostrada = hover || nota;

  return (
    <section className="flex items-center justify-between rounded-2xl border border-line bg-white px-4 py-6 md:px-6">
      <div>
        <h2 className="text-[13px] font-semibold text-ink">Sua avaliação</h2>
        <p className="mt-2 text-[10px] text-ink-soft" aria-live="polite">
          {nota ? `${nota} de 5 · Salva` : "Toque nas estrelas para avaliar"}
        </p>
      </div>
      <div role="radiogroup" aria-label="Sua nota" className="flex" onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((n) => {
          const cheia = n <= mostrada;
          const Icon = cheia ? StarIcon : StarOutlineIcon;
          return (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={nota === n}
              aria-label={`${n} estrela${n > 1 ? "s" : ""}`}
              onMouseEnter={() => setHover(n)}
              onClick={() => setNota(n === nota ? 0 : n)}
              className="p-0.5 text-brand transition-transform hover:scale-110"
            >
              <Icon className="size-[26px] md:size-8" />
            </button>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- Capítulos ---------- */

const POR_PAGINA = 6;

function LinhaCapitulo({ c, slug }: { c: Capitulo; slug: string }) {
  const lendo = typeof c.status === "object" ? c.status.lendo : null;
  const lido = c.status === "lido";
  const meta = lido
    ? `Lido · ${c.data} · ${c.paginas} páginas`
    : lendo !== null
      ? `Em leitura · ${lendo} de ${c.paginas} páginas`
      : `${c.data} · ${c.paginas} páginas`;

  return (
    <li>
      <Link
        href={`/leitura/${slug}/${c.numero}`}
        className={`flex h-[70px] items-center gap-3.5 px-4 transition-colors ${
          lendo !== null ? "bg-brand/10" : "hover:bg-page"
        }`}
      >
        <span
          className={`grid size-[34px] shrink-0 place-items-center rounded-lg text-xs font-semibold ${
            lendo !== null ? "bg-brand text-white" : "bg-surface text-ink-soft"
          }`}
        >
          {pad(c.numero)}
        </span>
        <span className="min-w-0 flex-1">
          <span
            className={`block truncate text-[13px] font-semibold md:text-sm ${
              lendo !== null ? "text-brand" : "text-ink"
            }`}
          >
            {c.titulo}
          </span>
          <span className="mt-1 block text-[10px] text-ink-soft">{meta}</span>
        </span>
        {lido ? (
          <CheckIcon className="mr-2 size-4 text-ink-soft md:mr-5" aria-label="Lido" />
        ) : (
          <ChevronRightIcon
            className={`mr-2 size-4 md:mr-5 ${lendo !== null ? "text-brand" : "text-ink-soft"}`}
          />
        )}
      </Link>
    </li>
  );
}

export function Capitulos({ obra }: { obra: ObraDetalhe }) {
  const [antigos, setAntigos] = useState(true);
  const [pagina, setPagina] = useState(1);

  const ordenados = useMemo(
    () => (antigos ? obra.capitulos : [...obra.capitulos].reverse()),
    [antigos, obra.capitulos],
  );
  const totalPaginas = Math.ceil(ordenados.length / POR_PAGINA);
  const inicio = (pagina - 1) * POR_PAGINA;
  const visiveis = ordenados.slice(inicio, inicio + POR_PAGINA);

  return (
    <section>
      <CabecalhoSecao
        titulo={`Capítulos (${obra.capitulos.length})`}
        descricao={obra.agenda}
        acao={
          <BotaoOrdem
            rotulo={antigos ? "Mais antigos" : "Mais recentes"}
            onClick={() => {
              setAntigos((v) => !v);
              setPagina(1);
            }}
          />
        }
      />

      <ol className="mt-2.5 divide-y divide-line/60 overflow-hidden rounded-2xl border border-line bg-white md:mt-3">
        {visiveis.map((c) => (
          <LinhaCapitulo key={c.numero} c={c} slug={obra.slug} />
        ))}
      </ol>

      <div className="mt-4 flex items-center justify-between">
        <p className="text-[10px] text-ink-soft">
          {inicio + 1}–{inicio + visiveis.length} de {obra.capitulos.length} capítulos
        </p>
        <nav aria-label="Páginas de capítulos" className="flex gap-2">
          {Array.from({ length: totalPaginas }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setPagina(n)}
              aria-current={n === pagina ? "page" : undefined}
              className={`grid size-9 place-items-center rounded-lg text-xs font-semibold transition-colors ${
                n === pagina ? "bg-brand text-white" : "bg-white text-ink hover:bg-surface"
              }`}
            >
              {n}
            </button>
          ))}
          <button
            type="button"
            aria-label="Próxima página"
            disabled={pagina === totalPaginas}
            onClick={() => setPagina((p) => p + 1)}
            className="grid size-9 place-items-center rounded-lg bg-white text-ink transition-colors hover:bg-surface disabled:opacity-40"
          >
            <ChevronRightIcon className="size-3.5" />
          </button>
        </nav>
      </div>
    </section>
  );
}

/* ---------- Comentários ---------- */

function CardComentario({ c }: { c: Comentario }) {
  const [curtiu, setCurtiu] = useState(false);
  const [revelado, setRevelado] = useState(false);
  const oculto = c.spoiler && !revelado;

  return (
    <li className="rounded-2xl bg-white px-4 py-5">
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-xs font-semibold text-ink">{c.autor}</p>
        <p className="text-[9px] text-ink-soft">{c.quando}</p>
      </div>
      {oculto ? (
        <button
          type="button"
          onClick={() => setRevelado(true)}
          className="mt-3 w-full rounded-lg bg-surface px-3 py-3 text-left text-xs text-ink-soft hover:text-ink"
        >
          Este comentário contém spoiler. <span className="font-semibold text-brand">Mostrar</span>
        </button>
      ) : (
        <p className="mt-3 text-[13px] leading-[1.5] text-ink">{c.texto}</p>
      )}
      <div className="mt-2 flex items-center gap-4 text-[11px] font-medium text-brand">
        <button
          type="button"
          aria-pressed={curtiu}
          onClick={() => setCurtiu((v) => !v)}
          className="flex items-center gap-1 hover:underline"
        >
          <HeartIcon className={`size-3 ${curtiu ? "fill-brand" : ""}`} />
          {c.curtidas + (curtiu ? 1 : 0)}
        </button>
        <button type="button" className="hover:underline">
          Responder
        </button>
      </div>
    </li>
  );
}

export function Comentarios({ obra }: { obra: ObraDetalhe }) {
  const [lista, setLista] = useState(obra.comentarios);
  const [texto, setTexto] = useState("");
  const [spoiler, setSpoiler] = useState(false);
  const [relevantes, setRelevantes] = useState(true);
  const [visiveis, setVisiveis] = useState(2);
  const [total, setTotal] = useState(obra.totalComentarios);
  const id = useId();

  const ordenados = useMemo(
    () => (relevantes ? [...lista].sort((a, b) => b.curtidas - a.curtidas) : lista),
    [lista, relevantes],
  );

  function publicar(e: FormEvent) {
    e.preventDefault();
    const t = texto.trim();
    if (!t) return;
    // TODO: enviar para a API do BACKEND
    setLista((l) => [
      { id: crypto.randomUUID(), autor: "Marina Costa", quando: "agora", texto: t, curtidas: 0, spoiler },
      ...l,
    ]);
    setRelevantes(false);
    setTotal((n) => n + 1);
    setVisiveis((n) => n + 1);
    setTexto("");
    setSpoiler(false);
  }

  return (
    <section>
      <CabecalhoSecao
        titulo={`Comentários (${total})`}
        descricao="Converse sobre a obra. Cuidado com os spoilers!"
        acao={
          <BotaoOrdem
            rotulo={relevantes ? "Relevantes" : "Recentes"}
            onClick={() => setRelevantes((v) => !v)}
          />
        }
      />

      <form
        onSubmit={publicar}
        className="mt-4 rounded-2xl border border-line bg-white p-4 focus-within:border-brand/40"
      >
        <label htmlFor={id} className="sr-only">
          Seu comentário
        </label>
        <textarea
          id={id}
          rows={2}
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder={`O que você está achando de ${obra.titulo}?`}
          className="w-full resize-none bg-transparent text-[13px] text-ink outline-none placeholder:text-ink-soft md:min-h-[44px]"
        />
        <div className="mt-1 flex flex-col gap-3 md:mt-2 md:flex-row md:items-center md:justify-between">
          <label className="flex cursor-pointer items-center gap-2 text-[11px] text-ink-soft">
            <input
              type="checkbox"
              checked={spoiler}
              onChange={(e) => setSpoiler(e.target.checked)}
              className="size-3 accent-brand"
            />
            Este comentário contém spoiler
          </label>
          <button
            type="submit"
            disabled={!texto.trim()}
            className="h-9 rounded-lg bg-brand px-9 text-xs font-semibold text-white transition hover:bg-brand-dark disabled:opacity-50"
          >
            Publicar comentário
          </button>
        </div>
      </form>

      <ul className="mt-4 flex flex-col gap-4">
        {ordenados.slice(0, visiveis).map((c) => (
          <CardComentario key={c.id} c={c} />
        ))}
      </ul>

      {visiveis < ordenados.length && (
        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => setVisiveis((n) => n + 4)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline"
          >
            Ver mais comentários <ArrowDownIcon className="size-3" />
          </button>
        </div>
      )}
    </section>
  );
}
