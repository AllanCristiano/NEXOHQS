"use client";

import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { CheckIcon, EyeIcon, EyeOffIcon, ShieldIcon } from "../icons";

function CampoSenha({
  label,
  value,
  onChange,
  autoComplete,
  erro,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  autoComplete: string;
  erro?: string;
}) {
  const id = useId();
  const [ver, setVer] = useState(false);
  return (
    <div>
      <label htmlFor={id} className="text-[11px] text-ink-soft">
        {label}
      </label>
      <div className="relative mt-2.5">
        <input
          id={id}
          type={ver ? "text" : "password"}
          autoComplete={autoComplete}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(erro)}
          aria-describedby={erro ? `${id}-erro` : undefined}
          className={`h-11 w-full rounded-lg border bg-page pl-3 pr-12 text-[13px] text-ink outline-none transition focus:bg-white focus:ring-4 ${
            erro
              ? "border-[#c0263d]/60 focus:ring-[#c0263d]/10"
              : "border-line focus:border-brand/50 focus:ring-brand/10"
          }`}
        />
        <button
          type="button"
          onClick={() => setVer((v) => !v)}
          aria-label={ver ? "Ocultar senha" : "Mostrar senha"}
          className="absolute inset-y-0 right-1 grid w-10 place-items-center text-ink-soft hover:text-ink"
        >
          {ver ? <EyeOffIcon className="size-[18px]" /> : <EyeIcon className="size-[18px]" />}
        </button>
      </div>
      {erro && (
        <p id={`${id}-erro`} className="mt-1.5 text-[11px] text-[#c0263d]">
          {erro}
        </p>
      )}
    </div>
  );
}

const regras = [
  { rotulo: "Pelo menos 8 caracteres", ok: (s: string) => s.length >= 8 },
  { rotulo: "Uma letra maiúscula", ok: (s: string) => /[A-ZÀ-Ý]/.test(s) },
  { rotulo: "Um número", ok: (s: string) => /\d/.test(s) },
  { rotulo: "Um símbolo (!@#…)", ok: (s: string) => /[^A-Za-zÀ-ÿ0-9]/.test(s) },
];

const niveis = [
  { rotulo: "Muito fraca", cor: "bg-[#c0263d]" },
  { rotulo: "Fraca", cor: "bg-[#e07a2d]" },
  { rotulo: "Razoável", cor: "bg-[#d4a017]" },
  { rotulo: "Boa", cor: "bg-brand" },
  { rotulo: "Forte", cor: "bg-[#16a34a]" },
];

