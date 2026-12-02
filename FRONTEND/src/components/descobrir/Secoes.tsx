import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRightIcon, StarIcon } from "../icons";
import { continueLendo, proximaObsessao, type Leitura, type Obra } from "./data";

function CabecalhoSecao({
  titulo,
  subtitulo,
  acao,
}: {
  titulo: string;
  subtitulo?: string;
  acao: ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <h2 className="text-xl font-semibold tracking-[-0.01em] text-ink md:text-2xl">
          {titulo}
        </h2>
        {subtitulo && (
          <p className="mt-1.5 text-xs text-ink-soft md:text-[13px]">{subtitulo}</p>
        )}
      </div>
      <div className="pt-1 text-[13px] font-semibold text-brand">{acao}</div>
    </div>
  );
}

function CardLeitura({ l, className = "" }: { l: Leitura; className?: string }) {
  const pct = Math.round((l.paginaAtual / l.totalPaginas) * 100);
  return (
    <article
      className={`flex gap-4 rounded-xl border border-line bg-white p-3 md:gap-[18px] ${className}`}
    >
      <div className="relative h-[102px] w-[70px] shrink-0 overflow-hidden rounded-md">
        <Image src={l.capa} alt="" fill sizes="70px" className="object-cover" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col pr-3 md:pr-10">
        <h3 className="mt-1 text-base font-semibold text-ink">{l.obra}</h3>
        <p className="mt-1.5 truncate text-[11px] text-ink-soft">{l.capitulo}</p>
        <div
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Progresso em ${l.obra}`}
          className="mt-2 h-[3px] rounded-full bg-brand-soft/40"
        >
          <div className="h-full rounded-full bg-brand" style={{ width: `${pct}%` }} />
        </div>
        <div className="mt-auto flex items-center justify-between pb-2 md:pb-3">
          <span className="text-[10px] text-ink-soft">
            {l.paginaAtual} de {l.totalPaginas} páginas
          </span>
          <Link
            href="/leitura"
            className="flex items-center gap-2 text-xs font-semibold text-brand hover:underline"
          >
            Continuar <ArrowRightIcon className="size-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function ContinueLendo() {
  return (
    <section className="mt-7 md:mt-[38px]">
      <CabecalhoSecao
        titulo="Continue lendo"
        acao={
          <Link href="/biblioteca" className="hover:underline">
            <span className="md:hidden">Ver tudo</span>
            <span className="hidden md:inline">Minha biblioteca →</span>
          </Link>
        }
      />
      <div className="mt-4 grid gap-5 md:mt-6 md:grid-cols-2">
        {continueLendo.map((l, i) => (
          <CardLeitura key={l.obra} l={l} className={i > 0 ? "hidden md:flex" : ""} />
        ))}
      </div>
    </section>
  );
}

function CardObra({ o }: { o: Obra }) {
  return (
    <article className="group">
      <Link href={`/obra/${o.slug}`} className="block">
        <div className="relative aspect-[164/218] overflow-hidden rounded-lg md:aspect-[310/292]">
          <Image
            src={o.capa}
            alt=""
            fill
            sizes="(min-width: 768px) 25vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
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
            <h3 className="text-xl font-black uppercase leading-[1.1] tracking-[-0.01em] text-white md:text-[31px]">
              {o.titulo}
            </h3>
            <p className="mt-1 text-[9px] text-white/90">{o.autor}</p>
          </div>
        </div>
      </Link>
      <div className="mt-2.5 flex items-center justify-between text-[10px] text-ink-soft md:mt-4 md:text-xs">
        <span>{o.generos}</span>
        <span className="flex items-center gap-1 font-semibold text-brand">
          <StarIcon className="size-3" /> {o.nota}
        </span>
      </div>
      <Link
        href={`/obra/${o.slug}`}
        className="mt-3 inline-block text-[11px] font-semibold text-ink hover:text-brand md:mt-3.5 md:text-[13px]"
      >
        <span className="md:hidden">Ler agora →</span>
        <span className="hidden md:inline">Conhecer história →</span>
      </Link>
    </article>
  );
}

export function ProximaObsessao() {
  return (
    <section className="mt-12 md:mt-[54px]">
      <CabecalhoSecao
        titulo="Sua próxima obsessão"
        subtitulo="Histórias para sair do óbvio. E não querer voltar."
        acao={
          <Link href="/explorar" className="hidden hover:underline md:inline">
            Explorar catálogo →
          </Link>
        }
      />
      <div className="mt-5 grid grid-cols-2 gap-x-3.5 gap-y-12 md:mt-[30px] md:grid-cols-4 md:gap-6">
        {proximaObsessao.map((o) => (
          <CardObra key={o.slug} o={o} />
        ))}
      </div>
    </section>
  );
}
