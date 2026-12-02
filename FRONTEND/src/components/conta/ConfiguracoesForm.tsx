"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState, type InputHTMLAttributes, type ReactNode } from "react";
import { ChevronDownIcon } from "../icons";
import {
  configuracoesIniciais,
  modosLeitura,
  usuario,
  type Configuracoes,
  type ModoLeitura,
  type Tema,
} from "./data";

/* ---------- Peças reutilizáveis ---------- */

function Card({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-line bg-white p-5 md:px-5 md:py-6">
      <h2 className="text-lg font-semibold tracking-[-0.01em] text-ink">{titulo}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Linha({
  titulo,
  descricao,
  children,
  htmlFor,
}: {
  titulo: string;
  descricao?: string;
  children: ReactNode;
  htmlFor?: string;
}) {
  return (
    <div className="flex min-h-[72px] items-center justify-between gap-6 py-3">
      <div>
        <label htmlFor={htmlFor} className="text-[13px] font-medium text-ink">
          {titulo}
        </label>
        {descricao && <p className="mt-1 text-[11px] text-ink-soft">{descricao}</p>}
      </div>
      {children}
    </div>
  );
}

function Toggle({
  id,
  checked,
  onChange,
}: {
  id: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-10 shrink-0 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/20 ${
        checked ? "bg-brand" : "bg-[#d9d7df]"
      }`}
    >
      <span
        className={`absolute left-0.5 top-0.5 size-5 rounded-full bg-white shadow-sm transition-transform ${
          checked ? "translate-x-4" : ""
        }`}
      />
    </button>
  );
}

function Campo({
  label,
  ...props
}: { label: string } & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="text-[11px] text-ink-soft">
        {label}
      </label>
      <input
        id={id}
        {...props}
        className="mt-2.5 h-11 w-full rounded-lg border border-line bg-page px-3 text-[13px] text-ink outline-none transition focus:border-brand/50 focus:bg-white focus:ring-4 focus:ring-brand/10"
      />
    </div>
  );
}

const temas: { valor: Tema; rotulo: string }[] = [
  { valor: "claro", rotulo: "Claro" },
  { valor: "escuro", rotulo: "Escuro" },
  { valor: "sistema", rotulo: "Sistema" },
];

/* ---------- Formulário ---------- */

export function ConfiguracoesForm() {
  const [salvo, setSalvo] = useState<Configuracoes>(configuracoesIniciais);
  const [c, setC] = useState<Configuracoes>(configuracoesIniciais);
  const [aviso, setAviso] = useState<string | null>(null);
  const uid = useId();

  const alterado = JSON.stringify(c) !== JSON.stringify(salvo);
  const set = <K extends keyof Configuracoes>(k: K, v: Configuracoes[K]) => {
    setC((prev) => ({ ...prev, [k]: v }));
    setAviso(null);
  };

  const xpFalta = usuario.xpProximoNivel - usuario.xp;

  return (
    <form
      className="mt-6 flex flex-col gap-6 md:mt-[25px]"
      onSubmit={(e) => {
        e.preventDefault();
        // TODO: enviar para a API do BACKEND
        setSalvo(c);
        setAviso("Alterações salvas.");
      }}
    >
      <Card titulo="Perfil">
        <div className="flex items-center gap-4 md:gap-4">
          <Image
            src={usuario.avatar}
            alt=""
            width={64}
            height={64}
            className="size-16 rounded-full object-cover"
          />
          <div>
            <p className="text-base font-semibold text-ink">{c.nome || usuario.nome}</p>
            <p className="mt-1 text-[11px] font-medium text-brand">
              {usuario.titulo} · Nível {usuario.nivel}
            </p>
            <button type="button" className="mt-1 text-[11px] text-brand hover:underline">
              Alterar foto
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-5 md:mt-7 md:grid-cols-3 md:gap-4">
          <Campo label="Nome de exibição" value={c.nome} onChange={(e) => set("nome", e.target.value)} />
          <Campo
            label="Nome de usuário"
            value={c.usuario}
            onChange={(e) => set("usuario", e.target.value)}
          />
          <Campo
            label="E-mail"
            type="email"
            value={c.email}
            onChange={(e) => set("email", e.target.value)}
          />
        </div>

        <Link
          href="/evolucao"
          className="mt-5 flex h-12 items-center justify-between rounded-lg bg-brand/10 px-3 text-xs font-medium text-brand transition-colors hover:bg-brand/15 md:mt-[18px] md:text-[13px]"
        >
          <span>
            {usuario.xp.toLocaleString("pt-BR")} XP · Faltam {xpFalta} XP para o nível{" "}
            {usuario.nivel + 1}
          </span>
          <span className="font-semibold">Ver →</span>
        </Link>
      </Card>

      <Card titulo="Preferências de leitura">
        <p className="text-[13px] font-medium text-ink">Tema da aplicação</p>
        <div
          role="radiogroup"
          aria-label="Tema da aplicação"
          className="mt-2.5 grid grid-cols-3 rounded-lg bg-surface p-1"
        >
          {temas.map((t) => {
            const on = c.tema === t.valor;
            return (
              <button
                key={t.valor}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => set("tema", t.valor)}
                className={`h-[34px] rounded-md text-xs transition ${
                  on ? "bg-white font-medium text-brand shadow-sm" : "text-ink-soft hover:text-ink"
                }`}
              >
                {t.rotulo}
              </button>
            );
          })}
        </div>

        <div className="mt-3 divide-y divide-transparent">
          <Linha titulo="Modo de leitura" htmlFor={`${uid}-modo`}>
            <div className="relative text-xs font-medium text-brand">
              <select
                id={`${uid}-modo`}
                value={c.modoLeitura}
                onChange={(e) => set("modoLeitura", e.target.value as ModoLeitura)}
                className="cursor-pointer appearance-none bg-transparent pr-4 text-right outline-none"
              >
                {modosLeitura.map((m) => (
                  <option key={m.valor} value={m.valor}>
                    {m.rotulo}
                  </option>
                ))}
              </select>
              <ChevronDownIcon className="pointer-events-none absolute right-0 top-1/2 size-3 -translate-y-1/2" />
            </div>
          </Linha>
          <Linha
            titulo="Ocultar spoilers"
            descricao="Proteja as surpresas dos próximos capítulos."
            htmlFor={`${uid}-spoilers`}
          >
            <Toggle
              id={`${uid}-spoilers`}
              checked={c.ocultarSpoilers}
              onChange={(v) => set("ocultarSpoilers", v)}
            />
          </Linha>
        </div>
      </Card>

      <Card titulo="Notificações">
        <Linha titulo="Novos capítulos" descricao="Das obras que você acompanha." htmlFor={`${uid}-cap`}>
          <Toggle id={`${uid}-cap`} checked={c.notifCapitulos} onChange={(v) => set("notifCapitulos", v)} />
        </Linha>
        <Linha titulo="Níveis e conquistas" descricao="Avise quando eu evoluir na Nexo." htmlFor={`${uid}-niv`}>
          <Toggle
            id={`${uid}-niv`}
            checked={c.notifConquistas}
            onChange={(v) => set("notifConquistas", v)}
          />
        </Linha>
        <Linha
          titulo="Novidades por e-mail"
          descricao="Recomendações e lançamentos da semana."
          htmlFor={`${uid}-mail`}
        >
          <Toggle id={`${uid}-mail`} checked={c.notifEmail} onChange={(v) => set("notifEmail", v)} />
        </Linha>
      </Card>

      <Card titulo="Segurança e privacidade">
        <Linha titulo="Senha">
          <Link href="/configuracoes/senha" className="text-xs font-medium text-brand hover:underline">
            Alterar senha →
          </Link>
        </Linha>
        <Linha
          titulo="Autenticação em duas etapas"
          descricao="Mais proteção para a sua conta."
          htmlFor={`${uid}-2fa`}
        >
          <Toggle id={`${uid}-2fa`} checked={c.duasEtapas} onChange={(v) => set("duasEtapas", v)} />
        </Linha>
        <Linha titulo="Perfil público" descricao="Exiba seu nível e suas conquistas." htmlFor={`${uid}-pub`}>
          <Toggle id={`${uid}-pub`} checked={c.perfilPublico} onChange={(v) => set("perfilPublico", v)} />
        </Linha>
        <button
          type="button"
          className="mt-3 text-xs font-medium text-[#c0263d] hover:underline"
        >
          Excluir minha conta
        </button>
      </Card>

      <div>
        <div className="flex flex-col gap-3 md:flex-row">
          <button
            type="submit"
            disabled={!alterado}
            className="h-11 rounded-lg bg-brand px-11 text-[13px] font-semibold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50 md:w-[190px] md:px-0"
          >
            Salvar alterações
          </button>
          <button
            type="button"
            disabled={!alterado}
            onClick={() => {
              setC(salvo);
              setAviso(null);
            }}
            className="h-11 rounded-lg bg-white px-8 text-[13px] font-medium text-ink-soft transition hover:text-ink disabled:cursor-not-allowed disabled:opacity-60 md:w-[190px] md:px-0"
          >
            Descartar alterações
          </button>
        </div>
        <p className="mt-5 text-[10px] text-ink-soft" aria-live="polite">
          {aviso ?? "Suas preferências de leitura são sincronizadas na conta."}
        </p>
      </div>
    </form>
  );
}