export function AlterarSenhaForm() {
  const [atual, setAtual] = useState("");
  const [nova, setNova] = useState("");
  const [confirmar, setConfirmar] = useState("");
  const [tentou, setTentou] = useState(false);
  const [estado, setEstado] = useState<"editando" | "salvando" | "salvo">("editando");

  const cumpridas = regras.filter((r) => r.ok(nova)).length;
  const forca = nova ? niveis[cumpridas] : null;

  const erros = {
    atual: !atual ? "Digite sua senha atual." : undefined,
    nova:
      regras[0].ok(nova) === false
        ? "A nova senha precisa ter pelo menos 8 caracteres."
        : nova === atual
          ? "A nova senha precisa ser diferente da atual."
          : undefined,
    confirmar: confirmar !== nova ? "As senhas não conferem." : undefined,
  };
  const valido = !erros.atual && !erros.nova && !erros.confirmar;

  async function salvar(e: FormEvent) {
    e.preventDefault();
    setTentou(true);
    if (!valido) return;
    setEstado("salvando");
    // TODO: validar senha atual e salvar a nova no BACKEND
    await new Promise((r) => setTimeout(r, 700));
    setEstado("salvo");
  }

  if (estado === "salvo") {
    return (
      <section
        role="status"
        className="mt-6 flex flex-col items-center rounded-2xl border border-line bg-white px-6 py-12 text-center md:mt-[25px]"
      >
        <span className="grid size-12 place-items-center rounded-full bg-brand text-white">
          <CheckIcon className="size-6" />
        </span>
        <h2 className="mt-4 text-lg font-semibold text-ink">Senha alterada!</h2>
        <p className="mt-1.5 max-w-[360px] text-xs text-ink-soft md:text-[13px]">
          Use a nova senha no próximo login. Por segurança, encerramos as sessões nos outros aparelhos.
        </p>
        <Link
          href="/configuracoes"
          className="mt-6 flex h-11 items-center rounded-lg bg-brand px-8 text-[13px] font-semibold text-white hover:bg-brand-dark"
        >
          Voltar para Configurações
        </Link>
      </section>
    );
  }

  return (
    <form onSubmit={salvar} noValidate className="mt-6 flex flex-col gap-6 md:mt-[25px]">
      <section className="rounded-2xl border border-line bg-white p-5 md:px-5 md:py-6">
        <div className="grid gap-8 lg:grid-cols-[1fr_280px]">
          <div className="flex flex-col gap-5">
            <CampoSenha
              label="Senha atual"
              autoComplete="current-password"
              value={atual}
              onChange={setAtual}
              erro={tentou ? erros.atual : undefined}
            />
            <div>
              <CampoSenha
                label="Nova senha"
                autoComplete="new-password"
                value={nova}
                onChange={setNova}
                erro={tentou ? erros.nova : undefined}
              />
              {forca && (
                <div className="mt-3" aria-live="polite">
                  <div className="grid grid-cols-4 gap-1.5">
                    {[0, 1, 2, 3].map((i) => (
                      <span
                        key={i}
                        className={`h-1 rounded-full ${i < Math.max(cumpridas, 1) ? forca.cor : "bg-surface"}`}
                      />
                    ))}
                  </div>
                  <p className="mt-1.5 text-[11px] text-ink-soft">
                    Força: <span className="font-semibold text-ink">{forca.rotulo}</span>
                  </p>
                </div>
              )}
            </div>
            <CampoSenha
              label="Confirmar nova senha"
              autoComplete="new-password"
              value={confirmar}
              onChange={setConfirmar}
              erro={tentou ? erros.confirmar : undefined}
            />
          </div>

          <div className="rounded-xl bg-brand/5 p-4 lg:self-start">
            <p className="flex items-center gap-2 text-[13px] font-semibold text-ink">
              <ShieldIcon className="size-4 text-brand" /> Uma senha forte tem:
            </p>
            <ul className="mt-3 flex flex-col gap-2">
              {regras.map((r) => {
                const ok = r.ok(nova);
                return (
                  <li key={r.rotulo} className={`flex items-center gap-2 text-xs ${ok ? "text-ink" : "text-ink-soft"}`}>
                    <span
                      className={`grid size-4 shrink-0 place-items-center rounded-full ${
                        ok ? "bg-brand text-white" : "border border-line bg-white"
                      }`}
                    >
                      {ok && <CheckIcon className="size-2.5" />}
                    </span>
                    {r.rotulo}
                  </li>
                );
              })}
            </ul>
            <p className="mt-4 text-[11px] leading-relaxed text-ink-soft">
              Evite datas, nomes e senhas que você já usa em outros sites.
            </p>
          </div>
        </div>
      </section>

      <div>
        <div className="flex flex-col gap-3 md:flex-row">
          <button
            type="submit"
            disabled={estado === "salvando"}
            className="h-11 rounded-lg bg-brand text-[13px] font-semibold text-white transition hover:bg-brand-dark disabled:opacity-60 md:w-[190px]"
          >
            {estado === "salvando" ? "Salvando…" : "Alterar senha"}
          </button>
          <Link
            href="/configuracoes"
            className="flex h-11 items-center justify-center rounded-lg bg-white text-[13px] font-medium text-ink-soft transition hover:text-ink md:w-[190px]"
          >
            Cancelar
          </Link>
        </div>
        <p className="mt-5 text-[11px] text-ink-soft">
          Esqueceu a senha atual?{" "}
          <Link href="/login" className="font-semibold text-brand hover:underline">
            Recupere pelo login
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
