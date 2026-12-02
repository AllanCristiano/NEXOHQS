"use client";

import { useId, useMemo, useState, type FormEvent } from "react";
import {
  BookOpenIcon,
  CheckIcon,
  ChevronDownIcon,
  MessageIcon,
  SearchIcon,
  ShieldIcon,
  TrophyIcon,
  UserIcon,
} from "../icons";
import { assuntos, perguntas, topicos, type TopicoId } from "./data";

const icones = {
  usuario: UserIcon,
  livro: BookOpenIcon,
  trofeu: TrophyIcon,
  escudo: ShieldIcon,
} as const;

const normalizar = (s: string) =>
  s.toLocaleLowerCase("pt-BR").normalize("NFD").replace(/[̀-ͯ]/g, "");

/* ---------- Busca + tópicos + perguntas ---------- */

export function CentralDeAjuda() {
  const [busca, setBusca] = useState("");
  const [topico, setTopico] = useState<TopicoId | null>(null);
  const [aberta, setAberta] = useState<string | null>(null);

  const lista = useMemo(() => {
    const termo = normalizar(busca.trim());
    return perguntas.filter(
      (p) =>
        (!topico || p.topico === topico) &&
        (!termo || normalizar(`${p.pergunta} ${p.resposta}`).includes(termo)),
    );
  }, [busca, topico]);

  return (
    <>
      <label className="mt-6 flex h-12 items-center gap-3 rounded-2xl border border-line bg-white px-4 transition focus-within:border-brand/40 focus-within:ring-4 focus-within:ring-brand/10 md:mt-[25px] md:h-14 md:px-5">
        <SearchIcon className="size-5 shrink-0 text-ink-soft" />
        <input
          type="search"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Como podemos ajudar?"
          aria-label="Buscar na ajuda"
          className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink-soft md:text-[15px]"
        />
      </label>

      <section className="mt-6 grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-4" aria-label="Tópicos">
        {topicos.map((t) => {
          const Icon = icones[t.icone as keyof typeof icones];
          const on = topico === t.id;
          return (
            <button
              key={t.id}
              type="button"
              aria-pressed={on}
              onClick={() => setTopico(on ? null : t.id)}
              className={`flex flex-col items-start rounded-2xl border p-4 text-left transition-colors md:p-5 ${
                on ? "border-brand/60 bg-brand/10" : "border-line bg-white hover:border-brand/30"
              }`}
            >
              <span
                className={`grid size-10 place-items-center rounded-full ${
                  on ? "bg-brand text-white" : "bg-brand/10 text-brand"
                }`}
              >
                <Icon className="size-5" />
              </span>
              <span className={`mt-3 text-[13px] font-semibold ${on ? "text-brand" : "text-ink"}`}>
                {t.titulo}
              </span>
              <span className="mt-1 text-[10px] text-ink-soft md:text-[11px]">{t.descricao}</span>
            </button>
          );
        })}
      </section>

      <section className="mt-8" aria-labelledby="faq-titulo">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="faq-titulo" className="text-[22px] font-semibold tracking-[-0.01em] text-ink md:text-2xl">
            Perguntas frequentes
          </h2>
          {(topico || busca) && (
            <button
              type="button"
              onClick={() => {
                setTopico(null);
                setBusca("");
              }}
              className="text-xs font-semibold text-brand hover:underline"
            >
              Limpar filtros
            </button>
          )}
        </div>

        {lista.length > 0 ? (
          <ul className="mt-4 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
            {lista.map((p) => {
              const on = aberta === p.id;
              return (
                <li key={p.id}>
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={`resp-${p.id}`}
                    onClick={() => setAberta(on ? null : p.id)}
                    className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left hover:bg-page md:px-5"
                  >
                    <span className={`text-[13px] font-medium md:text-sm ${on ? "text-brand" : "text-ink"}`}>
                      {p.pergunta}
                    </span>
                    <ChevronDownIcon
                      className={`size-4 shrink-0 text-ink-soft transition-transform ${on ? "rotate-180 text-brand" : ""}`}
                    />
                  </button>
                  {on && (
                    <p id={`resp-${p.id}`} className="px-4 pb-5 text-xs leading-relaxed text-ink-soft md:px-5 md:text-[13px]">
                      {p.resposta}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="mt-4 rounded-2xl border border-dashed border-line bg-white px-6 py-10 text-center">
            <p className="text-[15px] font-semibold text-ink">Nenhuma resposta encontrada</p>
            <p className="mt-1.5 text-xs text-ink-soft">
              Tente outras palavras ou fale com a gente pelo formulário abaixo.
            </p>
          </div>
        )}
      </section>
    </>
  );
}

/* ---------- Fale com a gente ---------- */

export function FaleConosco() {
  const [assunto, setAssunto] = useState(assuntos[0]);
  const [mensagem, setMensagem] = useState("");
  const [estado, setEstado] = useState<"editando" | "enviando" | "enviado">("editando");
  const id = useId();

  async function enviar(e: FormEvent) {
    e.preventDefault();
    if (mensagem.trim().length < 10) return;
    setEstado("enviando");
    // TODO: enviar para a API do BACKEND
    await new Promise((r) => setTimeout(r, 700));
    setEstado("enviado");
  }

  return (
    <section className="mt-8 rounded-2xl border border-line bg-white p-5 md:p-6" aria-labelledby={`${id}-t`}>
      <div className="flex items-start gap-4">
        <span className="hidden size-11 shrink-0 place-items-center rounded-full bg-brand/10 text-brand md:grid">
          <MessageIcon className="size-5" />
        </span>
        <div>
          <h2 id={`${id}-t`} className="text-lg font-semibold tracking-[-0.01em] text-ink">
            Ainda precisa de ajuda?
          </h2>
          <p className="mt-1 text-xs text-ink-soft md:text-[13px]">
            Conte o que aconteceu. Respondemos no seu e-mail em até 24 horas.
          </p>
        </div>
      </div>

      {estado === "enviado" ? (
        <div className="mt-5 flex flex-col items-center rounded-xl bg-brand/10 px-6 py-8 text-center" role="status">
          <span className="grid size-11 place-items-center rounded-full bg-brand text-white">
            <CheckIcon className="size-5" />
          </span>
          <p className="mt-3 text-[15px] font-semibold text-ink">Mensagem enviada!</p>
          <p className="mt-1 text-xs text-ink-soft">Logo, logo a gente responde. Boa leitura enquanto isso.</p>
          <button
            type="button"
            onClick={() => {
              setMensagem("");
              setEstado("editando");
            }}
            className="mt-4 text-xs font-semibold text-brand hover:underline"
          >
            Enviar outra mensagem
          </button>
        </div>
      ) : (
        <form onSubmit={enviar} className="mt-5 flex flex-col gap-4">
          <div>
            <label htmlFor={`${id}-a`} className="text-[11px] text-ink-soft">
              Assunto
            </label>
            <div className="relative mt-2">
              <select
                id={`${id}-a`}
                value={assunto}
                onChange={(e) => setAssunto(e.target.value)}
                className="h-11 w-full cursor-pointer appearance-none rounded-lg border border-line bg-page px-3 text-[13px] text-ink outline-none transition focus:border-brand/50 focus:bg-white focus:ring-4 focus:ring-brand/10"
              >
                {assuntos.map((a) => (
                  <option key={a}>{a}</option>
                ))}
              </select>
              <ChevronDownIcon className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-ink-soft" />
            </div>
          </div>
          <div>
            <label htmlFor={`${id}-m`} className="text-[11px] text-ink-soft">
              Mensagem
            </label>
            <textarea
              id={`${id}-m`}
              rows={4}
              value={mensagem}
              onChange={(e) => setMensagem(e.target.value)}
              placeholder="Descreva o problema com o máximo de detalhes que puder."
              className="mt-2 w-full resize-none rounded-lg border border-line bg-page px-3 py-2.5 text-[13px] text-ink outline-none transition placeholder:text-ink-soft focus:border-brand/50 focus:bg-white focus:ring-4 focus:ring-brand/10"
            />
            <p className="mt-1 text-[10px] text-ink-soft">Mínimo de 10 caracteres.</p>
          </div>
          <button
            type="submit"
            disabled={mensagem.trim().length < 10 || estado === "enviando"}
            className="h-11 rounded-lg bg-brand text-[13px] font-semibold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50 md:w-[190px]"
          >
            {estado === "enviando" ? "Enviando…" : "Enviar mensagem"}
          </button>
        </form>
      )}
    </section>
  );
}
